// render.cjs <outdir> <fps> [t,t,...] : every frame of the loop at 2x, four pages at once, or only the times given
const puppeteer = require(process.env.PUPPETEER_CORE_PATH || 'puppeteer-core'); const fs = require('fs');
const [out, fps, only] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
(async () => { const errs = []; const probe = 4;
  const run = async (k) => { const b = await puppeteer.launch({ executablePath: '/opt/pw-browsers/chromium', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files', '--force-color-profile=srgb'] }); const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720, deviceScaleFactor: only ? 1 : 2 }); p.on('pageerror', (e) => errs.push(String(e))); p.on('requestfailed', (r) => errs.push(r.url()));
    await p.goto('file://' + __dirname + '/scene.html#still'); await p.evaluate(async () => { await document.fonts.ready; await document.fonts.load('700 124px NB'); await Promise.all([...document.images].map((i) => i.decode())); });
    const loop = await p.evaluate(() => LOOP); const ts = only ? only.split(',').map(Number) : Array.from({ length: Math.round(loop * fps) }, (_, i) => i / fps);
    for (let i = k; i < ts.length; i += probe) { await p.evaluate((t) => new Promise((r) => { seek(t); requestAnimationFrame(() => requestAnimationFrame(r)); }), ts[i]); await p.screenshot({ path: `${out}/${only ? 't' + ts[i] : String(i).padStart(4, '0')}.png` }); }
    await b.close(); return ts.length; };
  const n = await Promise.all([0, 1, 2, 3].map(run)); console.log(n[0], 'frames, errors', errs.length, errs[0] || ''); })();
