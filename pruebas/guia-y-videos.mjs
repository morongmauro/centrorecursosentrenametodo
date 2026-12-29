// La guía por capítulos (foto, ideas clave primero y partes que se abren) y
// los videos con su imagen de YouTube. Comprueba que no se perdió texto.
import { createRequire } from 'module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright'); const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const srv = http.createServer((q, s) => { let f = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (f === '/') f = '/index.html.html'; const p = path.join(RAIZ, f); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': T[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); });
await new Promise(x => srv.listen(0, x)); const BASE = `http://127.0.0.1:${srv.address().port}`; let mal = 0; const ok = (c, t, x = '') => { if (!c) mal++; console.log(`${c ? 'ok ' : 'MAL'} ${t}`, c ? '' : JSON.stringify(x)); };
const b = await chromium.launch(); const foto = fs.readFileSync(RAIZ + '/podcast/portadas/cafe-beneficios.jpg'), mini = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
async function abrir(W, yt) { const ctx = await b.newContext({ viewport: { width: W, height: 844 }, hasTouch: true, isMobile: true }); const p = await ctx.newPage(); p.on('pageerror', e => ok(false, `${W}: sin errores`, e.message));
  await p.route('**/*', r => { const u = r.request().url(); if (u.startsWith(BASE)) return r.continue(); if (/ytimg/.test(u)) return yt(r, u); return r.fulfill({ status: 200, body: '[]', contentType: 'application/json' }); });
  await p.goto(BASE + '/?mt_v2=1&mt_name=Prueba'); await p.waitForTimeout(900); await p.evaluate(() => document.body.classList.remove('locked')); await p.evaluate(() => window.postMessage({ tipo: 'em-vista', prueba: true, banda: 150, lote25: true }, '*')); await p.waitForTimeout(500); return p; }
const llano = t => t.replace(/\s+/g, ' ').trim();
await Promise.all([390, 320].map(async W => {
  const p = await abrir(W, r => r.fulfill({ body: foto, contentType: 'image/jpeg' })); const e = f => p.evaluate(f);
  await e(() => go('s-guia-alimentacion')); await p.waitForSelector('.v2-indice .v2-cap'); 
  ok(await e(() => document.querySelectorAll('.v2-indice .v2-cap').length) === 15, `${W}: los 15 capítulos en el índice`);
  ok(await e(() => document.querySelectorAll('.v2-indice .v2-cap-f img').length) === 10, `${W}: capítulos y bonus con foto`);
  const antes = await e(() => [...document.querySelectorAll('.ga-section')].map(s => [...s.querySelectorAll('.ga-p, .ga-list > li, .ga-takeaway-list > li, .ga-caption')].map(x => x.textContent).sort().join('|')));
  for (let i = 0; i < 15; i++) {
    await p.evaluate(i => document.querySelectorAll('.v2-indice .v2-cap')[i].click(), i); await p.waitForTimeout(60);
    const x = await p.evaluate(() => { const s = document.querySelector('.v2-abierto'), v = q => [...s.querySelectorAll(q)], h = s.querySelector('.gx-hero'), r = h && h.getBoundingClientRect(); return { n: document.querySelectorAll('.v2-abierto').length, titulo: !!s.querySelector('.gx-hero h2, .gx-sola h2'), ab: v('.gx-ficha.abierta').length, f: v('.gx-ficha').length, ancho: document.scrollingElement.scrollWidth <= innerWidth, hero: !r || (Math.abs(r.left) < 1 && Math.abs(r.right - innerWidth) < 1), foto: !h || v('.gx-hero img').every(i => i.getAttribute('src')), toque: v('button').filter(b => b.checkVisibility()).every(b => b.getBoundingClientRect().height >= 44), letra: v('*').filter(n => n.checkVisibility() && [...n.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())).every(n => parseFloat(getComputedStyle(n).fontSize) >= 13) }; });
    const malo = Object.entries({ uno: x.n === 1, titulo: x.titulo, abierta: x.f === 0 || x.ab === 1, ancho: x.ancho, hero: x.hero, foto: x.foto, toque: x.toque, letra: x.letra }).filter(y => !y[1]).map(y => y[0]); ok(!malo.length, `${W}: capítulo ${i + 1} por partes`, malo);
    await e(() => document.querySelector('.v2-abierto .gx-volver').click()); await p.waitForTimeout(30);
  }
  const luego = await e(() => [...document.querySelectorAll('.ga-section')].map(s => [...s.querySelectorAll('.ga-p, .ga-list > li, .ga-takeaway-list > li, .ga-caption')].map(x => x.textContent).sort().join('|')));
  ok(antes.every((t, i) => llano(t) === llano(luego[i])), `${W}: no se perdió ni un párrafo`);
  await e(() => document.querySelectorAll('.v2-indice .v2-cap')[2].click()); await p.waitForTimeout(100);
  await e(() => { const s = document.querySelector('.v2-abierto'), f = s.querySelectorAll('.gx-ficha'); f[0].querySelector('.gx-sig').click(); }); await p.waitForTimeout(500);
  ok(await e(() => { const f = document.querySelector('.v2-abierto').querySelectorAll('.gx-ficha'), t = f[1].getBoundingClientRect().top; return !f[0].classList.contains('abierta') && f[1].classList.contains('abierta') && t > 40 && t < 400; }), `${W}: «Sigue» abre la parte que viene y la deja a la vista`);
  await e(() => document.querySelector('.v2-abierto .sig').click()); await p.waitForTimeout(150); ok(await e(() => /Nutrientes/.test(document.querySelector('.v2-abierto .gx-t').textContent)), `${W}: siguiente capítulo`);
  await e(() => document.querySelector('.v2-abierto .gx-volver').click()); await p.waitForTimeout(100); ok(await e(() => { const f = document.querySelectorAll('.v2-indice .v2-cap'); return f[2].classList.contains('leido') && /Sigue por aquí/.test(document.querySelector('.v2-indice').textContent); }), `${W}: queda leído y dice por dónde seguir`);
  ok(await e(() => v2AbrirEnGuia('211-proteinas-adaptacion-estructura-y-saciedad')), `${W}: enlace directo a una parte`); await p.waitForTimeout(900);
  ok(await e(() => { const h = document.getElementById('211-proteinas-adaptacion-estructura-y-saciedad'), t = h.getBoundingClientRect().top; return h.closest('.gx-ficha').classList.contains('abierta') && t > 0 && t < 500; }), `${W}: y la deja abierta en pantalla`);
  await e(() => { window._gaBusca = 'creatina'; gaRehacerIndice(); }); await p.waitForTimeout(100); await e(() => document.querySelector('.v2-indice .v2-cap').click()); await p.waitForTimeout(150);
  ok(await e(() => [...document.querySelectorAll('.v2-abierto .gx-ficha')].every(f => f.classList.contains('abierta') === /creatina/i.test(f.textContent))), `${W}: al buscar, se abren las partes que lo nombran`);
  await e(() => go('s-podcast')); await p.waitForSelector('.v2-pod-item'); await p.waitForTimeout(300);
  ok(await e(() => { const c = [...document.querySelectorAll('.v2-pod-item')]; return c.length === 30 && c.every(x => /i\.ytimg\.com/.test(x.querySelector('.arte img').src) && x.querySelector('b').getBoundingClientRect().top >= x.querySelector('.arte').getBoundingClientRect().bottom); }), `${W}: los 30 videos con su imagen y el título debajo`);
  ok(await e(() => document.scrollingElement.scrollWidth <= innerWidth), `${W}: videos caben a lo ancho`); await p.context().close();
}));
{ const p = await abrir(390, (r, u) => /maxres/.test(u) ? r.fulfill({ body: mini, contentType: 'image/png' }) : r.fulfill({ body: foto, contentType: 'image/jpeg' })); await p.evaluate(() => go('s-podcast')); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => /hqdefault/.test(document.querySelector('.v2-pod-item img').src)), 'si no hay imagen grande, usa la mediana'); await p.context().close(); }
{ const p = await abrir(390, r => r.abort()); await p.evaluate(() => go('s-podcast')); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => { const i = document.querySelector('.v2-pod-item img'); return /podcast\/portadas/.test(i.src) && i.naturalWidth > 200; }), 'sin YouTube, sale la foto del tema'); await p.context().close(); }
await b.close(); srv.close(); console.log(mal ? `${mal} MAL` : 'todo bien'); process.exit(mal ? 1 : 0);
