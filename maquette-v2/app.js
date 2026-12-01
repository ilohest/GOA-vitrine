/* GOA — maquette V2 : accueil */
document.documentElement.classList.add('js');
const q = (s, c = document) => c.querySelector(s);
const qa = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* typographie française : jamais de ponctuation seule en début de ligne (? ! : ; »), ni de « isolé, ni de chiffre séparé de son unité */
(() => {
  const FIX = t => t.replace(/ +(?=[?!:;»])/g, '\u00A0').replace(/«\s+/g, '«\u00A0').replace(/(\d) (?=(?:g|cl|ml|kcal|L|°C|%)(?![\p{L}]))/gu, '$1\u00A0');
  const skip = n => { const p = n.parentElement; return !p || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT|CODE)$/.test(p.tagName) || p.closest('svg'); };
  const run = root => {
    if (root.nodeType === 3) { if (!skip(root)) { const v = FIX(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; } return; }
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) if (!skip(n)) { const v = FIX(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  };
  const start = () => {
    run(document.body);
    new MutationObserver(ms => ms.forEach(m => { if (m.type === 'characterData') run(m.target); else m.addedNodes.forEach(run); })).observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  if (document.body) start(); else addEventListener('DOMContentLoaded', start);
})();

/* ---------------- Les sept saveurs ---------------- */
const GENERIC = 'Eau filtrée et dynamisée + culture de kombucha* + sucre de canne blond* + thé vert Sencha*';
const P = [
  { id: 'cola-chai', a: 'Cola', b: 'Chaï', c: '#b3262b', bottle: 'cc', the: 'Noir', notes: 'Épicé, boisé',
    desc: 'Le cola revisité : épices chaï, une pointe de cannelle, une amertume douce. L’alternative honnête au soda.', ingr: GENERIC + ' + épices chaï* + extrait de cola* (texte à confirmer)' },
  { id: 'citron-gingembre', a: 'Citron', b: 'Gingembre', c: '#1f5ca6', bottle: 'cg', the: 'Vert', notes: 'Vif, piquant',
    desc: 'Le peps du citron, la chaleur du gingembre frais. Un réveil pétillant, franc et désaltérant.', ingr: GENERIC + ' + jus de citron* + gingembre* (texte à confirmer)' },
  { id: 'framboise-hibiscus', a: 'Framboise', b: 'Hibiscus', c: '#1f6a3d', bottle: 'fh', the: 'Vert', notes: 'Fruité, acidulé',
    desc: 'La framboise gourmande rencontre l’hibiscus acidulé. Une robe rubis, une finale fleurie.', ingr: GENERIC + ' + purée de framboise* + infusion d’hibiscus* (texte à confirmer)' },
  { id: 'mangue-vanille', a: 'Mangue', b: 'Vanille', c: '#7a2c90', bottle: 'mv', the: 'Vert', notes: 'Solaire, rond',
    desc: 'La douceur de la mangue, la rondeur de la vanille bourbon. Un kombucha solaire, tout en velours.', ingr: 'Eau filtrée et dynamisée avec Confort & Eau + culture de kombucha* + sucre de canne blond* + thé vert Sencha* + purée de mangue* (4 %) + extrait de vanille bourbon de Madagascar*. *Issus de l’agriculture biologique.' },
  { id: 'orange-cardamome', a: 'Orange sanguine', b: 'Cardamome', c: '#e9861d', bottle: 'os', the: 'Vert', notes: 'Agrume, épicé',
    desc: 'L’orange sanguine, vive et juteuse, twistée par la cardamome. Un agrume qui a du caractère.', ingr: GENERIC + ' + jus d’orange sanguine* + cardamome* (texte à confirmer)' },
  { id: 'pomme-sureau', a: 'Pomme', b: 'Fleur de sureau', c: '#83b93a', bottle: 'ps', the: 'Vert', notes: 'Floral, frais',
    desc: 'La pomme croquante et la délicatesse de la fleur de sureau. Frais comme un verger au printemps.', ingr: GENERIC + ' + jus de pomme* + fleur de sureau* (texte à confirmer)' },
  { id: 'passion-mojito', a: 'Passion', b: 'Mojito', c: '#23a9c1', bottle: 'cg', isNew: true, the: 'Vert & noir', notes: 'Exotique, mentholé',
    desc: 'Nouvelle saveur. Fruit de la passion, menthe fraîche et citron vert : l’été en bouteille, sans alcool ajouté.', ingr: 'Eau filtrée et dynamisée + culture de kombucha* + sucre de canne blond* + thé vert Sencha* + thé noir Darjeeling* + jus de fruits de la passion* + infusion de menthe* + citron vert*.' },
];
const full = p => `${p.a} ${p.b}`;
const labelImg = (p, cls = 'label') => `<img class="${cls}" src="img/etiquettes/${p.id}.webp" alt="Étiquette ${full(p)}">`;

/* ---------------- Langue (démo) ---------------- */
qa('[data-en]').forEach(el => el.dataset.fr = el.innerHTML);
qa('.lang button').forEach(b => b.addEventListener('click', () => {
  qa('.lang button').forEach(x => x.classList.toggle('is-on', x === b));
  const l = b.dataset.lang; document.documentElement.lang = l;
  qa('[data-en]').forEach(el => el.innerHTML = el.dataset[l]);
}));

/* ---------------- Personnages ---------------- */
qa('.stopmo').forEach(el => {
  const frames = el.dataset.frames.split(',');
  frames.forEach((f, i) => { const im = new Image(); im.src = `img/persos/${f}.webp`; im.alt = ''; if (!i) im.className = 'on'; el.appendChild(im); });
  if (reduced || frames.length < 2) return;
  let i = 0; const imgs = qa('img', el);
  setInterval(() => { imgs[i].classList.remove('on'); i = (i + 1) % imgs.length; imgs[i].classList.add('on'); }, 1000 / (+el.dataset.fps || 4));
});
document.addEventListener('click', e => {
  const p = e.target.closest('[data-hop]'); if (!p) return;
  p.classList.remove('hop'); void p.offsetWidth; p.classList.add('hop');
});

/* ---------------- Entrées en rebond ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1, rootMargin: '0px 0px -5% 0px' });
const seen = new Map();
qa('[data-pop]').forEach(el => {
  if (!el.style.getPropertyValue('--d')) { const n = seen.get(el.parentElement) || 0; seen.set(el.parentElement, n + 1); el.style.setProperty('--d', Math.min(n, 7) * .07 + 's'); }
  io.observe(el);
});
requestAnimationFrame(() => qa('[data-pop]').forEach(el => {
  const r = el.getBoundingClientRect();
  if (r.top < innerHeight && r.bottom > 0) { el.classList.add('in'); io.unobserve(el); }
}));

/* ---------------- En-tête ---------------- */
const hdr = q('.hdr'), burger = q('.burger'), nav = q('.nav');
const solid = () => hdr.classList.toggle('is-solid', !document.body.classList.contains('home') || document.body.classList.contains('home-b') || scrollY > 40);
/* position du logo en haut de l'accueil : à 14 px du bord droit, pour qu'il glisse vers la gauche au défilement */
if (document.body.classList.contains('home')) {
  const logo = q('.hdr__logo', hdr);
  const setLogoX = () => hdr.style.setProperty('--logo-x', (hdr.clientWidth - 34 - logo.offsetWidth - parseFloat(getComputedStyle(hdr).paddingLeft)) + 'px');
  /* recalculé dès que l'en-tête change de largeur (apparition de la barre de défilement, polices, redimensionnement) */
  setLogoX(); addEventListener('resize', setLogoX); addEventListener('load', setLogoX);
  if (window.ResizeObserver) new ResizeObserver(setLogoX).observe(hdr);
}
addEventListener('scroll', solid, { passive: true }); solid();
/* le bouton Espace pro, dans le menu mobile (le bouton du bandeau est masqué sous 1000 px) */
if (nav && !q('.nav__pro')) nav.insertAdjacentHTML('beforeend', '<a class="btn nav__pro" href="https://commandes.goa-kombucha.fr/" target="_blank" rel="noopener"><span>Espace pro</span><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6"><path transform="rotate(-45 7 7)" d="M2 7h10M8 3l4 4-4 4"/></svg></a>');
const setMenu = open => { nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); if (open) hdr.classList.add('is-solid'); else solid(); };
burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

/* ---------------- Fenêtres ---------------- */
const openDialogs = () => qa('.pro.is-open').length;
const dialog = (el, open) => { el.classList.toggle('is-open', open); el.setAttribute('aria-hidden', !open); document.body.style.overflow = openDialogs() ? 'hidden' : ''; };

/* Silhouette d'une photo de bouteille (fond blanc) : on repère ce qui n'est pas le fond, on bouche les trous du verre clair,
   on garde l'extérieur par remplissage depuis les bords. Sert de masque pour passer des illustrations DERRIÈRE la bouteille. */
const silCache = new Map();
const silhouette = src => {
  if (silCache.has(src)) return silCache.get(src);
  const p = new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => {
      const W = 450, H = Math.round(W * im.height / im.width), c = document.createElement('canvas'); c.width = W; c.height = H;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, W, H);
      const d = g.getImageData(0, 0, W, H).data, N = W * H, obj = new Uint8Array(N);
      for (let i = 0; i < N; i++) {
        const r = d[i * 4], gg = d[i * 4 + 1], b = d[i * 4 + 2], lum = (r * .3 + gg * .59 + b * .11) / 255, ch = (Math.max(r, gg, b) - Math.min(r, gg, b)) / 255;
        obj[i] = lum < .66 || ch > .13 ? 1 : 0;
      }
      const grow = (a, k) => { /* dilatation k fois (voisinage 4) */
        let cur = a;
        for (let s = 0; s < k; s++) { const nx = new Uint8Array(N); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; nx[i] = cur[i] || (x > 0 && cur[i - 1]) || (x < W - 1 && cur[i + 1]) || (y > 0 && cur[i - W]) || (y < H - 1 && cur[i + W]) ? 1 : 0; } cur = nx; }
        return cur;
      };
      const dil = grow(obj, 4), bg = new Uint8Array(N), st = [];
      for (let x = 0; x < W; x++) { st.push(x, (H - 1) * W + x); }
      for (let y = 0; y < H; y++) { st.push(y * W, y * W + W - 1); }
      while (st.length) { const i = st.pop(); if (bg[i] || dil[i]) continue; bg[i] = 1; const x = i % W; if (x > 0) st.push(i - 1); if (x < W - 1) st.push(i + 1); if (i >= W) st.push(i - W); if (i < N - W) st.push(i + W); }
      /* l'intérieur = tout ce qui n'est pas le fond ; on rogne ce que la dilatation a ajouté autour */
      const inside = new Uint8Array(N); for (let i = 0; i < N; i++) inside[i] = bg[i] ? 0 : 1;
      const inv = new Uint8Array(N); for (let i = 0; i < N; i++) inv[i] = inside[i] ? 0 : 1;
      const eroded = grow(inv, 4); const fin = new Uint8Array(N); for (let i = 0; i < N; i++) fin[i] = eroded[i] ? 0 : 1;
      const out = g.createImageData(W, H);
      for (let i = 0; i < N; i++) { out.data[i * 4] = out.data[i * 4 + 1] = out.data[i * 4 + 2] = 255; out.data[i * 4 + 3] = fin[i] ? 255 : 0; }
      const c2 = document.createElement('canvas'); c2.width = W; c2.height = H; const g2 = c2.getContext('2d'); g2.putImageData(out, 0, 0);
      const c3 = document.createElement('canvas'); c3.width = W; c3.height = H; const g3 = c3.getContext('2d'); g3.filter = 'blur(1.1px)'; g3.drawImage(c2, 0, 0);
      res(c3.toDataURL('image/png'));
    };
    im.onerror = rej; im.src = src;
  });
  silCache.set(src, p); return p;
};

