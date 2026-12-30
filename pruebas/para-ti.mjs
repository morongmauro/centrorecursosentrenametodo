// Cápsulas «para ti»: con los datos que manda la app (em-datos), arriba sale
// «Para ti esta semana» (la que dejó el coach y las que explican su semana) y
// dentro de la cápsula «Tu paso esta semana» con sus números, «Lo voy a
// hacer» (va al coach) y «No me quedó claro». Capturas en pruebas/lectura/.
//   NODE_PATH=… node pruebas/para-ti.mjs
import { createRequire } from 'module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const r = createRequire(import.meta.url); const { chromium } = r('playwright');
const RAIZ = path.join(import.meta.dirname, '..'); const SAL = path.join(import.meta.dirname, 'lectura'); fs.mkdirSync(SAL, { recursive: true });
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
const srv = http.createServer((q, s) => { let f = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (f === '/') f = '/index.html.html';
  const p = path.join(RAIZ, f); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': TIPOS[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); });
await new Promise(x => srv.listen(0, x)); const BASE = `http://127.0.0.1:${srv.address().port}`;
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });
await ctx.addInitScript(() => { try { localStorage.setItem('em_client', JSON.stringify({ name: 'Ana Pérez', t: Date.now() })); } catch (e) {} });
const p = await ctx.newPage(); const err = []; p.on('pageerror', e => err.push(e.message));
const ENVIOS = [];
await p.route('**/*', r2 => {
  const u = r2.request().url();
  if (u.startsWith(BASE)) return r2.continue();
  if (u.includes('/api/authorize')) { try { ENVIOS.push(JSON.parse(r2.request().postData() || '{}')); } catch (e) {} return r2.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); }
  return r2.fulfill({ status: 200, body: '[]', contentType: 'application/json' });
});
await p.goto(BASE + '/?mt_v2=1&mt_name=' + encodeURIComponent('Ana Pérez')); await p.waitForTimeout(2500);
let mal = 0; const ok = (n, c, x = '') => { if (!c) mal++; console.log(`  ${c ? 'ok ' : 'MAL'}  ${n}${c ? '' : '  ' + x}`); };
const hoy = new Date().toISOString().slice(0, 10);
await p.evaluate((hoy) => window.postMessage({ tipo: 'em-datos', peso: 70, pesos: [], ejercicio: null, sexo: 'F',
  pedidas: [{ id: 'k1', capsula: 'nut-07-cada-macro', titulo: 'Cuánto de cada macro', mensaje: 'Vi que esta semana la proteína quedó corta.', motivo: 'proteina' }],
  subir: [{ nombre: 'Press banca', fecha: hoy, peso: 60, unidad: 'kg', reps: [12, 12, 12], rango: [8, 12], sugerido: 62.5 }],
  nutri: { dias: 3, de: 7, proteina: 93, metaP: 150, pctP: 62, pctK: 100 } }, '*'), hoy);
