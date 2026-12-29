// ── GUÍA DE ALIMENTACIÓN: la foto de cada capítulo y el capítulo por partes ──
// No toca el texto de guiaalimentacion.html: solo lo acomoda al abrirlo.
//   · portada con foto, como una receta o una cápsula;
//   · «Ideas clave» pasa de último a primero (quien tiene un minuto se las lleva);
//   · cada tema es una parte que se abre, con sus minutos; la primera, abierta;
//   · al final, «A partir de hoy», y «Siguiente capítulo» lo deja como leído.
(function () {
  var P = 'capsulas/portadas/', G = 'img/guia/';
  var FOTOS = { 'capitulo-1': P + 'nut-08-grasa-y-musculo.jpg', 'capitulo-2': P + 'nut-07-cada-macro.jpg', 'capitulo-3': P + 'nut-09-comer-sin-pesar.jpg', 'capitulo-4': P + 'bie-27-semana-mala.jpg',
    'capitulo-5': P + 'bie-10-dormir-mejor.jpg', 'capitulo-6': G + 'cap6.jpg', 'capitulo-7': G + 'cap7.jpg', 'bonus-1': P + 'nut-22-comer-fuera.jpg', 'bonus-2': P + 'ent-18-descanso-series.jpg', 'bonus-3': G + 'bonus3.jpg' };
  window.gaFoto = function (s) { var m = /^(capitulo|bonus)-\d+/.exec((s && s.dataset.section) || ''); return m ? FOTOS[m[0]] || '' : ''; };
  var esc = function (t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var may = function (t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; };
  // «2.1.1. Proteínas — Adaptación, estructura y saciedad» → título y bajada.
  var parte = function (t) { var x = String(t || '').trim().replace(/^\d+(\.\d+)*\.?\s+/, ''), m = /^(.*?)\s+[—–]\s+(.*)$/.exec(x); return m ? [m[1], may(m[2])] : [x, '']; };
  var CHEV = '<svg width="16" height="10" viewBox="0 0 15 9" fill="none" stroke="#8A8781" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5l6 6 6-6"/></svg>';
  function abrir(f, si) { f.classList.toggle('abierta', si); var b = f.querySelector('.ga-h3 button'); if (b) b.setAttribute('aria-expanded', si ? 'true' : 'false'); }
  window.gaAbrirParte = function (el) { var f = el && el.closest && el.closest('.gx-ficha'); if (f) abrir(f, true); };
  function irA(f) { var y = f.getBoundingClientRect().top + (window.scrollY || 0) - 78; try { window.scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, y); } }

  window.gaPreparar = function (s, volver) {
    if (!s || s.classList.contains('gx')) return;
    var h1 = s.querySelector('.ga-h1'), wrap = s.querySelector('.ga-h1-wrap'), t = s.querySelector('.ga-h1-time'); if (!h1 || !wrap) return;
    var txt = h1.textContent.trim(), m = /^((?:Cap[ií]tulo|Bonus)\s*\d+)\s*[—–-]\s*(.*)$/i.exec(txt), foto = window.gaFoto(s), min = t ? t.textContent : '';
    s.classList.add('gx');
    // Las partes: cada h3 con lo que le sigue hasta el próximo título.
    var fichas = [], actual = null, nodos = [].slice.call(s.children);
    nodos.forEach(function (n) {
      if (n === wrap) return;
      if (n.matches('.ga-h3')) {
        var pp = parte(n.textContent), f = document.createElement('div'), c = document.createElement('div');
        f.className = 'gx-ficha'; c.className = 'gx-cuerpo'; s.insertBefore(f, n); f.appendChild(n); f.appendChild(c);
        actual = { f: f, c: c, n: n, t: pp[0], b: pp[1] }; fichas.push(actual); return;
      }
      if (n.matches('.ga-h2')) { n.textContent = parte(n.textContent)[0]; actual = null; return; }
      if (n.matches('.ga-caption, .ga-takeaway, .ga-mark-read, .v2-cap-nav')) { actual = null; return; }
      if (actual) actual.c.appendChild(n);
    });
    s.querySelectorAll('.ga-p').forEach(function (p) { var k = p.children; if (k.length === 1 && k[0].tagName === 'STRONG' && k[0].textContent.trim() === p.textContent.trim()) p.classList.add('gx-sub'); });
    fichas.forEach(function (x, i) {
      var pal = x.c.textContent.split(/\s+/).length, mm = Math.max(1, Math.round(pal / 200)), sig = fichas[i + 1];
      x.n.innerHTML = '<button type="button" aria-expanded="false"><span>' + esc(x.t) + '<small>' + esc(x.b || (mm + ' min')) + '</small></span>' + CHEV + '</button>';
      x.n.firstChild.addEventListener('click', function () { abrir(x.f, !x.f.classList.contains('abierta')); });
      if (sig) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'gx-sig'; b.textContent = 'Sigue: ' + sig.t; x.c.appendChild(b);
        b.addEventListener('click', function () { abrir(x.f, false); abrir(sig.f, true); irA(sig.f); });
      }
    });
    if (fichas[0]) abrir(fichas[0].f, true);
    // Arriba: portada (o título solo), la barra y las ideas clave.
    var tope = document.createElement('div'), cab = document.createElement('div'), titulo = m ? m[2] : txt; titulo = may(titulo);
    tope.className = 'gx-tope'; tope.innerHTML = '<div class="gx-barra"><div class="gx-fila"><button type="button" class="gx-volver">‹ Índice</button><b>' + esc(titulo) + '</b></div><div class="gx-prog"><i></i></div></div>';
    if (foto) { cab.className = 'gx-hero'; cab.innerHTML = '<img src="' + foto + '" alt=""><div class="gx-t"><span>' + esc((m ? m[1] + ', ' : '') + min) + '</span><h2>' + esc(titulo) + '</h2></div>'; cab.querySelector('img').onerror = function () { this.remove(); }; }
    else { cab.className = 'gx-sola'; cab.innerHTML = '<h2>' + esc(titulo) + '</h2>' + (min ? '<span>' + esc(min) + '</span>' : ''); }
    s.insertBefore(cab, s.firstChild); s.insertBefore(tope, cab);
    tope.querySelector('.gx-volver').addEventListener('click', volver);
    var idea = null; s.querySelectorAll('.ga-takeaway').forEach(function (k) { if (/ideas clave/i.test((k.querySelector('.ga-takeaway-title') || {}).textContent || '')) idea = k; else k.classList.add('gx-hoy'); });
    if (idea) s.insertBefore(idea, cab.nextSibling);
    var barra = tope.querySelector('.gx-prog i'), pinta = function () {
      if (!s.classList.contains('v2-abierto') || !s.offsetParent) return;
      var y = window.scrollY || document.scrollingElement.scrollTop || 0, alto = document.scrollingElement.scrollHeight - window.innerHeight;
      tope.classList.toggle('pegada', y > cab.offsetHeight - 70); barra.style.width = Math.max(0, Math.min(100, alto > 0 ? y / alto * 100 : 0)) + '%';
    };
    window.addEventListener('scroll', pinta, { passive: true }); pinta();
  };
  // Si viene de buscar una palabra, se abren las partes que la nombran.
  window.gaAbrirBuscado = function (s, q, llano) {
    if (!q) return; var ya = null;
    s.querySelectorAll('.gx-ficha').forEach(function (f) { var si = llano(f.textContent).indexOf(q) !== -1; abrir(f, si); if (si && !ya) ya = f; });
    if (ya) setTimeout(function () { irA(ya); }, 60);
  };
})();