/* version « affiche » (?scene=graphique) : bouteille en aplat, étiquette en bande, fond de la couleur de la saveur */
/* trois couleurs par saveur, choisies pour s'accorder : le fond (la couleur de la saveur), la bouteille (sa complémentaire ou une teinte voisine, claire),
   l'étiquette (une teinte de liaison) ; le texte reprend une version sombre du fond. [bouteille, étiquette, encre] */
const GX = {
  'cola-chai':          ['#f5c07a', '#ecdcc0', '#5a1218'],   /* rouge profond · caramel · crème */
  'citron-gingembre':   ['#f7e27c', '#f2efe0', '#12305a'],   /* bleu · jaune citron (complémentaire) · crème */
  'framboise-hibiscus': ['#f4a3b8', '#efe6cf', '#0f3d22'],   /* vert · rose (complémentaire) · crème */
  'mangue-vanille':     ['#ffc23d', '#ecd7f2', '#3d1250'],   /* violet · jaune mangue (complémentaire) · lilas pâle */
  'orange-cardamome':   ['#22407a', '#fdeac4', '#22407a'],   /* orange · bleu marine (complémentaire) · crème */
  'pomme-sureau':       ['#fff2b8', '#2f5a1a', '#fff2b8'],   /* vert pomme · crème de sureau · vert forêt (analogues) */
  'passion-mojito':     ['#ff9a62', '#fff0d2', '#0e5a6b']    /* turquoise · corail (complémentaire) · crème */
};
/* code-barres EAN-13 : ceux des vraies étiquettes (le chiffre de contrôle est vérifié à la construction) */
const EAN = { 'cola-chai': '3770032153162', 'citron-gingembre': '3770032153148', 'framboise-hibiscus': '3770032153131', 'mangue-vanille': '3770032153124', 'orange-cardamome': '3770032153117', 'pomme-sureau': '3770032153193', 'passion-mojito': '3770032153346' };
const ean13 = code => {
  const Lc = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
  const Gc = Lc.map(c => [...c].reverse().map(b => b ^ 1).join('')).map((c, i) => c);   /* G = L inversé puis complémenté */
  const Rc = Lc.map(c => [...c].map(b => b ^ 1).join(''));
  const PAR = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];
  const d = [...code].map(Number); let bits = '101';
  for (let i = 0; i < 6; i++) bits += PAR[d[0]][i] === 'L' ? Lc[d[i + 1]] : Gc[d[i + 1]];
  bits += '01010'; for (let i = 7; i < 13; i++) bits += Rc[d[i]]; bits += '101';
  let rects = '', x = 0;
  while (x < bits.length) { if (bits[x] === '1') { let w = 1; while (bits[x + w] === '1') w++; const guard = x < 3 || (x >= 45 && x < 50) || x >= 92; rects += `<rect x="${x}" y="0" width="${w}" height="${guard ? 24 : 22}"/>`; x += w; } else x++; }
  return `<svg viewBox="0 0 95 24" preserveAspectRatio="none" fill="currentColor">${rects}</svg><span>${code[0]} ${code.slice(1, 7)} ${code.slice(7)}</span>`;
};
/* une illustration par saveur (les dessins de la marque), posée derrière la bouteille dans la couleur de l'étiquette */
const ILL = { 'cola-chai': 'cola1', 'citron-gingembre': 'citron', 'framboise-hibiscus': 'framboise', 'mangue-vanille': 'mangue1', 'orange-cardamome': 'orange', 'pomme-sureau': 'pomme', 'passion-mojito': 'citron' };
const LBL = { 'orange-cardamome': ['Orange', 'Cardamome'], 'pomme-sureau': ['Pomme', 'Sureau'] };   /* noms courts, pour tenir sur deux lignes dans l'étiquette */
/* remplit une affiche (bouteille à plat, étiquette, illustration) pour une saveur ; root = l'élément qui porte les variables de couleur */
const gxFill = (root, p) => {
  const g = GX[p.id];
  root.style.setProperty('--c', p.c); root.style.setProperty('--bt', g[0]); root.style.setProperty('--lb', g[1]); root.style.setProperty('--lt', g[2]); root.style.setProperty('--gi', g[1]);
  q('.gx__ill', root).style.setProperty('--m', `url(img/fruits/${ILL[p.id]}.webp)`);
  qa('.gx__b', root).forEach(b => { q('.gx__bar', b).innerHTML = ean13(EAN[p.id]); q('.gx__desc', b).textContent = p.desc; q('.gx__list', b).innerHTML = [`Thé ${p.the.toLowerCase()}`, p.notes, '4,3 g de sucres', 'Bio', 'Non pasteurisé'].concat(p.isNew ? ['Nouvelle saveur'] : []).map(t => `<li>${t}</li>`).join(''); const n = LBL[p.id] || [p.a, p.b]; q('.gx__name', b).innerHTML = `<span>${n[0]}</span><em>${n[1]}</em>`; q('.gx__vol', b).textContent = b.dataset.vol; });
};

/* ---------------- 404 : la rangée des 7 affiches, une par saveur ---------------- */
const nfRow = q('.nfr__row');
if (nfRow) {
  const tpl = `<span class="gx__ill"></span><div class="gx__b gx__b--l" data-vol="1 L"><span class="gx__sil"></span><div class="gx__lbl"><span class="wordmark gx__logo"></span><span class="gx__name serif"></span><span class="gx__vol serif"></span><span class="gx__tag tag">Kombucha du Périgord</span><p class="gx__desc"></p><ul class="gx__list tag"></ul><div class="gx__bar" aria-hidden="true"></div></div></div>`;
  nfRow.innerHTML = P.map((p, i) => `<a class="nfr__p" href="produit.html?f=${i}" aria-label="${full(p)}" data-pop><span class="nfr__poster"><span class="gx" aria-hidden="true">${tpl}</span></span></a>`).join('');
  qa('.nfr__p', nfRow).forEach((a, i) => { gxFill(q('.nfr__poster', a), P[i]); a.style.setProperty('--d', i * .06 + 's'); io.observe(a); });
}

/* ---------------- La gamme : la rangée, et la saveur survolée en grand ---------------- */
const stage = q('.stage');
if (stage) {
  const FRUIT = { 'cola-chai': 'cola1', 'citron-gingembre': 'citron', 'framboise-hibiscus': 'framboise', 'mangue-vanille': 'mangue1', 'orange-cardamome': 'orange', 'pomme-sureau': 'pomme', 'passion-mojito': 'citron' };
  const row = q('.pickrow');
  row.innerHTML = P.map((p, i) => `<button class="pick" data-i="${i}" style="--c:${p.c}"><span class="pick__name">${full(p)}</span></button>`).join('');
  const bottle = q('.stage__bottle--l', stage), bottleS = q('.stage__bottle--s', stage), figL = q('.bt--l', stage), figS = q('.bt--s', stage), pills = q('.stage__bottom .pills', stage);
  /* trois ingrédients qui flottent autour des bouteilles, et un perso qui commente chaque saveur dans sa bulle */
  const FL = { 'cola-chai': ['cola1', 'cola2', 'cola3'], 'citron-gingembre': ['citron', 'ginger1', 'ginger2'], 'framboise-hibiscus': ['framboise', 'hibiscus'], 'mangue-vanille': ['mangue1', 'vanille', 'mangue2'], 'orange-cardamome': ['orange', 'carda'], 'pomme-sureau': ['pomme', 'sureau'], 'passion-mojito': ['citron'] };   /* jamais deux fois la même illustration */
  const SAY = { 'cola-chai': 'servir', 'citron-gingembre': 'servir', 'framboise-hibiscus': 'servir', 'mangue-vanille': 'servir', 'orange-cardamome': 'servir', 'pomme-sureau': 'servir', 'passion-mojito': 'servir' };   /* le même perso pour toutes les saveurs (celui de l'orange sanguine) */
  const sayImg = q('.say__perso', stage);
  const flEls = qa('.stage__fl span', stage);
  let cur = -1;
  const show = i => {
    i = (i + P.length) % P.length;
    if (i === cur) return; cur = i; const p = P[i];
    stage.style.setProperty('--c', p.c);
    const lbl = !p.bottle;
    const setB = (img, src) => { img.style.maskImage = img.style.webkitMaskImage = 'none'; img.src = src; };   /* bouteilles détourées : plus de masque calculé */
    setB(bottle, lbl ? `img/etiquettes/${p.id}.webp` : `img/produits/${p.bottle}1.webp?v=4`, !lbl);
    if (!lbl) setB(bottleS, `img/produits/${p.bottle}35.webp?v=4`, true);
    figL.classList.toggle('is-label', lbl); figS.hidden = lbl;
    bottle.alt = `GOA ${full(p)}, 1 L`; bottleS.alt = lbl ? '' : `GOA ${full(p)}, 35 cl`;
    flEls.forEach((el, k) => { const f = FL[p.id][k]; el.hidden = !f; if (f) el.style.setProperty('--m', `url(img/fruits/${f}.webp)`); });
    q('.stage__tag', stage).textContent = p.isNew ? 'Nouvelle saveur' : '';
    q('.stage__title', stage).innerHTML = `<span>${p.a}</span><em>${p.b}</em>`;
    q('.stage__desc', stage).textContent = p.desc;
    sayImg.src = `img/persos/${SAY[p.id]}.webp`;
    pills.innerHTML = [`Thé ${p.the.toLowerCase()}`, p.notes, '4,3 g de sucres', 'Bio', 'Non pasteurisé'].map(t => `<li><span class="pill">${t}</span></li>`).join('');
    qa('.pick', row).forEach((b, k) => b.classList.toggle('is-on', k === i));
    /* chaque élément rejoue son entrée : les bouteilles montent, le disque et les ingrédients éclatent, le perso parle */
    [figL, figS, ...flEls, q('.stage__title', stage), q('.stage__tag', stage), q('.stage__desc', stage), sayImg].forEach(el => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; });
  };
  /* la souris fait bouger la scène : les bouteilles, le disque et les ingrédients suivent à des profondeurs différentes */
  if (!reduced && matchMedia('(hover: hover)').matches) {
    let tx = 0, ty = 0, mx = 0, my = 0, run = 0;
    const loop = () => {
      mx += (tx - mx) * .09; my += (ty - my) * .09;
      stage.style.setProperty('--mx', mx.toFixed(3)); stage.style.setProperty('--my', my.toFixed(3));
      run = Math.abs(tx - mx) + Math.abs(ty - my) > .002 ? requestAnimationFrame(loop) : 0;
    };
    const go = () => { if (!run) run = requestAnimationFrame(loop); };
    stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; go(); });
    stage.addEventListener('pointerleave', () => { tx = ty = 0; go(); });
  }
  /* un clic toutes les 350 ms au plus : évite l'emballement quand on spamme la flèche */
  let lastStep = 0;
  const step = d => { const t = performance.now(); if (t - lastStep < 350) return; lastStep = t; show(cur + d); };
  q('.stage__arrow--l', stage).addEventListener('click', () => step(-1));
  q('.stage__arrow--r', stage).addEventListener('click', () => step(1));
  addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    const r = stage.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1);
  });
  const hover = matchMedia('(hover: hover)').matches;
  row.addEventListener('mouseover', e => { const b = e.target.closest('.pick'); if (b && hover) show(+b.dataset.i); });
  row.addEventListener('focusin', e => { const b = e.target.closest('.pick'); if (b) show(+b.dataset.i); });
  row.addEventListener('click', e => { const b = e.target.closest('.pick'); if (b) show(+b.dataset.i); });
  { const f = new URLSearchParams(location.search).get('f'); show(f !== null && P[+f] ? +f : 0); }   /* ?f=3 : la page s'ouvre sur la saveur choisie ailleurs */
  /* téléphone : la scène reste collée à l'écran pendant que la page défile ; chaque écran de défilement = une saveur (façon TikTok) */
  const mq = matchMedia('(max-width: 700px)');
  const wrap = stage.parentElement;
  wrap.style.setProperty('--n', P.length);
  wrap.insertAdjacentHTML('beforeend', P.map((_, k) => `<i class="gamme__snap" aria-hidden="true" style="--k:${k}"></i>`).join(''));
  stage.insertAdjacentHTML('beforeend', `<div class="stage__vdots" aria-hidden="true">${P.map(() => '<i></i>').join('')}</div>`);
  const vdots = qa('.stage__vdots i', stage);
  const slideAt = () => { const r = wrap.getBoundingClientRect(), h = stage.offsetHeight || 1, hdrH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) || 64; return { r, h, d: hdrH - r.top, hdrH }; };
  let tick = 0;
  const onScroll = () => { if (tick || !mq.matches) return; tick = requestAnimationFrame(() => { tick = 0; const { r, h, d } = slideAt(); if (r.bottom < 0 || r.top > innerHeight) return; const k = Math.max(0, Math.min(P.length - 1, Math.round(d / h))); show(k); vdots.forEach((v, j) => v.classList.toggle('on', j === k)); }); };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
  const _show = show;
  /* un coup de pouce = une saveur : on prend la main sur le geste vertical tant qu'il reste une saveur dans cette direction, puis on glisse jusqu'à la suivante */
  let ts = null, gliding = false;
  const glideTo = k => {
    const { d, h } = slideAt(), from = scrollY, delta = k * h - d, t0 = performance.now(), dur = reduced ? 1 : 380;
    gliding = true;
    const tickF = now => { const u = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - u, 3); scrollTo({ top: from + delta * e, behavior: 'instant' }); if (u < 1) requestAnimationFrame(tickF); else gliding = false; };
    requestAnimationFrame(tickF);
  };
  stage.addEventListener('touchstart', e => { if (!mq.matches || gliding || e.touches.length !== 1) { ts = null; return; } ts = { y: e.touches[0].clientY, t: performance.now(), dec: null }; }, { passive: true });
  stage.addEventListener('touchmove', e => {
    if (!ts || !mq.matches) return;
    const dy = e.touches[0].clientY - ts.y;
    if (ts.dec === null && Math.abs(dy) > 6) { const { d, h } = slideAt(), k = Math.round(d / h); ts.dec = d >= -4 && d <= (P.length - 1) * h + 4 && ((dy < 0 && k < P.length - 1) || (dy > 0 && k > 0)); }
    if (ts.dec) e.preventDefault();
  }, { passive: false });
  stage.addEventListener('touchend', e => {
    const t = ts; ts = null; if (!t || !t.dec) return;
    const dy = e.changedTouches[0].clientY - t.y, fast = Math.abs(dy) / Math.max(1, performance.now() - t.t) > .25;
    const { d, h } = slideAt(), cur0 = Math.round(d / h);
    const k = Math.abs(dy) < 28 && !fast ? cur0 : Math.max(0, Math.min(P.length - 1, cur0 + (dy < 0 ? 1 : -1)));
    glideTo(k);
  }, { passive: true });
  window.__stageShow = i => {
    if (mq.matches) { const { r, h, hdrH } = slideAt(); scrollTo({ top: scrollY + r.top - hdrH + i * h, behavior: reduced ? 'auto' : 'smooth' }); show(i); return; }
    show(i); stage.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };
  if (mq.matches) { const f = new URLSearchParams(location.search).get('f'); if (f !== null && P[+f]) addEventListener('load', () => { const { r, h, hdrH } = slideAt(); scrollTo({ top: scrollY + r.top - hdrH + (+f) * h }); }, { once: true }); }
  /* les saveurs du hero ouvrent la gamme sur la saveur choisie */
  qa('[data-flavor]').forEach(a => a.addEventListener('click', e => { if (mq.matches) { e.preventDefault(); window.__stageShow(+a.dataset.flavor); } else show(+a.dataset.flavor); }));
}

