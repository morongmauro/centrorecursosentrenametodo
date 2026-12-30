// Las 27 cápsulas en sus cinco formas: cada una abre con la suya, no se pierde
// ninguna explicación, nada se sale de la pantalla y no hay errores.
//   NODE_PATH=… [FOTOS=dir] [ANCHO=390] node pruebas/formas.mjs
import { createRequire } from 'module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const RAIZ = path.join(import.meta.dirname, '..'), SAL = process.env.FOTOS, ANCHO = +(process.env.ANCHO || 390);
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const srv = http.createServer((q, s) => { let f = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (f === '/') f = '/index.html.html';
  const p = path.join(RAIZ, f); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TIPOS[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); });
await new Promise(x => srv.listen(0, x)); const BASE = `http://127.0.0.1:${srv.address().port}`;
const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: ANCHO, height: 844 }, deviceScaleFactor: 1.5, hasTouch: true });
await ctx.addInitScript(() => localStorage.setItem('em_client', JSON.stringify({ name: 'Ana Pérez', t: Date.now() })));
const p = await ctx.newPage(), err = []; p.on('pageerror', e => err.push(e.message));
await p.route('**/*', r => r.request().url().startsWith(BASE) ? r.continue() : r.fulfill({ status: 200, body: '[]', contentType: 'application/json' }));
await p.goto(BASE + '/?mt_v2=1&mt_name=Ana&mt_sx=F'); await p.waitForTimeout(2000);
let mal = 0; const ok = (n, c, x = '') => { if (!c) mal++; console.log(`  ${c ? 'ok ' : 'MAL'}  ${n}${c ? '' : '  ' + x}`); };
const ids = await p.evaluate(() => { document.documentElement.classList.add('em-prueba'); go('s-capsulas'); return CAPSULAS.map(c => c.id); });
const cuenta = {}, malas = [];
for (const id of ids) {
  const z = await p.evaluate(async id => {
    capOpen(CAPSULAS.findIndex(c => c.id === id)); await new Promise(r => setTimeout(r, 120));
    const l = document.getElementById('v2-lec'), f = l.querySelector('.forma'), n = s => String(s).replace(/\s+/g, ' ').trim(), txt = n(l.textContent), W = innerWidth;
    const F = CAPSULAS_FORMAS[id], P = CAPSULAS_HISTORIAS[id].pantallas, X = CAPSULAS_PROFUNDIDAD[id] || {};
    const faltan = P.filter((s, i) => s.p && !(F.sinP && F.usa.includes(i))).flatMap(s => n(s.p).match(/[^.!?]+[.!?]+/g) || [n(s.p)]).filter(q => !txt.includes(n(q)));
    const fuera = [...l.querySelectorAll('.hoja *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > W + 1 || r.left < -1) && !e.closest('.hero'); }).map(e => e.className || e.tagName).slice(0, 3);
    return { f: f && f.dataset.forma, F: F && F.f, faltan, fuera, mito: X.mito ? txt.split(n(X.mito.real)).length - 1 : 1, lleva: !!l.querySelector('.lleva'), paso: !!l.querySelector('[data-paso3]') };
  }, id);
  cuenta[z.f] = (cuenta[z.f] || 0) + 1;
  if (z.f !== z.F || !z.f || z.faltan.length || z.fuera.length || z.mito !== 1 || !z.lleva || !z.paso) malas.push([id, z]);
  if (SAL) { await p.waitForTimeout(250); await p.screenshot({ path: path.join(SAL, `f-${ANCHO}-${id}.png`) });
    await p.evaluate(() => { const l = document.getElementById('v2-lec'), f = l.querySelector('.forma'); const c = [l, ...l.querySelectorAll('*')].find(e => e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY)); c.scrollTop += f.getBoundingClientRect().top - 130; }); await p.waitForTimeout(150); await p.screenshot({ path: path.join(SAL, `g-${ANCHO}-${id}.png`) }); }
}
ok(`las ${ids.length} cápsulas abren con su forma, sin perder texto ni salirse (${JSON.stringify(cuenta)})`, ids.length === Object.keys(await p.evaluate(() => CAPSULAS_FORMAS)).length && !malas.length, JSON.stringify(malas).slice(0, 1500));
ok('las cinco formas, repartidas (ninguna pasa de 8)', Object.keys(cuenta).length === 5 && Object.values(cuenta).every(n => n <= 8), JSON.stringify(cuenta));
ok('sin errores', !err.length, err.join(' | '));
await b.close(); srv.close(); console.log(mal ? `\n${mal} MAL` : '\ntodo bien'); process.exit(mal ? 1 : 0);