await p.waitForTimeout(600);
await p.evaluate(() => { if (typeof go === 'function') go('s-capsulas'); }); await p.waitForTimeout(800);
const pt = await p.evaluate(() => [...document.querySelectorAll('[data-parati-cap]')].map(e => [e.dataset.paratiCap, e.innerText.replace(/\s+/g, ' ')]));
ok(`«Para ti esta semana» trae primero la que dejó el coach, con su mensaje (${JSON.stringify(pt[0])})`, pt[0] && pt[0][0] === 'nut-07-cada-macro' && /Te la dejó tu coach/.test(pt[0][1]) && /proteína quedó corta/.test(pt[0][1]));
ok('…y las que explican su semana: subir el peso (Press banca) y registrar (3 de 7)', pt.some(x => x[0] === 'ent-04-subir-peso' && /Press banca/.test(x[1])) && pt.some(x => x[0] === 'nut-09-comer-sin-pesar' && /3 de 7/.test(x[1])), JSON.stringify(pt));
await p.screenshot({ path: path.join(SAL, 'para-ti-lista.png') });
// Dentro de «Cuándo subir el peso»: su paso con sus números.
await p.evaluate(() => capOpen(CAPSULAS.findIndex(c => c.id === 'ent-04-subir-peso'))); await p.waitForTimeout(600);
const paso = (await p.locator('#v2-lec [data-paso3]').innerText()).replace(/\s+/g, ' ');
ok(`«Tu paso esta semana» con sus números (${paso.slice(0, 140)})`, /Tu paso esta semana/i.test(paso) && /Press banca/.test(paso) && /3 × 12 con 60 kg/.test(paso) && /62,5 kg/.test(paso) && /Lo voy a hacer/.test(paso));
await p.screenshot({ path: path.join(SAL, 'para-ti-paso.png') });
await p.locator('#v2-lec [data-paso-si]').click(); await p.waitForTimeout(800);
const comp = ENVIOS.find(x => x.accion === 'capsula_compromiso');
ok('«Lo voy a hacer» le llega al coach con su paso', comp && comp.capsula_id === 'ent-04-subir-peso' && /Press banca: probar 62,5 kg/.test(comp.texto) && comp.name === 'Ana Pérez', JSON.stringify(comp));
ok('…y queda «Te comprometiste» (y la cápsula, leída)', /Te comprometiste/.test(await p.locator('#v2-lec [data-paso3]').innerText()) && await p.evaluate(() => capGetRead().includes('ent-04-subir-peso')));
// Una sin dato: el «Hazlo hoy» de la cápsula, y la duda.
await p.evaluate(() => { document.querySelector('#v2-lec .volver').click(); }); await p.waitForTimeout(400);
await p.evaluate(() => capOpen(CAPSULAS.findIndex(c => c.id === 'bie-10-dormir-mejor'))); await p.waitForTimeout(600);
const paso2 = (await p.locator('#v2-lec [data-paso3]').innerText()).replace(/\s+/g, ' ');
ok(`sin dato: su paso es el «Hazlo hoy» de la cápsula (${paso2.slice(0, 100)})`, /Tu paso esta semana/i.test(paso2) && /Lo voy a hacer/.test(paso2));
await p.locator('#v2-lec [data-paso-duda]').click();
await p.waitForTimeout(800);
ok('La cápsula no le pide escribir nada', await p.locator('#v2-lec textarea').count() === 0);
const duda = ENVIOS.find(x => x.accion === 'capsula_duda');
ok('«No me quedó claro» le llega al coach con un toque', duda && duda.capsula_id === 'bie-10-dormir-mejor' && /^No me quedó claro/.test(duda.texto), JSON.stringify(duda));
ok('Le confirma que el coach se lo explica', /no te quedó claro/i.test(await p.locator('#v2-lec [data-paso3]').innerText()));
// Lo que ya vio baja al final, en su grupo; los temas quedan con lo que falta.
const orden = await p.evaluate(() => {
  const x = capGetRead(); capRender();
  const g = document.getElementById('cap-gal'), fin = g.querySelector('[data-ya-leidas]');
  const vistas = [...g.querySelectorAll('.v2-mos.vista')], nuevas = [...g.querySelectorAll('.v2-mos:not(.vista)')];
  const despues = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
  return { leidas: x.length, n: vistas.length, titulo: fin && fin.innerText, bien: !!fin && vistas.every(v => despues(fin, v)) && nuevas.every(v => despues(v, fin)) };
});
ok('cápsulas: las leídas quedan todas al final, en «Ya leídas»', orden.bien && orden.n === orden.leidas && orden.n > 0 && /Ya leídas/.test(orden.titulo), JSON.stringify(orden));
const pod = await p.evaluate(() => {
  document.documentElement.classList.add('em-prueba'); const o = podGetSeen; window.podGetSeen = () => [PODCASTS[0].id, PODCASTS[5].id]; go('s-podcast' in window ? 's-podcast' : (document.querySelector('.screen[id*="pod"]') || {}).id); podRender(); window.podGetSeen = o;
  const l = document.getElementById('pod-list'), fin = l.querySelector('[data-ya-vistos]'), it = [...l.querySelectorAll('.v2-pod-item')];
  const v = it.filter(e => e.classList.contains('visto')), despues = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
  return { total: it.length, vistos: v.length, bien: !!fin && v.every(x => despues(fin, x)) && it.filter(e => !v.includes(e)).every(x => despues(x, fin)), sinDuracion: it.filter(e => !/\d (min|h)\b/.test(e.textContent)).length };
});
ok('videos: los vistos al final, en «Ya vistos», y los 30 con su duración', pod.bien && pod.vistos === 2 && pod.total === 30 && !pod.sinDuracion, JSON.stringify(pod));
ok('sin errores', !err.length, err.join(' | '));
await b.close(); srv.close();
console.log(mal ? `\n${mal} con problemas` : '\ntodo bien'); process.exit(mal ? 1 : 0);