/* ---------------- Cartes des saveurs : la rangée de l'accueil et la grille de la page Gamme ---------------- */
/* fond de chaque carte : une couleur gaie par saveur, choisie pour ressortir derrière la bouteille */
const TILE = { 'cola-chai': '#cc5f2a', 'citron-gingembre': '#ffe198', 'framboise-hibiscus': '#da5c6b', 'mangue-vanille': '#ffcb3b', 'orange-cardamome': '#fc6531', 'pomme-sureau': '#c3df51', 'passion-mojito': '#62d7e0' };
/* size : 'both' (les deux bouteilles sur la carte, par défaut) ; 'l' / 's' pour une seule taille */
const cardHTML = (p, i, size = 'both') => {
  const img = (cls, f) => `<img class="gc__b gc__b--${cls}" src="img/produits/${p.bottle}${f}.webp?v=4" alt="" loading="lazy">`;
  const tile = !p.bottle ? `<img class="gc__lbl" src="img/etiquettes/${p.id}.webp" alt="" loading="lazy">`
    : size === 'l' ? img('l', 1) : size === 's' ? img('s', 35) : img('l', 1) + img('s', 35);
  const fmt = size === 'l' || !p.bottle && size !== 'both' ? '1 L' : size === 's' ? '35 cl' : p.bottle ? '1 L · 35 cl' : '1 L';
  const tags = [`Thé ${p.the.toLowerCase()}`, 'Bio', fmt].map(t => `<i>${t}</i>`).join('');
  return `<a class="gc gc--${size}${p.bottle ? '' : ' gc--no35'}" href="produit.html?f=${i}" data-i="${i}" data-size="${size === 's' ? 35 : 1}" style="--c:${p.c};--tile:${TILE[p.id]}" aria-label="${full(p)}${size === 'both' ? '' : ' · ' + fmt}"><span class="gc__tile">${tile}</span><span class="gc__name serif"><span>${p.a}</span> <em>${p.b}</em></span><span class="gc__tags">${tags}</span></a>`;
};
qa('[data-cards]').forEach(box => {
  if (box.dataset.cards === 'more') {   /* fiche produit : les quatre saveurs qui suivent celle qu'on regarde */
    const f = +(new URLSearchParams(location.search).get('f') || 0);
    box.innerHTML = [1, 2, 3, 4].map(k => { const i = (f + k) % P.length; return cardHTML(P[i], i); }).join('');
  } else box.innerHTML = P.map((p, i) => cardHTML(p, i)).join('');
  if (box.dataset.cards === 'grid' && box.children[1]) {   /* le perso à genoux présente un produit : le 4e sur ordinateur et tablette, le 2e sur téléphone */
    const pr = document.createElement('img'); pr.className = 'gc__perso'; pr.src = 'img/persos/presenter.webp'; pr.alt = '';
    const mqP = matchMedia('(max-width: 700px)'), place = () => { const t = box.children[mqP.matches ? 1 : 3] || box.children[1]; if (pr.parentNode !== t) t.prepend(pr); };
    place(); (mqP.addEventListener ? mqP.addEventListener('change', place) : mqP.addListener(place));
  }
  qa('.gc__b', box).forEach(img => { const src = img.getAttribute('src'); img.classList.add('is-cut'); });
  qa('.gc', box).forEach((c, i) => { c.setAttribute('data-pop', ''); c.style.setProperty('--d', Math.min(i, 6) * .06 + 's'); io.observe(c); });
});
document.addEventListener('click', e => {   /* sur la page Gamme, une carte rouvre la scène sur sa saveur */
  const c = e.target.closest('.gc'); if (!c || !window.__stageShow) return;
  e.preventDefault(); window.__stageShow(+c.dataset.i);
});
const gstrip = q('.gstrip');
if (gstrip) {
  const tr = q('.gstrip__track', gstrip), nx = q('.gstrip__next', gstrip), pv = q('.gstrip__prev', gstrip);
  const by = d => { const c = q('.gc', tr); tr.scrollBy({ left: d * (c ? c.getBoundingClientRect().width + 14 : 300) * 2, behavior: reduced ? 'auto' : 'smooth' }); };
  nx.addEventListener('click', () => by(1)); pv.addEventListener('click', () => by(-1));
  /* chaque flèche n'apparaît que s'il reste des saveurs à voir de ce côté */
  const sync = () => { pv.classList.toggle('is-off', tr.scrollLeft < 8); nx.classList.toggle('is-off', tr.scrollLeft > tr.scrollWidth - tr.clientWidth - 8); };
  tr.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync(); setTimeout(sync, 600);
}

/* ---------------- Fiche produit (comme une page produit d'e-shop, sans achat : le bouton mène aux points de vente) ---------------- */
const pdp = q('.pdp');
if (pdp) {
  const f = +(new URLSearchParams(location.search).get('f') || 0), i = P[f] ? f : 0, p = P[i];
  document.title = `${full(p)} — GOA Kombucha`;
  const views = p.bottle ? ['both', 'l', 's', 'label'] : ['label'];
  const VN = { both: 'Les deux formats', l: '1 L', s: '35 cl', label: 'L’étiquette' };
  const pv = (view, cls = '') => {
    const img = (c, n) => `<img class="gc__b gc__b--${c}" src="img/produits/${p.bottle}${n}.webp?v=4" alt="">`;
    const inner = view === 'label' ? `<img class="gc__lbl" src="img/etiquettes/${p.id}.webp" alt="">` : view === 'l' ? img('l', 1) : view === 's' ? img('s', 35) : img('l', 1) + img('s', 35);
    return `<span class="gc__tile pv pv--${view} ${cls}" style="--tile:${TILE[p.id]}">${inner}</span>`;
  };
  const cut = root => qa('.gc__b', root).forEach(im => { const src = im.getAttribute('src'); im.classList.add('is-cut'); });
  const ingr = p.ingr.replace(/\s*\(texte à confirmer\)/, ''), todo = /texte à confirmer/.test(p.ingr);
  const bio = p.the ? `Thé ${p.the.toLowerCase()}` : '';
  const fmts = p.bottle ? [['l', '1 L'], ['s', '35 cl']] : [['label', '1 L']];
  pdp.innerHTML = `
    <div class="pdp__gal">
      <div class="pdp__thumbs" role="tablist" aria-label="Vues">${views.map((v, k) => `<button class="pdp__th${k ? '' : ' is-on'}" role="tab" data-v="${v}" aria-label="${VN[v]}">${pv(v)}</button>`).join('')}</div>
      <div class="pdp__main">${pv(views[0], 'pv--main')}</div>
    </div>
    <div class="pdp__info">
      <nav class="pdp__crumb tag" aria-label="Fil d’Ariane"><a href="gamme.html">La gamme</a> <span>/</span> ${full(p)}</nav>
      ${p.isNew ? '<span class="tag pdp__new">Nouvelle saveur</span>' : ''}
      <h1 class="pdp__name serif" style="--c:${p.c}"><span>${p.a}</span> <em>${p.b}</em></h1>
      <div class="pdp__fmt" role="radiogroup" aria-label="Format"><span class="tag">Format</span>${fmts.map(([v, t]) => { const on = v === views[0]; return `<button class="pdp__pill${on ? ' is-on' : ''}" role="radio" aria-checked="${on}" data-v="${v}">${t}</button>`; }).join('')}</div>
      <p class="pdp__desc">${p.desc}</p>
      <ul class="pdp__tags"><li>${bio}</li><li>${p.notes}</li><li>Bio</li><li>Non pasteurisé</li></ul>
      <div class="pdp__cta">
        <a class="btn" href="points-de-vente.html"><span data-en="Find a point of sale">Trouver un point de vente</span><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 7h10M8 3l4 4-4 4"/></svg></a>
      </div>
      <p class="pdp__note tag">Pas de vente en ligne : GOA se trouve chez nos revendeurs.</p>
      <a class="pdp__faq link" href="faq.html">Une question ? Consultez la FAQ<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 7h10M8 3l4 4-4 4"/></svg></a>
      <div class="pdp__acc">
        <details class="is-open" open><summary>Ingrédients</summary><div class="pdp__body"><p>${ingr}</p></div></details>
        <details><summary>Valeurs nutritionnelles <small>pour 100 ml</small></summary><div class="pdp__body">
          <table class="pdp__tbl"><tr><th>Énergie</th><td>20 kcal</td></tr><tr><th>Sucres</th><td>4,3 g</td></tr><tr><th>Thé</th><td>${p.the}</td></tr></table></div></details>
        <details><summary>Conservation</summary><div class="pdp__body"><p>À conserver au frais, à l’abri de la lumière. Boisson vivante et non pasteurisée : ouvrir doucement, elle est pétillante.</p></div></details>
      </div>
    </div>`;
  const main = q('.pdp__main', pdp), ths = qa('.pdp__th', pdp), pills = qa('.pdp__pill', pdp);
  cut(pdp);
  const setView = v => {
    main.innerHTML = pv(v, 'pv--main'); cut(main);
    ths.forEach(t => t.classList.toggle('is-on', t.dataset.v === v));
    pills.forEach(b => { const on = b.dataset.v === v; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on); });
  };
  pdp.addEventListener('click', e => { const b = e.target.closest('.pdp__th, .pdp__pill'); if (b) setView(b.dataset.v); });
  /* accordéons : un seul ouvert à la fois, la hauteur glisse doucement (au lieu d'un saut sec) */
  const dur = reduced ? 0 : 620, ease = 'cubic-bezier(.22, 1, .36, 1)';
  const slide = (d, open) => {
    const body = q('.pdp__body', d); let from;
    if (body._a) { from = body.getBoundingClientRect().height; body._a.cancel(); } else from = d.open ? body.scrollHeight : 0;   /* fermé : 0 (le navigateur mesure parfois le contenu caché) */
    d.classList.toggle('is-open', open);
    if (open) d.open = true;
    const to = open ? body.scrollHeight : 0;
    body.style.overflow = 'hidden';
    const a = body._a = body.animate([{ height: from + 'px', opacity: open ? 0 : 1 }, { height: to + 'px', opacity: open ? 1 : 0 }], { duration: dur, easing: ease });
    const end = () => { if (body._a !== a) return; body._a = null; body.style.overflow = ''; if (!open) d.open = false; };
    a.onfinish = end; a.oncancel = () => { if (body._a === a) body._a = null; };
  };
  pdp.addEventListener('click', e => {
    const s = e.target.closest('.pdp__acc summary'); if (!s) return; e.preventDefault();
    const d = s.parentElement, open = !d.classList.contains('is-open');
    if (open) qa('.pdp__acc details.is-open', pdp).forEach(o => slide(o, false));
    slide(d, open);
  });
}



