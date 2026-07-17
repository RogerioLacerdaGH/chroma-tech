import { chromium } from "playwright";
import { execSync, spawn } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, rmSync } from "node:fs";

// libs de sistema do chromium extraídas sem sudo (libnss3 etc.) — só entra
// no path se a pasta existir; em máquinas com os pacotes de verdade é no-op
const PW_DEPS = `${process.env.HOME}/.local/lib/pw-deps`;
if (existsSync(PW_DEPS)) {
  process.env.LD_LIBRARY_PATH = [`${PW_DEPS}`, `${PW_DEPS}/nss`, process.env.LD_LIBRARY_PATH]
    .filter(Boolean)
    .join(":");
}

const OUT = "visual-check";
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// 1. Sobe o build de produção (o dev server não funciona na sessão dele)
execSync("npx next build", { stdio: "inherit" });
// mata server zumbi de um run anterior — senão a porta fica com um server
// servindo BUILD VELHO (HTML novo + chunks velhos = 500)
execSync("fuser -k 3999/tcp 2>/dev/null; sleep 1", { shell: "/bin/bash" });
// detached = grupo de processo próprio: dá pra matar npx E o next-server junto
const server = spawn("npx", ["next", "start", "-p", "3999"], { stdio: "ignore", detached: true });
const killServer = () => { try { process.kill(-server.pid, "SIGTERM"); } catch {} };
process.on("exit", killServer);
// espera o server responder de verdade (npx em /mnt/d demora pra subir)
for (let i = 0; ; i++) {
  try {
    await fetch("http://localhost:3999");
    break;
  } catch {
    if (i > 120) throw new Error("server não subiu em 60s");
    await new Promise(r => setTimeout(r, 500));
  }
}

// 2. Abre o browser (SEM recordVideo: o screencast do playwright grava o
//    canvas WebGL como preto em headless — screenshots capturam certo)
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1600, height: 900 },
});
const page = await ctx.newPage();

// 2a. TEMPO VIRTUAL (?vt=0): o render em headless é software e MUITO lento
//     (um screenshot leva 1.5-4.5s) — amostrar a animação em tempo real é
//     impossível. Com ?vt a timeline congela no instante pedido e cada
//     screenshot sai EXATA, independente da lentidão da captura.
await page.goto("http://localhost:3999/?vt=0");
await page.waitForSelector(".intro-canvas-wrap.is-ready", { timeout: 90000 });

// salta a timeline para t e espera 3 rAFs (garante frame novo apresentado)
const seek = t => page.evaluate(
  s => new Promise(r => {
    window.__vt(s);
    let n = 3;
    const step = () => (--n === 0 ? r() : requestAnimationFrame(step));
    requestAnimationFrame(step);
  }),
  t,
);

// 3. Tira de filme: 30 frames, um a cada 250ms (0 a 7.25s da intro)
for (let i = 0; i < 30; i++) {
  await seek(i * 0.25);
  await page.screenshot({ path: `${OUT}/f${String(i).padStart(3, "0")}.png` });
}

// 3b. Pós-véu (t7600): sem ?vt, em tempo real — os timers do véu (6.6s/7.4s
//     do ready) correm no relógio de parede e revelam o site
await page.evaluate(() => sessionStorage.clear());
await page.goto("http://localhost:3999");
await page
  .waitForSelector(".intro-overlay", { state: "detached", timeout: 60000 })
  .catch(() => {});
await page.screenshot({ path: `${OUT}/t7600.png` });

await ctx.close();
await browser.close();
killServer();

// 3a. Momentos-chave em alta = cópia do frame mais próximo da tira
for (const t of [500, 1500, 2400, 2700, 2950, 3200, 3800, 4500, 5200, 6000, 6800]) {
  const i = Math.min(29, Math.round(t / 250));
  copyFileSync(`${OUT}/f${String(i).padStart(3, "0")}.png`, `${OUT}/t${String(t).padStart(4, "0")}.png`);
}

// 4. Folha de contato (tira de filme em grade 6x5, ordem de leitura:
//    frame i está em t = i*250ms)
execSync(`ffmpeg -y -pattern_type glob -i '${OUT}/f*.png' -filter_complex "scale=400:-1,tile=6x5" ${OUT}/contact-sheet.png`, { stdio: "inherit", shell: "/bin/bash" });

console.log("PRONTO: veja visual-check/contact-sheet.png (timeline inteira) e os t*.png (momentos-chave em alta)");