/* Vinería El Zonda — pedido por WhatsApp, cartel, calculadora de damajuanas, horario en vivo */
(() => {
  const WA = '5491131304400';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const img = n => `assets/img/${n}.jpg`;
  const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  document.documentElement.classList.remove('no-js');

  /* Lo que se ve en el estante (fotos de la ficha de Google, reseñas y la nota de Página/12).
     Sin precios a propósito: cambian seguido. A CONFIRMAR con Sonia qué sigue habiendo. */
  const CATALOGO = [
    ['vinos', 'Vinos', [
      ['putruele', 'Putruele Cabernet-Syrah y Malbec', 'Bodega de San Juan. Vienen en caja de madera de a dos.', 'putruele-caja-de-madera-dos-botellas'],
      ['toia', 'Toia', 'De Putruele. Lo armamos en caja de regalo con moño.', 'toia-caja-regalo-moño'],
      ['tierra-austral', 'Tierra Austral, blend de tintas', 'Malbec, Cabernet Sauvignon, Merlot, Syrah y un toque de Alicante Bouschet.', 'tierra-austral-blend-de-tintas'],
      ['fuego-negro', 'Fuego Negro', 'Hay tinto y blanco: Petit Verdot-Malbec, Sauvignon Blanc-Viognier y Cabernet Franc-Malbec.', 'fuego-negro-tinto-blanco'],
      ['baltazar', 'Baltazar Malbec Reserva', 'Malbec Reserva, en el estante de los tintos.', 'baltazar-malbec'],
      ['cepas', 'Cepas de Familia', 'Preguntá por los varietales del día.', 'cepas-de-familia'],
    ]],
    ['damajuanas', 'Damajuanas', [
      ['dama-tinto', 'Damajuana de tinto', 'Forrada en mimbre, de San Juan o Mendoza. Tamaño a confirmar el día.', 'damajuanas-de-vino-mimbre'],
      ['dama-blanco', 'Damajuana de blanco', 'Preguntá qué blancos hay en damajuana.', 'damajuanas-apiladas'],
      ['duret', 'Duret Malbec en damajuanita', 'Con su etiqueta de papel y el corcho atado.', 'malbec-duret-damajuanita'],
    ]],
    ['espumantes', 'Espumantes', [
      ['rime-nature', 'Rime Brut Nature', 'El de la etiqueta negra y dorada.', 'espumante-rime-brut-nature'],
      ['rime-coleccion', 'Rime Colección', 'El hermano de etiqueta plateada.', 'espumante-rime-brut-nature'],
      ['rime-torrontes', 'Rime Torrontés y rosados', 'Torrontés, rosado y otros de la línea.', 'espumantes-rime-torrontes'],
    ]],
    ['licorosos', 'Licorosos y licores', [
      ['hagmann', 'Licorosos Hagmann', 'Tipo Oporto y tipo Manzanilla, de San Juan.', 'licores-y-licorosos'],
      ['belle-cream', 'Belle Cream', 'Licor de crema, para el postre.', 'licores-y-licorosos'],
    ]],
    ['mermeladas', 'Dulces y mermeladas', [
      ['alcayota', 'Dulce de alcayota', 'El dulce más sanjuanino que hay, de la línea FECO.', 'dulce-de-alcayota-san-juan'],
      ['membrillo', 'Dulce de membrillo en cajita de madera', 'Como se hace allá.', 'dulces-regionales-estante'],
      ['arrope', 'Arrope de chañar, de uva y de tuna', 'Para el queso, el pan o la leche caliente.', 'dulces-regionales-estante'],
      ['mermeladas', 'Mermeladas artesanales', 'Varios sabores en frasco; preguntá cuáles hay.', 'mermeladas-artesanales'],
      ['zapallitos', 'Zapallitos en almíbar', 'Los que se llevó Ailin, según su reseña.', 'dulces-regionales-estante'],
      ['cerezas', 'Cerezas en almíbar Meridiano', 'En frasco grande.', 'cerezas-en-almibar-meridiano'],
    ]],
    ['aceitunas', 'Aceitunas y almacén', [
      ['griegas', 'Aceitunas griegas', 'Negras, del frasco grande del mostrador.', 'aceitunas-verdes-y-negras'],
      ['verdes', 'Aceitunas verdes', 'En frasco grande.', 'aceitunas-en-frasco-grande'],
      ['encurtidos', 'Encurtidos Meridiano', 'Pickles, ajíes y cebollitas.', 'encurtidos-pickles-meridiano'],
      ['queso-cabra', 'Queso de cabra', 'De la zona de San Juan.', 'almacen-estantes-vinos-aceitunas'],
    ]],
    ['aceites', 'Aceites', [
      ['aceite', 'Aceite de oliva sanjuanino', 'Extra virgen, en botella de 500 cc.', 'aceite-de-oliva-sanjuanino'],
      ['vinagres', 'Vinagres', 'Preguntá cuáles hay ese día.', 'aceite-de-oliva-sanjuanino'],
    ]],
  ];
  const ALL = Object.fromEntries(CATALOGO.flatMap(([, , items]) => items.map(i => [i[0], { id: i[0], n: i[1], d: i[2], f: i[3] }])));
  ALL['dama-calc'] = { id: 'dama-calc', n: 'Damajuana de 5 litros (de la calculadora)', d: '', f: 'damajuanas-de-vino-mimbre' };

  /* catálogo */
  const cats = $('[data-cats]');
  if (cats) {
    cats.innerHTML = `<nav class="cats-nav" aria-label="Rubros">${CATALOGO.map(([k, t]) => `<a href="#c-${k}">${t}</a>`).join('')}</nav>` +
      CATALOGO.map(([k, t, items]) => `<div class="cat" id="c-${k}"><div class="cat-head rv"><h3>${t}</h3><p>${items.length} en el estante</p></div>
      <ul class="items">${items.map(([id, n, d, f]) => `<li class="item rv" data-id="${id}"><img src="${img(f)}" width="72" height="72" alt="" loading="lazy">
        <span class="item-n">${n}</span><span class="item-d">${d}</span>
        <button class="item-add" type="button" data-add="${id}" aria-label="Sumar ${n} al pedido">+ Sumar</button>
        <span class="qty"><button type="button" data-dec="${id}" aria-label="Uno menos de ${n}">−</button><output data-q="${id}">0</output><button type="button" data-inc="${id}" aria-label="Uno más de ${n}">+</button></span></li>`).join('')}</ul></div>`).join('');
  }

  /* bolsa */
  let bag = store.get('zonda-bolsa', {});
  const count = () => Object.values(bag).reduce((a, b) => a + b, 0);
  function save() { store.set('zonda-bolsa', bag); render(); }
  function set(id, n) { if (n <= 0) delete bag[id]; else bag[id] = n; save(); }
  function bump() { $$('.bag-btn, .sticky-wa').forEach(el => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }); }
  function render() {
    const n = count();
    $$('[data-count]').forEach(el => { el.textContent = n; });
    $$('.item').forEach(li => { const q = bag[li.dataset.id] || 0; li.classList.toggle('has', q > 0); const o = $('output', li); if (o) o.textContent = q; });
    const list = $('[data-order-list]');
    if (list) {
      list.innerHTML = Object.entries(bag).filter(([id]) => ALL[id]).map(([id, q]) => `<li><img src="${img(ALL[id].f)}" alt="" width="48" height="48"><span>${ALL[id].n}</span>
        <span class="qty"><button type="button" data-dec="${id}" aria-label="Uno menos">−</button><output>${q}</output><button type="button" data-inc="${id}" aria-label="Uno más">+</button></span></li>`).join('');
      $('[data-order-empty]').hidden = n > 0;
    }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'), inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
    if (a) { set(a.dataset.add, 1); bump(); }
    if (inc) { set(inc.dataset.inc, (bag[inc.dataset.inc] || 0) + 1); bump(); }
    if (dec) set(dec.dataset.dec, (bag[dec.dataset.dec] || 0) - 1);
  });
  const dlg = $('[data-order]');
  const openBag = () => { render(); if (dlg && dlg.showModal) dlg.showModal(); else location.hash = 'bolsa'; };
  $$('[data-open-bag]').forEach(b => b.addEventListener('click', openBag));
  const sticky = $('[data-sticky]');
  if (sticky) sticky.addEventListener('click', e => { if (count() > 0) { e.preventDefault(); openBag(); } });
  $('[data-send]')?.addEventListener('click', () => {
    const f = $('[data-order-form]');
    const lines = Object.entries(bag).filter(([id]) => ALL[id]).map(([id, q]) => `• ${q} x ${ALL[id].n}`);
    const name = f.n.value.trim(), extra = f.m.value.trim(), how = f.r.value;
    const txt = `Hola Sonia! Quería hacer este pedido${name ? ` (soy ${name})` : ''}:\n${lines.length ? lines.join('\n') : '• (todavía no elegí, quiero consultar)'}\n${how}.${extra ? `\n${extra}` : ''}\nMe pasás el total? Gracias!`;
    window.open(wa(txt), '_blank', 'noopener');
  });
  render();

  /* enlaces de WhatsApp con texto */
  $$('[data-wa-text]').forEach(el => { el.href = wa(el.dataset.waText); el.target = '_blank'; el.rel = 'noopener'; });
  $$('[data-ig-pend]').forEach(el => el.addEventListener('click', e => e.preventDefault()));

  /* el cartel: cada palabra cambia la foto y el color del disco */
  const DISC = {
    vinos: ['putruele-caja-de-madera-dos-botellas', 'Dos botellas de Putruele en su caja de madera', 'var(--red)', 'Putruele es de San Juan: el Cabernet-Syrah y el Malbec vienen en caja de madera, listos para regalar.'],
    damajuanas: ['damajuanas-de-vino-mimbre', 'Damajuanas forradas en mimbre', 'var(--navy)', 'Las damajuanas van en el piso, forradas en mimbre. Para una juntada larga, abajo tenés la calculadora.'],
    espumantes: ['espumante-rime-brut-nature', 'Espumantes Rime Brut Nature y Colección', 'var(--yellow)', 'Rime Brut Nature y Colección, entre otros. Si buscás uno en especial y no está, te recomendamos otro parecido.'],
    mermeladas: ['mermeladas-artesanales', 'Frascos de mermeladas artesanales', 'var(--red)', 'Además de las mermeladas: dulce de alcayota, membrillo en cajita de madera y arropes de chañar, uva y tuna.'],
    aceitunas: ['aceitunas-verdes-y-negras', 'Aceitunas verdes y negras', 'var(--navy)', 'Las aceitunas griegas son las más pedidas en las reseñas. También hay verdes y encurtidos.'],
    aceites: ['aceite-de-oliva-sanjuanino', 'Aceite de oliva extra virgen de San Juan', 'var(--yellow)', 'Aceite de oliva sanjuanino extra virgen, en botella de 500 cc.'],
  };
  const dImg = $('[data-disc-img]'), dFact = $('[data-disc-fact]'), disc = $('.disc');
  let swapT;
  $$('.names [data-k]').forEach(b => b.addEventListener('click', () => {
    const d = DISC[b.dataset.k]; if (!d) return;
    $$('.names [data-k]').forEach(x => x.setAttribute('aria-selected', String(x === b)));
    disc.style.background = d[2];
    dImg.classList.add('swap'); clearTimeout(swapT);
    swapT = setTimeout(() => { dImg.src = img(d[0]); dImg.alt = d[1]; dImg.onload = () => dImg.classList.remove('swap'); }, 220);
    dFact.textContent = d[3];
  }));
  Object.values(DISC).forEach(d => { const i = new Image(); i.src = img(d[0]); });

  /* calculadora de damajuanas */
  const calc = $('[data-calc]');
  let damas = 2;
  function calcRun() {
    const p = +calc.p.value, o = +calc.o.value, l = p * o;
    damas = Math.max(1, Math.ceil(l / 5)); const bot = Math.ceil(l / 0.75);
    calc.pv.value = p;
    $('[data-calc-out]').innerHTML = `Unos <b>${l.toLocaleString('es-AR', { maximumFractionDigits: 1 })} litros</b>: ${damas} damajuana${damas > 1 ? 's' : ''} de 5 litros o ${bot} botellas.`;
  }
  if (calc) {
    calc.addEventListener('input', calcRun); calcRun();
    $('[data-calc-add]').addEventListener('click', () => { set('dama-calc', (bag['dama-calc'] || 0) + damas); bump(); openBag(); });
  }

  /* cupón de pedidos grandes */
  $('[data-cupon]')?.addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    const txt = `Hola Sonia! Soy ${f.n.value.trim()}. ${f.t.value}: necesito ${f.q.value.trim()}${f.f.value.trim() ? `, para ${f.f.value.trim()}` : ''}. Me pasás precio por mayor?`;
    window.open(wa(txt), '_blank', 'noopener');
  });

  /* fichas de preguntas: una abierta a la vez */
  $$('.card-tab').forEach(t => t.addEventListener('click', () => {
    const card = t.closest('.card'), open = !card.classList.contains('open');
    $$('.card').forEach(c => { c.classList.remove('open'); $('.card-tab', c).setAttribute('aria-expanded', 'false'); $('.card-a', c).hidden = true; });
    if (open) { card.classList.add('open'); t.setAttribute('aria-expanded', 'true'); $('.card-a', card).hidden = false; }
  }));

  /* horario en vivo (hora de Buenos Aires) */
  const H = { 2: [[570, 810], [990, 1170]], 3: [[570, 810], [990, 1170]], 4: [[570, 810], [990, 1170]], 5: [[570, 810], [990, 1170]], 6: [[570, 840]] };
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0') /* reloj */}`.replace(':00', '');
  function now() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: +p.hour * 60 + +p.minute, t: `${p.hour.padStart(2, '0') /* reloj */}:${p.minute}` };
  }
  function status() {
    const { d, m, t } = now();
    const cur = (H[d] || []).find(([a, b]) => m >= a && m < b);
    let txt, short;
    if (cur) { txt = `Abierto ahora, hasta las ${hm(cur[1])}. Tocá timbre y aguardá.`; short = 'Abierto ahora'; }
    else {
      let nd = d, nm = null;
      for (let k = 0; k < 8 && nm == null; k++) { const day = (d + k) % 7; const s = (H[day] || []).find(([a]) => k > 0 || a > m); if (s) { nd = day; nm = s[0]; } }
      const cuando = nd === d ? 'hoy' : nd === (d + 1) % 7 ? 'mañana' : `el ${DIAS[nd]}`;
      txt = `Cerrado ahora. Abrimos ${cuando} a las ${hm(nm)}.`; short = `Abre ${cuando} ${hm(nm)}`;
    }
    $$('[data-status]').forEach(el => { el.textContent = txt; el.classList.toggle('open', !!cur); });
    $$('[data-status-short]').forEach(el => { el.textContent = short; });
    $$('[data-clock]').forEach(el => { el.textContent = t; });
    $$('[data-hours] tr').forEach(tr => tr.classList.toggle('today', +tr.dataset.d === d || (d === 1 && tr.dataset.d === '0')));
  }
  status(); setInterval(status, 30000);

  /* menú móvil */
  const mb = $('[data-menu]'), mn = $('#mnav');
  mb?.addEventListener('click', () => { const o = mb.getAttribute('aria-expanded') === 'true'; mb.setAttribute('aria-expanded', String(!o)); mn.hidden = o; mb.textContent = o ? 'Menú' : 'Cerrar'; });
  $$('#mnav a').forEach(a => a.addEventListener('click', () => { mn.hidden = true; mb.setAttribute('aria-expanded', 'false'); mb.textContent = 'Menú'; }));

  /* compartir */
  $('[data-share]')?.addEventListener('click', async e => {
    const data = { title: 'Vinería El Zonda', text: 'Vinos y productos de San Juan en Av. Caseros 2164', url: location.href.split('#')[0] };
    try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(data.url); e.target.textContent = 'Link copiado'; } } catch {}
  });

  /* botón fijo: aparece después del hero */
  const hero = $('.hero');
  if (sticky && hero && 'IntersectionObserver' in window) new IntersectionObserver(([en]) => sticky.classList.toggle('show', !en.isIntersecting)).observe(hero);

  /* entradas escalonadas */
  const rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    const groups = new Map();
    rv.forEach(el => { const s = el.closest('section, footer') || document.body; const i = groups.get(s) || 0; groups.set(s, i + 1); el.style.setProperty('--d', `${Math.min(i, 6) * 75}ms`); io.observe(el); });
  } else rv.forEach(el => el.classList.add('in'));
})();