/* =========================================================
   Fabrication : trois mouvements pilotés par le défilement
   ========================================================= */
const progress = el => { const r = el.getBoundingClientRect(), t = r.height - innerHeight; return t > 0 ? Math.min(1, Math.max(0, -r.top / t)) : 0; };
const ease = t => t * t * (3 - 2 * t);

/* 1 · le point et le personnage parcourent le trait */
const fab = q('.fab');
if (fab) {
  const inner = q('.fab__in', fab), ink = q('.fab__ink', fab), dot = q('.fab__dot', fab), guy = q('.fab__guy', fab), steps = qa('.fab__steps li', fab);
  const A = q('.fab__a', fab), B = q('.fab__b', fab);
  const WOB = [0, -7, 6, -7, 6, -7, 6, -5, 0];
  const track = q('.fab__track', fab);
  const draw = () => {
    const p = reduced ? 1 : progress(fab);
    if (innerWidth <= 900) {   /* portrait : le voyage descend le long d'un trait vertical, de « De la feuille » à « à la bouteille » */
      const Ht = track.offsetHeight, y = p * Ht;
      ink.style.transform = `scaleY(${p})`;
      dot.style.transform = `translateY(${y}px)`;
      const t = p * (WOB.length - 1), i = Math.min(WOB.length - 2, Math.floor(t)), r = WOB[i] + (WOB[i + 1] - WOB[i]) * (t - i);
      guy.style.transform = `translateY(${Math.max(0, Math.min(y - guy.offsetHeight * .55, Ht - guy.offsetHeight))}px) rotate(${r}deg)`;
      A.style.transform = ''; B.style.transform = '';
      const sp = q('.fab__steps', fab);
      steps.forEach(li => li.classList.toggle('is-done', li.offsetTop + li.offsetHeight / 2 <= y + 6));
      return;
    }
    const W = inner.offsetWidth, x = p * W;
    ink.style.transform = `scaleX(${p})`;
    dot.style.transform = `translateX(${x}px)`;
    const t = p * (WOB.length - 1), i = Math.min(WOB.length - 2, Math.floor(t)), r = WOB[i] + (WOB[i + 1] - WOB[i]) * (t - i);
    guy.style.transform = `translateX(${Math.min(x, W - guy.offsetWidth)}px) rotate(${r}deg)`;   /* il se dandine en marchant */
    A.style.transform = `translateX(${p * 4}%)`; B.style.transform = `translateX(${-p * 4}%)`;
    steps.forEach(li => li.classList.toggle('is-done', li.offsetLeft <= x + 4));
  };
  addEventListener('scroll', draw, { passive: true }); addEventListener('resize', draw); draw();
}

/* 2 · la roue des étapes */
const wheel = q('.wheel');
if (wheel) {
  const canvas = q('.wheel__canvas', wheel), items = qa('.wheel__list li', wheel);
  const data = items.map(li => ({ n: li.dataset.n, t: q('h3', li).textContent, d: q('p', li).textContent, img: q('img', li).getAttribute('src') }));
  const n = data.length;
  canvas.innerHTML = '<svg><circle/></svg>' + data.map(d => `<span class="wheel__num">${d.n}</span><i class="wheel__dot"></i>`).join('');
  const nums = qa('.wheel__num', canvas), dots = qa('.wheel__dot', canvas), circle = q('circle', canvas), act = q('.wheel__active', wheel);
  const big = q('.wheel__big', wheel), h3 = q('.wheel__txt h3', wheel), pp = q('.wheel__txt p', wheel), img = q('.wheel__img', wheel);
  const STEP = 24 * Math.PI / 180, mq = { matches: true };   /* la roue existe aussi sur téléphone : un cadran qui monte du bas de l'écran */
  let G = {}, cur = 0, target = 0, shown = -1, raf = 0;
  const layout = () => {
    const W = innerWidth, H = innerHeight;
    if (W <= 900) {   /* portrait : un grand cadran dont seul l'arc du haut dépasse du bas de l'écran ; le chiffre actif est au sommet, le texte au-dessus */
      const hdr = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) || 64, R = W * .95, ARC = hdr + Math.round(H * .15);   /* l'arc pend sous l'en-tête (centre du cercle au-dessus de l'écran) : le point actif est juste au-dessus du gros chiffre */
      G = { R, cx: W * .3, cy: ARC - R, step: (W * .32) / R, up: true };
      act.style.left = '';
    } else {
      const R = H * .62;
      G = { R, cx: W * .27 - R, cy: H / 2, step: STEP, up: false };
      act.style.left = (G.cx + R + 44) + 'px';
    }
    circle.setAttribute('cx', G.cx); circle.setAttribute('cy', G.cy); circle.setAttribute('r', G.R);
    wheel.style.height = mq.matches ? `${100 + (n - 1) * 70}svh` : '';
  };
  /* le gros chiffre : le petit chiffre de la roue s'envole vers sa place en grossissant, puis les deux chiffres se déroulent
     chacun leur tour, avec un petit rebond */
  const digits = s => '<span class="wheel__d">' + [...s].map(c => `<i>${c}</i>`).join('') + '</span>';
  big.innerHTML = digits(data[0].n);
  const stick = q('.wheel__stick', wheel), root = document.documentElement;
  const roll = (k) => {
    const old = big.lastElementChild;
    big.insertAdjacentHTML('beforeend', digits(data[k].n));
    const nu = big.lastElementChild;
    if (reduced || !nu.animate) { old.remove(); return; }
    /* 1 · l'ancien chiffre s'efface tout de suite, sans mouvement */
    old.remove();
    /* 2 · le petit chiffre de la roue vole jusqu'à la place du gros, à sa taille exacte ; pendant ce temps le vrai chiffre reste caché */
    const src = nums[k], s = src.getBoundingClientRect(), r = stick.getBoundingClientRect();
    /* cible = les vrais chiffres (pas la boîte du compteur, plus large : sinon ils sautent vers la gauche au relais) */
    const ci = qa('i', nu).map(e => e.getBoundingClientRect()), nb = nu.getBoundingClientRect(),
      t = { left: ci[0].left, width: ci[ci.length - 1].right - ci[0].left, top: nb.top, height: nb.height };
    const reveal = () => { nu.style.opacity = 1; };
    if (!(s.width && t.width && s.right > r.left && s.left < r.right)) { reveal(); return; }
    nu.style.opacity = 0;
    const g = document.createElement('span'); g.className = 'wheel__ghost'; g.textContent = data[k].n;
    g.style.left = (s.left + s.width / 2 - r.left) + 'px'; g.style.top = (s.top + s.height / 2 - r.top) + 'px';
    stick.appendChild(g);
    const bigPx = parseFloat(getComputedStyle(big).fontSize); g.style.fontSize = bigPx + 'px';
    const dx = (t.left + t.width / 2) - (s.left + s.width / 2), dy = (t.top + t.height / 2) - (s.top + s.height / 2),
      sc = 1, s0 = parseFloat(getComputedStyle(src).fontSize) / bigPx;
    const at = (x, y, z) => `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${z})`;
    /* il part avec l'aspect du petit chiffre (estompé, teinte douce) et devient blanc pur en volant , sans rebond ni saut :
       le vrai chiffre prend la relève au pixel près, à la même taille, au moment où la copie s'efface */
    const o0 = parseFloat(getComputedStyle(src).opacity) || .38, c0 = getComputedStyle(src).color;
    const white = getComputedStyle(root).getPropertyValue('--paper').trim() || '#FCFBF7';
    g.style.color = c0; g.style.opacity = o0;
    const done = () => { reveal(); g.remove(); };
    /* le mouvement est vif puis se pose doucement ; le blanc, lui, monte de façon progressive pendant tout le trajet */
    g.animate([{ opacity: o0, color: c0 }, { opacity: 1, color: white }], { duration: 560, easing: 'cubic-bezier(.4, 0, .4, 1)', fill: 'both' });
    g.animate([{ transform: at(0, 0, s0) }, { transform: at(dx, dy, sc) }],
      { duration: 560, easing: 'cubic-bezier(.16, .84, .24, 1)', fill: 'both' }).finished.then(done, done);
  };
  const show = k => {
    const first = shown < 0; shown = k; wheel.classList.add('is-swap');
    if (!first) roll(k);
    setTimeout(() => { h3.textContent = data[k].t; pp.textContent = data[k].d; img.src = data[k].img; wheel.classList.remove('is-swap'); }, 220);
  };
  const render = () => {
    cur += (target - cur) * .12;
    data.forEach((d, i) => {
      const dd = i - cur, a = dd * G.step, near = Math.min(1, Math.abs(dd) * 1.6);
      const rn = G.R + (G.up ? 40 : 70);
      const xn = G.up ? G.cx + rn * Math.sin(a) : G.cx + rn * Math.cos(a), yn = G.up ? G.cy + rn * Math.cos(a) : G.cy + rn * Math.sin(a);
      nums[i].style.transform = `translate(${xn}px, ${yn}px) translate(-50%, -50%) rotate(${(G.up ? -a : a) * 180 / Math.PI}deg)`;
      nums[i].style.opacity = (near * .38).toFixed(3);
      nums[i].classList.toggle('is-taken', i === shown);   /* le gros chiffre est celui-là : on ne l'affiche pas deux fois */
      dots[i].style.transform = G.up ? `translate(${G.cx + G.R * Math.sin(a)}px, ${G.cy + G.R * Math.cos(a)}px)` : `translate(${G.cx + G.R * Math.cos(a)}px, ${G.cy + G.R * Math.sin(a)}px)`;
      dots[i].classList.toggle('is-on', Math.abs(dd) < .5);
    });
    const k = Math.max(0, Math.min(n - 1, Math.round(cur)));
    if (k !== shown) show(k);
    raf = Math.abs(target - cur) > .001 ? requestAnimationFrame(render) : 0;
  };
  const onScroll = () => { if (!mq.matches) return; target = progress(wheel) * (n - 1); if (!raf) raf = requestAnimationFrame(render); };
  layout(); addEventListener('resize', () => { layout(); onScroll(); }); addEventListener('scroll', onScroll, { passive: true });
  show(0); onScroll(); render();
}

/* 3 · le classeur */
const box = q('.folders__box');
if (box) {
  const sec = q('.folders'), cards = qa('.folder', box), n = cards.length, mq = matchMedia('(min-width: 901px)');
  let open = -1, manual = false;
  const val = v => parseFloat(getComputedStyle(box).getPropertyValue(v)) || 0;
  const place = (k, stack = false) => {
    if (!mq.matches) { cards.forEach(c => { c.style.transform = ''; c.style.height = ''; c.classList.add('is-open'); }); return; }
    const s = val('--s') || 62, Hh = box.clientHeight && Math.min(430, innerHeight - 64 - 220) || 430, total = 40 + (n - 1) * s + Hh;
    cards.forEach((c, i) => {
      const folded = i > k, y = folded ? total - (n - i) * s : 40 + i * s, hgt = folded ? (n - i) * s : Hh;
      c.style.zIndex = i + 1; c.style.transform = `translateY(${y}px)`; c.style.height = hgt + 'px';
      c.classList.toggle('is-open', i === k);
    });
  };
  const set = k => { if (k === open) return; open = k; place(k); };
  cards.forEach((c, i) => c.addEventListener('click', () => { manual = true; set(i); }));
  const onScroll = () => { if (!mq.matches) return; const k = Math.min(n - 1, Math.floor(progress(sec) * n * .999)); if (manual && k === open) return; manual = false; set(k); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { const k = open; open = -1; set(Math.max(0, k)); });
  set(0); onScroll();
}

/* =========================================================
   Curseur : un point qui suit la souris avec un léger retard ;
   sur une action, il grossit et affiche un mini texte.
   ========================================================= */
if (matchMedia('(pointer: fine)').matches && !reduced) {
  const cur = document.createElement('div');
  cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true'); cur.innerHTML = '<span></span>';
  document.body.appendChild(cur);
  document.documentElement.classList.add('has-cursor');
  const label = cur.firstChild;
  const TEXTS = [
    ['.stage__arrow--l', 'Préc.'], ['.stage__arrow--r', 'Suiv.'], ['.pick', 'Voir'], ['.stage__btn', 'Trouver'],
    ['.hero .btn', 'Découvrir'], ['.hx__count', 'Voir'], ['.insta__grid a', 'Suivre'], ['.nfr__p', 'Voir'], ['.insta__handle', 'Suivre'], ['[data-hop]', 'Clique'], ['.poster__scene', 'Suite'], ['.stores li[data-i]', 'Voir'],
    ['.hero__panel', ''], ['.stage__bottle', ''],
  ];
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, seen = false;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; if (!seen) { seen = true; cx = x; cy = y; cur.classList.add('is-on'); } }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => cur.classList.remove('is-on'));
  document.documentElement.addEventListener('pointerenter', () => seen && cur.classList.add('is-on'));
  (function loop() { cx += (x - cx) * .16; cy += (y - cy) * .16; cur.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; requestAnimationFrame(loop); })();
  document.addEventListener('pointerover', e => {
    const t = e.target instanceof Element ? e.target : null; if (!t) return;
    let text = null;
    for (const [sel, txt] of TEXTS) if (t.closest(sel)) { text = txt; break; }
    const big = text !== null && text !== '';
    const small = !big && !!t.closest('a, button, summary, label, input, textarea');
    cur.classList.toggle('is-big', big); cur.classList.toggle('is-sm', small);
    label.textContent = big ? text : '';
    /* sur un fond orange ou sombre, le point passe en crème */
    cur.classList.toggle('on-dark', !!t.closest('.ft, .wheel, .nf__bubble, .cf, .pro__box .btn, .btn:not(.btn--line)'));
  }, { passive: true });
}


/* ---------------- Affiche : un petit dialogue, texte qui s'écrit dans une bulle ---------------- */
const scene = q('.poster__scene');
if (scene) {
  const box = q('.poster__bubble', scene), typedEl = q('.typed', scene), restEl = q('.rest', scene);
  const LINES = [
    'Hé, toi ! Oui, toi. T’as soif ?',
    'Moi, c’est du thé qui a mal tourné… enfin, très bien tourné.',
    'Je pétille, je vis, je ne suis pas pasteurisé. Au frais, s’il te plaît.',
    'Allez, santé. Et ne me secoue pas trop, hein.',
  ];
  let i = 0, k = 0, typing = null, wait = null;
  const paint = n => { typedEl.textContent = LINES[i].slice(0, n); restEl.textContent = LINES[i].slice(n); };
  const finish = () => { clearInterval(typing); typing = null; paint(LINES[i].length); box.classList.add('is-done'); clearTimeout(wait); if (!reduced) wait = setTimeout(next, 2600); };
  const play = () => {
    clearInterval(typing); clearTimeout(wait); k = 0; paint(0); box.classList.remove('is-done');
    if (reduced) return finish();
    typing = setInterval(() => { paint(++k); if (k >= LINES[i].length) finish(); }, 32);
  };
  const next = () => { i = (i + 1) % LINES.length; play(); };
  scene.addEventListener('click', () => { if (typing) finish(); else next(); });
  play();
}

/* ---------------- Contact : saveur préférée, envoi (démo), FAQ ---------------- */
const cf = q('.cf');
if (cf) {
  cf.addEventListener('submit', e => { e.preventDefault(); cf.classList.add('is-sent'); });
}
/* FAQ : une seule question ouverte à la fois ; la hauteur rebondit à l'ouverture, se referme en douceur */
const faqItems = qa('.faqs__list details');
const faqToggle = (d, open) => {
  if (reduced) { d.open = open; return; }
  const sum = d.firstElementChild, start = d.offsetHeight;
  if (d.anim) d.anim.cancel();
  d.classList.toggle('is-closing', !open);
  d.style.overflow = 'hidden';
  if (open) d.open = true;
  const end = open ? d.offsetHeight : sum.offsetHeight + (d.offsetHeight - d.clientHeight);
  const done = () => { if (!open) d.open = false; d.classList.remove('is-closing'); d.style.overflow = ''; d.anim = null; };
  d.anim = d.animate({ height: [start + 'px', end + 'px'] }, { duration: open ? 700 : 380, easing: open ? 'cubic-bezier(.34, 1.56, .64, 1)' : 'cubic-bezier(.22, 1, .36, 1)' });
  d.anim.onfinish = done;
  const p = q('p', d);
  if (open && p) p.animate({ opacity: [0, 1], transform: ['translateY(16px)', 'none'] }, { duration: 560, delay: 90, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' });
};
faqItems.forEach(d => q('summary', d).addEventListener('click', e => {
  e.preventDefault();
  if (d.open && !d.classList.contains('is-closing')) return faqToggle(d, false);
  faqItems.forEach(o => { if (o !== d && o.open) faqToggle(o, false); });
  faqToggle(d, true);
}));


/* =========================================================
   Points de vente : liste, filtres, carte
   ========================================================= */
const STORES = [
  { n: 'La Brasserie de GOA', v: 'Saint-Geniès', cp: '24590', t: 'home', ll: [1.252, 45.001] },
  { n: 'L’Épicerie du Marché', v: 'Sarlat-la-Canéda', cp: '24200', t: 'bio', ll: [1.216, 44.889] },
  { n: 'Biocoop Vallée', v: 'Périgueux', cp: '24000', t: 'bio', ll: [0.721, 45.184] },
  { n: 'Le Quai', v: 'Bergerac', cp: '24100', t: 'bar', ll: [0.482, 44.853] },
  { n: 'La Table de Lascaux', v: 'Montignac', cp: '24290', t: 'resto', ll: [1.162, 45.064] },
  { n: 'Au Panier Paysan', v: 'Brive-la-Gaillarde', cp: '19100', t: 'bio', ll: [1.533, 45.158] },
  { n: 'Le Comptoir', v: 'Terrasson-Lavilledieu', cp: '24120', t: 'resto', ll: [1.301, 45.130] },
  { n: 'Cave Chartrons', v: 'Bordeaux', cp: '33000', t: 'bar', ll: [-0.571, 44.853] },
  { n: 'Guinguette de la Vézère', v: 'Les Eyzies', cp: '24620', t: 'bar', ll: [1.014, 44.936] },
  { n: 'Épicerie Carmes', v: 'Toulouse', cp: '31000', t: 'bio', ll: [1.444, 43.598] },
];
const STORE_TYPE = { home: 'Brasserie', bio: 'Épicerie', resto: 'Restaurant', bar: 'Bar' };
const storeList = q('.pdv .stores');
if (storeList) {
  let map, markers = [];
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const km = (a, b) => { const R = 6371, r = x => x * Math.PI / 180, dLa = r(b[1] - a[1]), dLo = r(b[0] - a[0]);
    const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a[1])) * Math.cos(r(b[1])) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
  const state = { f: 'all', q: '', me: null };
  const matches = s => {
    if (state.f !== 'all' && s.t !== state.f && s.t !== 'home') return false;
    const qq = norm(state.q.trim()); if (!qq) return true;
    return /^\d+$/.test(qq) ? s.cp.startsWith(qq.slice(0, Math.max(2, qq.length))) || s.cp.startsWith(qq.slice(0, 2)) : norm(s.v + ' ' + s.n).includes(qq);
  };
  const render = () => {
    const items = STORES.map((s, i) => ({ s, i, d: state.me ? km(state.me, s.ll) : null })).filter(o => matches(o.s));
    if (state.me) items.sort((a, b) => a.d - b.d);
    storeList.innerHTML = items.length
      ? items.map(({ s, i, d }) => `<li data-i="${i}"><b>${s.n}</b><span>${s.v} (${s.cp})</span><em class="tag">${STORE_TYPE[s.t]}</em>${d != null ? `<span class="dist">${d < 10 ? d.toFixed(1) : Math.round(d)} km</span>` : ''}</li>`).join('')
      : '<li class="stores__empty">Aucun point de vente ici pour l’instant — <a href="contact.html" class="link">écrivez-nous</a></li>';
    const n = items.length; q('.pdv__count').textContent = `${n} point${n > 1 ? 's' : ''} de vente`;
    const shown = new Set(items.map(o => o.i));
    markers.forEach((m, k) => m.getElement().style.display = shown.has(k) ? '' : 'none');
    if (map && items.length && (state.q || state.me)) {
      const b = new maplibregl.LngLatBounds(); items.slice(0, 6).forEach(o => b.extend(o.s.ll)); if (state.me) b.extend(state.me);
      map.fitBounds(b, { padding: 60, maxZoom: 11, duration: 900 });
    }
  };
  const select = (i, fly = true) => {
    qa('li', storeList).forEach(li => li.classList.toggle('is-on', +li.dataset.i === i));
    markers.forEach((m, k) => m.getElement().classList.toggle('is-on', k === i));
    if (map && fly) { map.flyTo({ center: STORES[i].ll, zoom: 11, speed: .8, curve: 1.6 }); markers.forEach(m => m.getPopup().remove()); markers[i].togglePopup(); }
  };
  function initMap() {
    if (!window.maplibregl) { q('#map').innerHTML = '<p style="padding:20px">Carte interactive — chargement impossible hors ligne</p>'; return; }
    map = new maplibregl.Map({ container: 'map', style: 'https://tiles.openfreemap.org/styles/positron', center: [1.0, 44.85], zoom: 6.6, attributionControl: { compact: true }, cooperativeGestures: true });
    map.on('load', () => {
      map.getStyle().layers.forEach(l => {
        try {
          if (l.type === 'background') map.setPaintProperty(l.id, 'background-color', '#ebe8e1');
          if (l.type === 'fill' && /water/.test(l.id)) map.setPaintProperty(l.id, 'fill-color', '#dcdad2');
          if (l.type === 'fill' && !/water/.test(l.id)) map.setPaintProperty(l.id, 'fill-opacity', 0.25);
          if (l.type === 'line' && /road|highway|transport/.test(l.id)) map.setPaintProperty(l.id, 'line-color', '#dedad0');
          if (l.type === 'line' && /boundary/.test(l.id)) map.setPaintProperty(l.id, 'line-color', '#b9b4a8');
          if (l.type === 'symbol') { if (/poi|road|housenumber|transport/.test(l.id)) map.setLayoutProperty(l.id, 'visibility', 'none'); else map.setPaintProperty(l.id, 'text-color', '#5a5148'); }
        } catch (e) {}
      });
    });
    STORES.forEach((s, i) => {
      const el = document.createElement('div'); el.className = 'pin' + (s.t === 'home' ? ' pin--home' : '');
      const pop = new maplibregl.Popup({ offset: 16, closeButton: false }).setHTML(`<b>${s.n}</b><br>${s.v} — ${STORE_TYPE[s.t]}`);
      markers.push(new maplibregl.Marker({ element: el }).setLngLat(s.ll).setPopup(pop).addTo(map));
      el.addEventListener('click', () => select(i, false));
    });
    const all = new maplibregl.LngLatBounds(); STORES.forEach(s => all.extend(s.ll));
    map.fitBounds(all, { padding: 70, maxZoom: 6.2, duration: 0 });
    render();
  }
  storeList.addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) select(+li.dataset.i); });   /* téléphone : la carte reste collée en haut, rien à faire défiler */
  qa('.pdv__chips button').forEach(b => b.addEventListener('click', () => {
    qa('.pdv__chips button').forEach(x => x.classList.toggle('is-on', x === b)); state.f = b.dataset.f; render();
  }));
  const input = q('.pdv__search input'); let tm;
  input.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { state.q = input.value; render(); }, 180); });
  const near = q('.pdv__near');
  near.addEventListener('click', () => {
    if (!navigator.geolocation) return;
    near.textContent = 'Localisation…';
    navigator.geolocation.getCurrentPosition(p => { state.me = [p.coords.longitude, p.coords.latitude]; near.textContent = 'Autour de moi ✓'; render(); },
      () => { near.textContent = 'Position indisponible'; });
  });
  render();
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { initMap(); o.disconnect(); } }), { rootMargin: '400px' }).observe(q('#map'));
}

/* ---------------- Journal : la rangée d'articles et ses flèches ---------------- */
const jrTrack = q('.jr__track');
if (jrTrack) {
  const arrows = qa('.jr__arrow');
  const upd = () => { const max = jrTrack.scrollWidth - jrTrack.clientWidth - 2; arrows[0].disabled = jrTrack.scrollLeft <= 2; arrows[1].disabled = jrTrack.scrollLeft >= max; };
  let lastJr = 0;
  arrows.forEach(a => a.addEventListener('click', () => {
    const now = performance.now(); if (now - lastJr < 350) return; lastJr = now;
    const step = q('.jr-card', jrTrack).getBoundingClientRect().width + 14;
    jrTrack.scrollBy({ left: +a.dataset.dir * step, behavior: reduced ? 'auto' : 'smooth' });
  }));
  jrTrack.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
}

/* ---------------- Journal : filtres par catégorie ---------------- */
const jrGrid = q('.jr__grid');
if (jrGrid) {
  const cards = qa('.jr-card', jrGrid);
  qa('.jr__filters button').forEach(b => b.addEventListener('click', () => {
    qa('.jr__filters button').forEach(x => x.classList.toggle('is-on', x === b));
    const keep = c => b.dataset.f === 'all' || c.dataset.cat === b.dataset.f;
    cards.filter(c => !keep(c)).forEach(c => c.classList.add('is-leaving'));
    setTimeout(() => {
      cards.forEach(c => { c.classList.remove('is-leaving'); c.classList.toggle('is-hidden', !keep(c)); });
      qa('.jr-card:not(.is-hidden)', jrGrid).forEach((c, i) => { c.classList.remove('in'); c.style.setProperty('--d', i * .05 + 's'); void c.offsetWidth; c.classList.add('in'); });
    }, reduced ? 0 : 200);
  }));
}

/* =========================================================
   404 : bulles orange qui montent du bas, répulsion au curseur,
   éclatement au frôlement ou au clic, un personnage qui commente
   ========================================================= */
if (document.querySelector('.nf')) {
  const cvs = q('.nf__canvas'), ctx = cvs.getContext('2d');
  const small = matchMedia('(max-width: 700px)').matches;
  const MAX = reduced ? 8 : small ? 18 : 40;
  let W = 0, H = 0, dpr = 1, bubbles = [], rings = [], pops = 0, raf = 0, last = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* sprites pré-rendus, un par classe de taille (liseré net même en petit) :
     fond presque transparent, plus dense vers le bord, liseré, grand reflet et petit contre-reflet */
  const mkSprite = (S, lw) => {
    const c = document.createElement('canvas'); c.width = c.height = S;
    const x = c.getContext('2d'), m = S / 2, r = m - lw;
    const g = x.createRadialGradient(m, m, r * .15, m, m, r);
    g.addColorStop(0, 'rgba(241,72,31,.015)'); g.addColorStop(.7, 'rgba(241,72,31,.07)'); g.addColorStop(1, 'rgba(241,72,31,.24)');
    x.beginPath(); x.arc(m, m, r, 0, 7); x.fillStyle = g; x.fill();
    x.lineWidth = lw; x.strokeStyle = 'rgba(241,72,31,.82)'; x.stroke();
    x.lineCap = 'round'; x.lineWidth = Math.max(1.2, lw * 1.5); x.strokeStyle = 'rgba(241,72,31,.5)';
    x.beginPath(); x.arc(m, m, r * .72, Math.PI * 1.08, Math.PI * 1.42); x.stroke();
    x.strokeStyle = 'rgba(241,72,31,.3)'; x.lineWidth = Math.max(1, lw);
    x.beginPath(); x.arc(m, m, r * .72, Math.PI * .08, Math.PI * .2); x.stroke();
    return c;
  };
  const SPRITES = [mkSprite(48, 2.4), mkSprite(128, 2), mkSprite(256, 2.4)];
  const spriteFor = r => SPRITES[r < 15 ? 0 : r < 40 ? 1 : 2];

  const make = (x, y, r) => ({ x, y, r, vy: -(r > 40 ? rnd(14, 26) : r > 16 ? rnd(24, 46) : rnd(34, 70)), vx: 0, ph: rnd(0, 6.28), amp: rnd(6, 20), fq: rnd(.5, 1.3) });
  const radius = () => { const t = Math.random(); return t < .62 ? rnd(5, 13) : t < .93 ? rnd(16, 34) : rnd(46, 78); };
  const spawn = (scatter = false) => bubbles.push(make(rnd(0, W), scatter ? rnd(0, H) : H + 90, radius()));

  const resize = () => {
    dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    cvs.width = W * dpr; cvs.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!bubbles.length) for (let i = 0; i < MAX * .8; i++) spawn(true);
    draw();
  };

  let drops = [];
  const draw = (t = 0) => {
    ctx.clearRect(0, 0, W, H);
    for (const b of bubbles) {
      const w = reduced ? 0 : Math.sin(t * b.fq * 2.2 + b.ph) * .045, dw = b.r * 2 * (1 + w), dh = b.r * 2 * (1 - w);   /* léger souffle : la bulle se déforme */
      ctx.globalAlpha = b.r > 40 ? .75 : b.r < 10 ? .85 : 1;
      ctx.drawImage(spriteFor(b.r), b.x - dw / 2, b.y - dh / 2, dw, dh);
    }
    ctx.strokeStyle = '#f1481f';
    for (const g of rings) { ctx.globalAlpha = (1 - g.t) * .9; ctx.lineWidth = 1.6 - g.t * 1.1; ctx.beginPath(); ctx.arc(g.x, g.y, g.r * (1 + g.t * .45), 0, 7); ctx.stroke(); }
    ctx.fillStyle = '#f1481f';
    for (const d of drops) { ctx.globalAlpha = (1 - d.t) * .85; ctx.beginPath(); ctx.arc(d.x, d.y, d.s * (1 - d.t * .6), 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  };

  const counter = q('.nf__count');
  const pop = b => {
    bubbles.splice(bubbles.indexOf(b), 1);
    if (!reduced) {
      rings.push({ x: b.x, y: b.y, r: b.r, t: 0 });
      for (let i = 0, n = b.r > 16 ? 7 : 4; i < n; i++) { const a = rnd(0, 6.28), v = rnd(30, 70) + b.r; drops.push({ x: b.x + Math.cos(a) * b.r, y: b.y + Math.sin(a) * b.r, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 20, s: rnd(1.2, 2.4), t: 0 }); }
    }
    pops++; q('b', counter).textContent = pops; q('span', counter).textContent = pops > 1 ? 'éclatées' : 'éclatée';
    if (pops === 10) say('Dix ! Tu y prends goût, toi.'); else if (pops === 30) say('Trente. Il va falloir racheter du kombucha.');
    if (reduced) draw(); else kick();
  };

  const step = now => {
    raf = 0;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const t = now / 1000;
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      if (mx > -999) {                                          /* répulsion douce autour du curseur */
        const dx = b.x - mx, dy = b.y - my, d = Math.hypot(dx, dy), R = 120 + b.r;
        if (d < R && d > .1) { const f = (1 - d / R) * 420 * dt; b.vx += dx / d * f; b.y += dy / d * f * .35; }
      }
      b.vx *= Math.pow(.2, dt);
      b.x += (b.vx + Math.cos(t * b.fq + b.ph) * b.amp) * dt;
      b.y += b.vy * dt;
      if (b.y < -b.r - 10) { bubbles.splice(i, 1); }
    }
    while (bubbles.length < MAX) spawn();
    for (let i = rings.length - 1; i >= 0; i--) { rings[i].t += dt / .4; if (rings[i].t >= 1) rings.splice(i, 1); }
    for (let i = drops.length - 1; i >= 0; i--) { const d = drops[i]; d.t += dt / .5; d.x += d.vx * dt; d.y += d.vy * dt; d.vx *= .94; d.vy *= .94; if (d.t >= 1) drops.splice(i, 1); }
    draw(t);
    if (!document.hidden) raf = requestAnimationFrame(step);
  };
  const kick = () => { if (!raf && !document.hidden && !reduced) { last = performance.now(); raf = requestAnimationFrame(step); } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else kick(); });

  /* pointeur : répulsion, éclatement au frôlement rapide, clic */
  let mx = -9999, my = -9999, px = 0, py = 0, pt = 0;
  addEventListener('pointermove', e => {
    const now = performance.now(), dt = Math.max(1, now - pt), sp = Math.hypot(e.clientX - px, e.clientY - py) / dt;
    px = mx = e.clientX; py = my = e.clientY; pt = now;
    if (sp > 1.4) { const b = bubbles.find(b => Math.hypot(b.x - mx, b.y - my) < b.r + 6); if (b) pop(b); }
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mx = my = -9999; });
  addEventListener('click', e => {
    const hit = [...bubbles].reverse().find(b => Math.hypot(b.x - e.clientX, b.y - e.clientY) <= b.r + 4);
    if (hit) return pop(hit);
    if (e.target.closest?.('a, button, input, .nf__scene, .nf__bubble, .hdr, .ft, .pro')) return;
    for (let i = 0; i < 8; i++) { const b = make(e.clientX + rnd(-10, 10), e.clientY + rnd(-6, 6), rnd(4, 10)); b.vx = rnd(-120, 120); b.vy = -rnd(60, 140); bubbles.push(b); }
    kick();
  });
  addEventListener('resize', resize);

  /* le personnage et sa bulle : texte écrit lettre par lettre, clic pour la suite */
  const box = q('.nf__bubble'), typedEl = q('.typed', box), restEl = q('.rest', box), sc = q('.nf__scene');
  const LINES = [
    'T’as pris la mauvaise bouteille.',
    'Pas grave, ça pétille quand même.',
    'Éclate-en une. Allez.',
    'Cette page, je l’ai vue partir. Vers le haut.',
  ];
  let li = 0, cur = LINES[0], typing = null, wait = null;
  const paint = n => { typedEl.textContent = cur.slice(0, n); restEl.textContent = cur.slice(n); };
  const finish = () => { clearInterval(typing); typing = null; paint(cur.length); box.classList.add('is-done'); clearTimeout(wait); if (!reduced) wait = setTimeout(next, 3200); };
  const play = () => {
    clearInterval(typing); clearTimeout(wait); let k = 0; paint(0); box.classList.remove('is-done');
    if (reduced) return finish();
    typing = setInterval(() => { paint(++k); if (k >= cur.length) finish(); }, 32);
  };
  const next = () => { li = (li + 1) % LINES.length; cur = LINES[li]; play(); };
  const say = txt => { cur = txt; play(); };
  sc.addEventListener('click', () => { if (typing) finish(); else next(); });

  resize(); play(); kick();
}

/* =========================================================
   FAQ — la conversation avance au fil du scroll :
   la question du visiteur, trois petits points, puis la réponse de GOA
   ========================================================= */
(() => {
  const sec = q('.fc'); if (!sec) return;
  const stick = q('.fc__stick', sec), thread = q('.fc__thread', sec), steps = qa('.fc__step', sec), N = steps.length;
  sec.style.setProperty('--n', N);
  if (reduced) return;                                   // lecture normale (CSS)
  /* téléphone : lecture normale, au défilement natif (rien de collé ni de piloté par le script) ; chaque bulle apparaît en douceur en entrant dans l'écran */
  if (matchMedia('(max-width: 700px)').matches) {
    sec.classList.add('fc--flow');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px', threshold: .12 });
    qa('.m', sec).forEach(m => io.observe(m));
    return;
  }
  const count = q('.fc__count b', sec), pills = q('.fc__pills', sec);
  const qs = steps.map(s => q('.m--q', s)), as = steps.map(s => q('.m--a', s));
  const small = matchMedia('(max-width: 700px)');   /* téléphone : mouvements plus doux et moins nombreux */
  const timers = new Set(); const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };
  let shown = 0, tick = false;

  /* le fil est calé en bas : on le décale de la hauteur ajoutée, puis il glisse jusqu'à sa place */
  const lift = dh => {
    if (!dh) return;
    thread.style.transition = 'none'; thread.style.transform = `translateY(${dh}px)`;
    void thread.offsetHeight;
    thread.style.transition = small.matches ? 'transform 1.1s cubic-bezier(.33, 0, .2, 1)' : 'transform .7s cubic-bezier(.22, 1, .36, 1)'; thread.style.transform = '';
  };
  const grow = (el, fn) => { const h = thread.offsetHeight; fn(); lift(thread.offsetHeight - h); };

  function reveal(i, instant) {
    const Q = qs[i], A = as[i];
    grow(Q, () => Q.classList.add('is-on'));
    if (instant) { A.classList.add('is-on'); return; }
    if (small.matches) { later(() => { if (shown <= i) return; grow(A, () => A.classList.add('is-on')); }, 520); return; }   /* téléphone : la réponse arrive d'un coup, un seul glissement du fil */
    later(() => { if (shown <= i) return; grow(A, () => A.classList.add('is-on', 'is-typing')); }, 420);
    later(() => { if (shown <= i) return; grow(A, () => A.classList.remove('is-typing')); }, 420 + 950);
  }
  function hide(i) { qs[i].classList.remove('is-on'); as[i].classList.remove('is-on', 'is-typing'); }

  function dock() {
    q('.fc__dock', sec).style.visibility = shown >= N ? 'hidden' : '';
    pills.replaceChildren(...steps.slice(shown, shown + 3).map((s, k) => {
      const b = document.createElement('button'); b.textContent = q('span', qs[shown + k]).textContent;
      b.addEventListener('click', () => goTo(shown + k)); return b;
    }));
  }
  const span = () => sec.offsetHeight - stick.offsetHeight - (parseFloat(getComputedStyle(sec).marginTop) || 0) * 0;
  const intro = () => innerHeight * .7 / span();         // part du scroll réservée au titre
  function goTo(i) {                                      // les pastilles : on saute jusqu'à cette question
    const y = sec.getBoundingClientRect().top + scrollY + (intro() + (i + .55) / (N + 1) * (1 - intro())) * span();
    scrollTo({ top: y, behavior: 'smooth' });
  }

  function update() {
    tick = false;
    const p = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / span()));
    const pi = intro();
    sec.style.setProperty('--p0', Math.min(1, p / pi).toFixed(3));
    const target = Math.max(0, Math.min(N, Math.floor((p - pi) / (1 - pi) * (N + 1))));
    if (target === shown) return;
    const up = target > shown, from = shown;
    shown = target;
    if (up) for (let i = from; i < target; i++) reveal(i, target - from > 1 && i < target - 1);
    else { timers.forEach(clearTimeout); timers.clear(); for (let i = N - 1; i >= target; i--) hide(i); }
    count.textContent = String(shown).padStart(2, '0'); dock();
  }
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  dock(); update();
})();

/* =================================================================
   Bulles — pétillant discret sur toute la page
   Elles montent du bas de l'écran ou naissent à mi-hauteur,
   fuient la souris, éclatent si on les frôle vite, et un clic
   dans le vide en libère une petite gerbe.
   ================================================================= */
(function fizz() {
  if (reduced || document.body.classList.contains('nf-page')) return;   /* la 404 a ses propres bulles */
  if (q('.fc') && matchMedia('(max-width: 900px)').matches) return;   /* FAQ sur mobile : pas de canvas plein écran en mélange « difference » par-dessus le défilement (saccades) */
  const cv = document.createElement('canvas'); cv.className = 'fizz'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0;
  const resize = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };

  resize(); addEventListener('resize', resize);

  const B = [], POPS = [];
  const max = () => (W < 700 ? 18 : 36);
  const m = { x: -9999, y: -9999, vx: 0, vy: 0 };
  addEventListener('pointermove', e => { if (m.x > -9000) { m.vx = e.clientX - m.x; m.vy = e.clientY - m.y; } m.x = e.clientX; m.y = e.clientY; }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { m.x = m.y = -9999; });

  const rnd = (a, b) => a + Math.random() * (b - a);

  /* sprites dessinés une seule fois : chaque bulle n'est ensuite qu'un drawImage */
  const SP = 128;
  const sprite = draw => { const c = document.createElement('canvas'); c.width = c.height = SP; draw(c.getContext('2d'), SP / 2); return c; };
  const radial = (g, r, stops) => { const gr = g.createRadialGradient(0, 0, 0, 0, 0, r); stops.forEach(([o, a]) => gr.addColorStop(o, `rgba(255,255,255,${a})`)); return gr; };
  const BUB = sprite((g, c) => {
    const R = c - 2;
    g.translate(c, c);
    g.fillStyle = radial(g, R, [[0, 0], [.6, .04], [.85, .26], [.95, .85], [1, .1]]);   // bord plus dense : effet de Fresnel
    g.beginPath(); g.arc(0, 0, R, 0, 6.2832); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = R * .15; g.beginPath(); g.arc(0, 0, R - g.lineWidth / 2, 0, 6.2832); g.stroke();   // contour net : en négatif (mix-blend difference), lisible sur l'orange comme sur le crème
    g.save(); g.translate(-R * .36, -R * .4); g.rotate(-.75); g.scale(1, .58);        // reflet de la fenêtre
    g.fillStyle = radial(g, R * .32, [[0, .95], [.5, .5], [1, 0]]);
    g.beginPath(); g.arc(0, 0, R * .32, 0, 6.2832); g.fill(); g.restore();
    g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = R * .07; // lumière rebondie, en bas à droite
    g.beginPath(); g.arc(0, 0, R * .8, .2, 1.4); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(-R * .56, -R * .12, R * .05, 0, 6.2832); g.fill();
  });
  const GLINT = sprite((g, c) => { g.translate(c, c); g.fillStyle = radial(g, c, [[0, 1], [.3, .65], [1, 0]]); g.fillRect(-c, -c, SP, SP); });
  const BOKEH = sprite((g, c) => { g.translate(c, c); g.fillStyle = radial(g, c, [[0, .08], [.7, .14], [.9, .32], [1, 0]]); g.fillRect(-c, -c, SP, SP); });

  /* z : profondeur (0 = loin, 1 = près, au-delà = flou de premier plan) */
  function make(x, y, r, z, extra = {}) {
    return Object.assign({ x, y, r, z, vx: 0, vy: 0, rise: .15 + z * .85 + rnd(0, .25), ph: rnd(0, 6.28), wob: rnd(.3, .9),
      a: 0, target: rnd(.6, .95) * (.55 + Math.min(z, 1) * .45), life: 0, ttl: Infinity, glint: Math.random() < .25, dying: false }, extra);
  }
  function spawn() {
    const x = rnd(0, W);
    const z = Math.random() ** 1.6;
    const r = z < .5 ? rnd(2.2, 3) + z * 2.4 : rnd(2.4, 3.6) + (z - .5) * 10;
    if (Math.random() < .68) B.push(make(x, H + 10, r, z));
    else B.push(make(x, rnd(H * .3, H * .95), r, z, { ttl: rnd(160, 420) })); // apparition spontanée à mi-hauteur
  }
  function burst(x, y, n = 12) {
    for (let i = 0; i < n; i++) B.push(make(x + rnd(-6, 6), y + rnd(-6, 6), rnd(.8, 4.2), rnd(.5, 1), { vx: rnd(-2.6, 2.6), vy: rnd(-3.4, -.6), a: .9, ttl: rnd(90, 220) }));
  }
  /* léger parallaxe à la souris : les plans proches bougent plus que les lointains */
  let par = 0;
  function pop(b, x = b.x) {
    b.dead = true;
    POPS.push({ x, y: b.y, r: b.r, t: 0 });
  }
  addEventListener('click', e => {
    if (e.target.closest('a, button, input, textarea, label, summary, .pdp, .menu, #map, [data-open]')) return;
    burst(e.clientX, e.clientY);
  });

  /* visibles dans le hero ; ailleurs, seulement après un moment sans scroller */
  const heroEl = q('.hero'), IDLE = 10000;
  let lastY = scrollY, lastScroll = performance.now();
  (function tick() {
    ctx.clearRect(0, 0, W, H);
    const dy = scrollY - lastY; lastY = scrollY;
    const now = performance.now();
    if (Math.abs(dy) > .5) lastScroll = now;
    const inHero = !!heroEl && heroEl.getBoundingClientRect().bottom > H * .35;
    const idle = now - lastScroll > IDLE;
    const scrolling = now - lastScroll < 220;      /* dès qu'on défile, tout s'efface vite, même dans le haut de l'accueil */
    const active = idle && !inHero && !scrolling;      /* jamais sur le héros ; ailleurs, seulement après un moment d'inactivité */
    if (active && B.length < max() && Math.random() < (inHero ? .09 : .06)) spawn();
    const speed = Math.hypot(m.vx, m.vy);
    par += ((m.x > -9000 ? m.x / W - .5 : 0) - par) * .05;
    ctx.strokeStyle = ctx.fillStyle = '#fff';
    ctx.lineWidth = 1;

    for (let i = B.length - 1; i >= 0; i--) {
      const b = B[i];
      b.life++;
      const px = b.x - par * (b.z - .4) * 60;   // position affichée, décalée selon la profondeur
      /* souris : répulsion douce + un peu de l'élan du geste (moins forte au loin) */
      const dx = px - m.x, dy2 = b.y - m.y, d = Math.hypot(dx, dy2) || 1, R = 120, k = .35 + Math.min(b.z, 1) * .8;
      let grow = 0;
      if (d < R && !b.bokeh) {
        const f = (1 - d / R) ** 2;
        b.vx += ((dx / d) * f * 2.2 + m.vx * .03 * f) * k;
        b.vy += ((dy2 / d) * f * 2.2 + m.vy * .03 * f) * k;
        grow = f;
        if (speed > 28 && d < b.r + 10 && b.r > 1.6) pop(b, px);   // frôlée vite, la bulle éclate
      }
      b.vx *= .93; b.vy *= .93;
      b.ph += .03 * b.wob;
      b.x += b.vx + Math.sin(b.ph) * .28 * b.wob;
      b.y += b.vy - b.rise - dy * (.08 + b.z * .45);   // profondeur au scroll : les plans proches filent plus vite

      if (!b.dying && (b.life > b.ttl || b.y < H * .06 || !active)) b.dying = true;   // on reprend le scroll : fondu
      b.a += b.dying ? (active ? -.02 : -.12) : (b.target - b.a) * (inHero ? .04 : .015);
      if (b.dead || b.a <= 0 || b.y < -40 || px < -40 || px > W + 40) { B.splice(i, 1); continue; }

      const r = b.r * (1 + grow * .35);
      ctx.globalAlpha = Math.max(0, b.a);
      if (b.bokeh) { ctx.drawImage(BOKEH, px - r, b.y - r, r * 2, r * 2); continue; }
      /* la bulle ondule en montant : légère déformation élastique */
      const q2 = Math.sin(b.ph * 1.7) * .07, w = r * 2.06 * (1 + q2), h = r * 2.06 * (1 - q2);
      ctx.globalAlpha = Math.min(1, Math.max(0, b.a) * 1.6);   /* le contour (en négatif) doit rester franc : sur l'orange, une opacité partielle le délave en gris */
      ctx.drawImage(BUB, px - w / 2, b.y - h / 2, w, h);
    }
    /* éclats */
    for (let i = POPS.length - 1; i >= 0; i--) {
      const p = POPS[i]; p.t++;
      const k = p.t / 22, e = 1 - (1 - k) ** 3;
      ctx.globalAlpha = (1 - k) * .8;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r + e * (p.r * 2.5 + 8), 0, 6.2832); ctx.stroke();
      for (let s = 0; s < 5; s++) {
        const an = s * 1.2566 + p.r, dd = p.r + e * (p.r * 3 + 12);
        ctx.beginPath(); ctx.arc(p.x + Math.cos(an) * dd, p.y + Math.sin(an) * dd, .9 * (1 - k), 0, 6.2832); ctx.fill();
      }
      if (p.t >= 22) POPS.splice(i, 1);
    }
    ctx.globalAlpha = 1;
    m.vx *= .8; m.vy *= .8;
    requestAnimationFrame(tick);
  })();
})();


/* Transition de départ : un court temps pour laisser le contenu se retirer avant de changer de page.
   Rien pour les liens externes, les ancres, les clics modifiés ni « réduire les animations ». */
(function pageLeave() {
  if (reduced) return;
  addEventListener('pageshow', e => { if (e.persisted) document.documentElement.classList.remove('is-leaving'); });
  addEventListener('click', e => {
    const a = e.target.closest?.('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/\.html$|\/$/.test(u.pathname)) return;
    if (u.pathname === location.pathname && u.search === location.search) return;
    e.preventDefault();
    document.documentElement.classList.add('is-leaving');
    setTimeout(() => { location.href = a.href; }, 300);
  });
})();


/* Héros : les photos défilent en fondu (la carte change de couleur avec elles) ; la souris déplace photo et carte à des profondeurs différentes,
   si bien que le hublot de la bouteille montre la photo qui glisse derrière */
(function heroCard() {
  const hx = q('.hx'); if (!hx) return;
  const slides = qa('.hx__bg', hx), dots = qa('.hx__dots i', hx);
  let k = 0, visible = true;
  const apply = i => {
    slides.forEach((s, j) => s.classList.toggle('on', j === i)); dots.forEach((d, j) => d.classList.toggle('on', j === i));
    hx.style.setProperty('--hx-card', slides[i].dataset.card); hx.style.setProperty('--hx-ink', slides[i].dataset.ink);
  };
  apply(0);
  /* le hublot occupe exactement la zone centrale réservée de la carte : il ne peut plus passer sous le texte */
  const card = q('.hx__card', hx), mid = q('.hx__mid', hx);
  /* desktop : carte élargie vers la gauche (même distance au bord que le haut), bouteille grande dans la colonne de droite */
  let colW = 0, padR = 0;
  const wide = () => { const on = innerWidth > 860 && !document.documentElement.classList.contains('hero-a'); hx.classList.toggle('hx--wide', on); if (!on) return;
    const h = card.offsetHeight, W = hx.offsetWidth, gap = (hx.offsetHeight - h) / 2, cw = W / 2 + h * .37 - gap; colW = h * .56; padR = parseFloat(getComputedStyle(card).paddingRight) || 24;
    hx.style.setProperty('--cx', gap + 'px'); hx.style.setProperty('--cw2', cw + 'px'); hx.style.setProperty('--col', colW + 'px'); hx.style.setProperty('--mark-x', (gap + cw - padR - colW / 2) + 'px'); };
  const fit = () => { wide(); const padT = 8, padB = 10, h = mid.offsetHeight, hole = Math.max(80, h - padT - padB); card.style.setProperty('--hole-h', hole + 'px'); if (hx.classList.contains('hx--wide')) card.style.setProperty('--hole-r', (padR + colW / 2 - hole * 100 / 263 / 2) + 'px'); card.style.setProperty('--hole-y', (mid.offsetTop + padT + hole / 2) + 'px'); };   /* offset* : insensible à l'animation d'entrée de la carte */
  const placeMark = () => { const h = hx.getBoundingClientRect(), c = card.getBoundingClientRect(), hy = parseFloat(card.style.getPropertyValue('--hole-y')) || 0; hx.style.setProperty('--hole-h', card.style.getPropertyValue('--hole-h')); const wd = hx.classList.contains('hx--wide'), my = wd ? card.offsetTop - card.offsetHeight / 2 + hy : c.top - h.top + hy * (c.height / card.offsetHeight);   /* desktop : mesure par offset, insensible à l'animation d'entrée de la carte (sinon le logo se décale de quelques pixels à la fin) */ hx.style.setProperty('--mark-y', my + 'px');
    /* le logo suit l'inclinaison de la carte : même transformation, centrée sur le centre de la carte */
    if (hx.classList.contains('hx--wide')) { const mx = parseFloat(hx.style.getPropertyValue('--mark-x')) || 0; hx.style.setProperty('--mark-ox', (card.offsetLeft + card.offsetWidth / 2 - mx) + 'px'); hx.style.setProperty('--mark-oy', (card.offsetTop - my) + 'px'); } };
  const fitAll = () => { fit(); placeMark(); { const gap = Math.max(0, (hx.offsetHeight - card.offsetHeight) / 2), cw = card.offsetWidth, W = hx.offsetWidth, btns = q('.hx__btns', hx), dots = q('.hx__dots', hx);
      /* alignés sur le bas de la carte seulement s'il reste la place à côté d'elle ; sinon retour à la marge du cadre */
      hx.style.setProperty('--lead-top', gap + 'px'); hx.classList.remove('hx--stack'); const rowOk = W - btns.offsetLeft - btns.offsetWidth >= 0 && btns.offsetLeft > (hx.classList.contains('hx--wide') ? gap + cw : (W + cw) / 2) + 24;
      if (!rowOk && innerWidth > 860) hx.classList.add('hx--stack');
      hx.style.setProperty('--btn-gap', (rowOk || hx.classList.contains('hx--stack') ? gap : (gap >= btns.offsetHeight + 36 ? (gap - btns.offsetHeight) / 2 : 30)) + 'px');
      hx.style.setProperty('--dots-gap', (dots.offsetLeft + dots.offsetWidth < (W - cw) / 2 - 24 ? gap : 30) + 'px'); } hx.style.setProperty('--card-w', card.offsetWidth + 'px'); };
  fitAll(); addEventListener('resize', fitAll); addEventListener('load', fitAll); setTimeout(fitAll, 1600); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll); if (window.ResizeObserver) new ResizeObserver(fitAll).observe(card);
  if (!reduced && slides.length > 1) {
    if (window.IntersectionObserver) new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: .2 }).observe(hx);
    /* défilement adouci : 8 s par photo, en pause seulement quand la souris ou le clavier est sur un bouton, et arrêt définitif après un tour complet des photos (ou dès que l'on choisit une photo avec les points) */
    let tm, steps = 0, held = false;
    const stop = () => { clearInterval(tm); tm = 0; };
    const arm = () => { clearInterval(tm); tm = setInterval(() => {
      if (!visible || document.hidden || held) return;
      apply(k = (k + 1) % slides.length); steps++;
      if (k === 0 && steps >= slides.length) stop();
    }, 8000); };
    const hot = '.btn, a, button, [role=button]';   /* pause seulement sur un élément cliquable : le reste du héros défile même sous la souris */
    hx.addEventListener('pointerover', e => { if (e.target.closest(hot)) held = true; }); hx.addEventListener('pointerout', e => { if (e.target.closest(hot)) held = false; });
    hx.addEventListener('focusin', () => { held = true; }); hx.addEventListener('focusout', () => { held = false; });
    arm(); window.__hxArm = stop;   /* un clic sur un point : le visiteur prend la main, le défilement s'arrête */
  }
  dots.forEach((d, j) => {
    d.setAttribute('role', 'button'); d.tabIndex = 0; d.setAttribute('aria-label', 'Image ' + (j + 1));
    const pick = () => { apply(k = j); if (window.__hxArm) window.__hxArm(); };
    d.addEventListener('click', pick);
    d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });
  if (reduced || !matchMedia('(hover: hover)').matches) return;
  let tx = 0, ty = 0, mx = 0, my = 0, run = 0;
  const loop = () => { mx += (tx - mx) * .08; my += (ty - my) * .08; hx.style.setProperty('--mx', mx.toFixed(3)); hx.style.setProperty('--my', my.toFixed(3)); run = Math.abs(tx - mx) + Math.abs(ty - my) > .002 ? requestAnimationFrame(loop) : 0; };
  const go = () => { if (!run) run = requestAnimationFrame(loop); };
  hx.addEventListener('pointermove', e => { const r = hx.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; go(); });
  hx.addEventListener('pointerleave', () => { tx = ty = 0; go(); });
})();
