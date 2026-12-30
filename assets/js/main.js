/* Portfolio : Mohamed Said Kaba
 * Le contenu est dans content/*.js (textes bilingues {fr, en}). Ce fichier ne fait que l'afficher.
 * Le titre de l'onglet se change dans la balise <title> de index.html.
 */
(function () {
  'use strict';

  var FILES = ['site', 'profile', 'projects', 'structures', 'works', 'tools', 'tenders', 'videos'];
  var D = {};
  var lang = 'fr';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Icônes ---------- */
  var ICONS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pin: '<path d="M12 22s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.3c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a12.8 12.8 0 0 0-6.7 0C5.7 1 4.6 1.3 4.6 1.3a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3 8.5c0 5.2 3.1 6.4 6.1 6.7A3 3 0 0 0 8.2 17.5V21"/>',
    images: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 8"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    prev: '<path d="M15 6l-6 6 6 6"/>',
    next: '<path d="M9 6l6 6-6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
    code: '<path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    beam: '<path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6"/>',
    truss: '<path d="M2 18h20M2 18 7 8l5 10 5-10 5 10M7 8h10"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    bridge: '<path d="M2 9h20M2 9v10M22 9v10M7 9v10M17 9v10M2 9c3 4 7 4 10 0 3 4 7 4 10 0"/>',
    road: '<path d="M8 3 4 21M16 3l4 18M12 4v3M12 11v3M12 18v2"/>',
    water: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    soil: '<path d="M2 8h20M2 13h20M2 18h20M6 8v5M14 13v5M18 8v5M10 18v3"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M11 21v-3h2v3"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>'
  };
  function icon(name) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '1.8'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
    s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'ico');
    s.innerHTML = ICONS[name] || ''; return s;
  }

  /* ---------- Utilitaires ---------- */
  function pickLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang'); if (q === 'fr' || q === 'en') return q;
      var s = localStorage.getItem('lang'); if (s === 'fr' || s === 'en') return s;
    } catch (e) {}
    return 'fr';
  }
  function t(v) { if (v == null) return ''; if (typeof v === 'string') return v; return v[lang] != null ? v[lang] : (v.fr || ''); }
  function list(v) { if (!v) return []; return Array.isArray(v) ? v : (v[lang] || v.fr || []); }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === false || v == null) return;
      if (k === 'class') n.className = v; else if (k === 'text') n.textContent = v; else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v); else n.setAttribute(k, v);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function tags(a) { return el('div', { class: 'tags' }, (a || []).map(function (x) { return el('span', { class: 'tag', text: x }); })); }
  function head(title, lead, extra) {
    return el('div', { class: 'sec-head' }, [el('div', null, [el('h2', { text: title }), lead ? el('p', { class: 'lead', text: lead }) : null]), extra || null]);
  }
  function section(id, cls, kids) { return el('section', { id: id, class: cls || '' }, [el('div', { class: 'wrap' }, kids)]); }
  var CAT = { tool: 'cat_tool', project: 'cat_project', study: 'cat_study' };

  /* ---------- Accueil ---------- */
  function renderHero() {
    var S = D.site, P = D.profile;
    var text = el('div', null, [
      el('div', { class: 'badges' }, list(S.badges).map(function (b) { return el('span', { class: 'badge', text: b }); })),
      el('h1', null, [S.firstName + ' ', el('span', { class: 'n2', text: S.lastName })]),
      el('div', { class: 'title', text: t(S.title) }),
      el('p', { class: 'tagline', text: t(S.tagline) }),
      el('div', { class: 'btns' }, [
        el('a', { class: 'btn primary', href: '#projets' }, [t(S.ui.seeWork), icon('arrow')]),
        el('a', { class: 'btn ghost', href: '#contact', text: t(S.ui.contact) })
      ]),
      el('div', { class: 'place' }, [icon('pin'), t(S.location)])
    ]);
    // portrait détouré devant un halo bleu et doré
    var portrait = el('div', { class: 'portrait' }, [
      el('div', { class: 'halo', 'aria-hidden': 'true' }, [el('span', { class: 'glow' }), el('span', { class: 'ring r1' }), el('span', { class: 'ring r2' })]),
      el('img', { class: 'cutout', src: S.photo, alt: S.firstName + ' ' + S.lastName, width: 676, height: 1300 })
    ]);
    var kpis = el('div', { class: 'kpis' }, P.kpis.map(function (k) {
      return el('div', { class: 'kpi' }, [el('b', { text: k.value, 'data-count': k.value }), el('span', { text: t(k.label) })]);
    }));
    // bandeau d'images : visuels des projets, dupliqués pour une boucle continue
    var pics = [];
    D.projects.groups.forEach(function (g) { (g.items || []).forEach(function (p) { (p.images || []).slice(0, p.featured ? 4 : 2).forEach(function (im, k) { pics.push({ p: p, g: g, im: im, k: k }); }); }); });
    var marquee = null;
    if (pics.length) {
      var track = el('div', { class: 'marquee-track' });
      pics.concat(pics).forEach(function (p, i) {
        track.appendChild(el('button', { type: 'button', 'aria-label': t(p.p.title), tabindex: i < pics.length ? '0' : '-1', onclick: function () { projOpen(p.p, p.g, p.k); } },
          [el('img', { src: p.im.src, alt: '', loading: 'lazy' })]));
      });
      marquee = el('div', { class: 'marquee' }, [track]);
    }
    return el('section', { id: 'accueil', class: 'hero' }, [el('div', { class: 'wrap' }, [el('div', { class: 'hero-grid' }, [text, portrait]), kpis, marquee])]);
  }

  /* ---------- Projets ---------- */
  function projOpen(p, g, i) {
    openWork({ title: p.title, org: g.org, period: p.period, summary: p.summary, story: p.story, points: (p.featured || !p.story) ? p.role : null, pointsLabel: D.site.ui.myRole, tags: p.tags, images: p.images || [] }, i || 0);
  }
  // Grille équilibrée : rangées de 3, mais jamais une carte seule en bout de rangée
  // (4 → 2+2, 5 → 3+2, 7 → 3+2+2). Grille de 6 colonnes : 3 par rangée = span 2, 2 par rangée = span 3.
  function balanced(nodes, fixed) {
    var n = nodes.length, rows = [], r = n;
    if (fixed) rows = fixed.slice();
    else if (n <= 3) rows = [n];
    else while (r > 0) { if (r === 4) { rows.push(2, 2); r = 0; } else if (r === 2) { rows.push(2); r = 0; } else { rows.push(3); r -= 3; } }
    var k = 0;
    rows.forEach(function (size) { for (var j = 0; j < size; j++) { var nd = nodes[k++]; if (nd) nd.classList.add('s' + (6 / size)); } });
    return el('div', { class: 'pc-grid bal' }, nodes);
  }
  function kindLabel(k) { var U = D.site.ui; return k ? t(U[k]) : ''; }
  function renderProjects() {
    var PR = D.projects, U = D.site.ui; if (!PR) return null;
    var n = 0;
    var groups = PR.groups.map(function (g) {
      // en-tête sur 3 lignes : entreprise, activité, poste · contrat · dates (ou accroche pour les stages)
      var ghead = el('div', { class: 'pj-ghead' }, [
        el('h3', { text: ((g.line && !g.stages) ? (lang === 'en' ? 'At ' : 'Chez ') : '') + t(g.org) }),
        g.line ? el('div', { class: 'pj-gline', text: t(g.line) }) : null,
        g.role ? el('div', { class: 'pj-grole', text: t(g.role) }) : null,
        g.intro ? el('div', { class: 'pj-gintro', text: t(g.intro) }) : null
      ]);
      // groupe Stages : petites cartes (contenu de works.js)
      if (g.stages) {
        var W = (D.works && D.works.items) || [];
        var cards = g.stages.map(function (id) { return W.filter(function (w) { return w.id === id; })[0]; }).filter(Boolean).map(card);
        return el('div', { class: 'pj-group pj-stages' }, [ghead, balanced(cards, g.rows)]);
      }
      var items = (g.items || []).map(function (p) {
        n++;
        var imgs = p.images || [], num = (n < 10 ? '0' : '') + n;
        var cover;
        if (imgs.length) {
          cover = el('button', { type: 'button', class: 'pc-cover', 'aria-label': t(p.title), onclick: function () { projOpen(p, g, 0); } }, [
            el('img', { src: imgs[0].src, alt: t(imgs[0].caption), loading: 'lazy' }),
            imgs.length > 1 ? el('span', { class: 'pc-count' }, [icon('images'), String(imgs.length)]) : null
          ]);
        } else {
          cover = el('div', { class: 'pc-cover empty' }, [icon(p.icon || 'beam'), el('span', { text: t(U.soon) })]);
        }
        var strip = null;
        if (p.featured && imgs.length > 2) {
          strip = el('div', { class: 'pc-strip' }, imgs.slice(1, 7).map(function (im, k) {
            return el('button', { type: 'button', 'aria-label': t(im.caption), onclick: function () { projOpen(p, g, k + 1); } }, [el('img', { src: im.src, alt: '', loading: 'lazy' })]);
          }));
        }
        var body = el('div', { class: 'pc-body' }, [
          el('div', { class: 'pc-meta' }, [el('span', { class: 'pj-num', text: num }), el('span', { text: t(p.period) })]),
          el('h3', { text: t(p.title) }),
          el('div', { class: 'pj-where', text: t(p.where) }),
          el('p', { class: 'pj-sum', text: t(p.summary) }),
          (p.featured && p.story) ? el('div', { class: 'pj-rolebox' }, [el('b', { text: t(U.myRole) }), el('p', { text: t(p.story) }), el('ul', null, list(p.role).map(function (x) { return el('li', { text: x }); }))]) : null,
          // l'implication détaillée s'ouvre au clic (visionneuse), la carte reste légère
          el('button', { type: 'button', class: 'pj-more', onclick: function () { if (p.hyp) { openPanel(hypNode(p.hyp)); } else { projOpen(p, g, 0); } } }, [p.hyp ? t(p.hyp.button) : ((p.featured && p.story) ? (lang === 'en' ? 'See photos' : 'Voir les photos') : t(U.myRole)), icon('arrow')])
        ]);
        return el('article', { class: 'pc' + (p.featured ? ' featured' : '') }, [el('div', { class: 'pc-media' }, [cover, strip]), body]);
      });
      var blocks = [ghead];
      if (g.subs) {
        // sous-groupes (ex. programme SP2M) : on garde l'ordre des projets défini dans chaque sous-groupe
        var byId = {}; g.items.forEach(function (p, i) { byId[p.id] = items[i]; });
        g.subs.forEach(function (sg) {
          blocks.push(el('div', { class: 'pj-sub' }, [el('h4', { text: t(sg.label) }), sg.intro ? el('p', { text: t(sg.intro) }) : null]));
          blocks.push(balanced(sg.items.map(function (id) { return byId[id]; }).filter(Boolean)));
        });
      } else {
        blocks.push(balanced(items));
      }
      return el('div', { class: 'pj-group' }, blocks);
    });
    return section('projets', '', [head(t(U.h_projects), t(U.lead_projects))].concat(groups));
  }

  /* ---------- Ouvrages ---------- */
  var structIdx = 0;
  function slot(img, soon, cls) {
    var all = (Array.isArray(img) ? img : (img ? [img] : [])).map(function (f) { return f.src && typeof f.src === 'object' ? { src: t(f.src), caption: f.caption } : f; });
    if (all.length && all[0].src) { var f = all[0]; return el('button', { type: 'button', class: 'sf-img ' + (cls || ''), onclick: function () { openWork({ title: '', images: all }, 0); } }, [el('img', { src: f.src, alt: t(f.caption), loading: 'lazy' }), f.caption ? el('span', { class: 'sf-cap', text: t(f.caption) }) : null, all.length > 1 ? el('span', { class: 'count' }, [icon('images'), String(all.length)]) : null]); }
    return el('div', { class: 'sf-img soon ' + (cls || '') }, [icon('chart'), el('span', { text: soon })]);
  }
  function structFiche(s) {
    var U = D.site.ui;
    if (s.soon) return el('article', { class: 'sf' }, [el('header', { class: 'sf-head' }, [el('div', null, [el('span', { class: 'sf-proj', text: t(s.project) }), el('h3', { text: t(s.title) })])]), el('div', { class: 'sf-soon' }, [icon('beam'), el('p', { text: t(s.soon) })])]);
    // Blocs facultatifs d'une fiche : phrase simple, légende, chiffres clés, barres "capacité utilisée", données techniques.
    function note(v) { return v ? el('p', { class: 'sf-note', text: t(v) }) : null; }
    function legend(v) { return v ? el('div', { class: 'sf-legend' }, v.map(function (x) { return el('span', { class: x.kind, text: t(x.label) }); })) : null; }
    function figures(v) { return v ? el('div', { class: 'sf-figs' }, v.map(function (x) { return el('div', null, [el('b', { text: t(x.value) }), el('span', { text: t(x.label) })]); })) : null; }
    function bars(v) {
      return v ? el('div', { class: 'sf-bars' }, [el('b', { class: 'sf-bt', text: t(s.barsTitle || U.st_used) })].concat(v.map(function (x) {
        return el('div', { class: 'sf-bar' }, [el('span', { text: t(x.label) }), el('b', { text: x.pct + (lang === 'fr' ? ' %' : '%') }), el('i', null, [el('u', { style: 'width:' + x.pct + '%' })]), el('small', { text: t(x.detail) })]);
      }))) : null;
    }
    function specs(v) { return v ? el('dl', { class: 'sf-specs' }, v.reduce(function (a, x) { return a.concat([el('dt', { text: t(x.k) }), el('dd', { text: t(x.v) })]); }, [])) : null; }
    var N = s.notes || {}, P = s.specs || {};
    function col(n, label, kids) { return el('div', { class: 'sf-col' }, [el('div', { class: 'sf-step' }, [el('i', { text: String(n) }), label])].concat(kids)); }
    return el('article', { class: 'sf' + (s.notes ? ' rich' : '') + (s.portrait ? ' vert' : ''), style: (s.ratio ? '--r:' + s.ratio + ';' : '') + (s.ratioNeed ? '--r1:' + s.ratioNeed : '') || null }, [
      el('header', { class: 'sf-head' }, [
        el('div', null, [el('span', { class: 'sf-proj', text: t(s.project) }), el('h3', { text: t(s.title) })]),
        tags(s.codes)
      ]),
      el('div', { class: 'sf-cols' }, [
        col(1, t(U.st_need), [el('p', { class: 'sf-need', text: t(s.need) }), s.needImg ? slot(s.needImg, '') : null, legend(s.legend), figures(s.figures),
          !list(s.facts).length ? null : el('div', { class: 'sf-keys' }, [el('b', { text: t(U.st_keys) }), el('ul', null, list(s.facts).map(function (f) { return el('li', { text: f }); }))])]),
        col(2, t(U.st_model), [slot(s.model, t(U.st_modelSoon)), note(N.model), specs(P.model)]),
        col(3, t(U.st_result), [slot(s.result, t(U.st_resultSoon)), note(N.result), bars(s.bars)]),
        col(4, t(U.st_built), [slot(s.built, '', s.notes ? '' : 'built'), note(N.built), specs(P.built)])
      ])
    ]);
  }
  function renderStructures() {
    var S = D.structures, U = D.site.ui; if (!S || !S.items.length) return null;
    var holder = el('div', { class: 'sf-holder' }, [structFiche(S.items[structIdx])]);
    var tabs = el('div', { class: 'sf-tabs', role: 'tablist' }, S.items.map(function (s, i) {
      return el('button', { type: 'button', role: 'tab', 'aria-selected': String(i === structIdx), onclick: function () {
        structIdx = i; holder.textContent = ''; holder.appendChild(structFiche(s));
        tabs.querySelectorAll('button').forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); });
      } }, [el('small', { text: t(s.project).split(/ :|,/)[0] }), el('span', { text: t(s.title) })]);
    }));
    return section('ouvrages', 'alt', [head(t(U.h_struct), t(U.lead_struct)), tabs, holder]);
  }

  /* ---------- Stages et études ---------- */
  function coverOf(w) {
    var cover;
    if (w.images && w.images.length) {
      cover = el('div', { class: 'cover' }, [el('img', { src: w.images[0].src, alt: t(w.title), loading: 'lazy', class: w.coverTop ? 'top' : false })]);
      if (w.images.length > 1) cover.appendChild(el('span', { class: 'count' }, [icon('images'), String(w.images.length)]));
    } else {
      cover = el('div', { class: 'cover placeholder' }, [icon(w.icon || 'bridge'), el('span', { class: 'soon', text: t(D.site.ui.soon) })]);
    }
    return cover;
  }
  function card(w) {
    return el('button', { type: 'button', class: 'card', onclick: function () { openWork(w, 0); } }, [
      coverOf(w),
      el('div', { class: 'body' }, [
        el('div', { class: 'meta', text: [t(w.org), t(w.period)].filter(Boolean).join(' · ') }),
        el('h3', { text: t(w.title) }),
        el('p', { text: t(w.summary) }),
        tags(w.tags)
      ])
    ]);
  }
  function renderStudies() {
    var U = D.site.ui;
    var items = D.works.items.filter(function (w) { return w.cat === 'study'; });
    if (!items.length) return null;
    return section('etudes', 'alt', [head(t(U.h_studies), t(U.lead_studies)), el('div', { class: 'grid' }, items.map(card))]);
  }

  /* ---------- Visionneuse ---------- */
  var lb = null, lbWork = null, lbIdx = 0, lastFocus = null;
  function openWork(w, idx) {
    lbWork = w; lbIdx = idx || 0; lastFocus = document.activeElement;
    var U = D.site.ui, imgs = w.images || [];
    lb.textContent = '';
    var box = el('div', { class: 'lb-box' + (imgs.length ? '' : ' no-media') + (imgs.length && !t(w.title) ? ' media-only' : '') });
    box.appendChild(el('button', { type: 'button', class: 'lb-close', 'aria-label': t(U.close), onclick: closeWork }, [icon('close')]));
    if (imgs.length) {
      var stage = el('div', { class: 'stage' }, [el('img', { id: 'lb-img', alt: '' })]);
      if (imgs.length > 1) {
        stage.appendChild(el('button', { type: 'button', class: 'nav-btn prev', 'aria-label': '<', onclick: function () { show(lbIdx - 1); } }, [icon('prev')]));
        stage.appendChild(el('button', { type: 'button', class: 'nav-btn next', 'aria-label': '>', onclick: function () { show(lbIdx + 1); } }, [icon('next')]));
      }
      var media = el('div', { class: 'lb-media' }, [stage, el('div', { class: 'cap', id: 'lb-cap' })]);
      if (imgs.length > 1) media.appendChild(el('div', { class: 'lb-thumbs' }, imgs.map(function (im, i) {
        return el('button', { type: 'button', 'data-i': i, onclick: function () { show(i); } }, [el('img', { src: im.src, alt: '' })]);
      })));
      box.appendChild(media);
      // balayage tactile
      var x0 = null;
      stage.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      stage.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(lbIdx + (dx < 0 ? 1 : -1)); x0 = null; });
    }
    if (!(imgs.length && !t(w.title))) box.appendChild(el('div', { class: 'lb-info' }, [
      el('div', { class: 'card-meta meta', style: 'font-size:.75rem;font-weight:600;letter-spacing:.04em;color:var(--blue);text-transform:uppercase', text: [t(w.org), t(w.period)].filter(Boolean).join(' · ') }),
      el('h3', { text: t(w.title) }),
      el('p', { text: t(w.summary) }),
      w.pointsLabel ? el('b', { class: 'lb-plabel', text: t(w.pointsLabel) }) : null,
      w.story ? el('p', { class: 'lb-story', text: t(w.story) }) : null,
      el('ul', null, list(w.points).map(function (p) { return el('li', { text: p }); })),
      tags(w.tags)
    ]));
    lb.appendChild(box);
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (imgs.length) show(lbIdx);
    box.querySelector('.lb-close').focus();
  }
  function show(i) {
    var imgs = lbWork.images; lbIdx = (i + imgs.length) % imgs.length;
    var im = document.getElementById('lb-img'); im.src = imgs[lbIdx].src; im.alt = t(imgs[lbIdx].caption);
    document.getElementById('lb-cap').textContent = (lbIdx + 1) + ' / ' + imgs.length + '  ·  ' + t(imgs[lbIdx].caption);
    lb.querySelectorAll('.lb-thumbs button').forEach(function (b) { b.setAttribute('aria-current', String(+b.dataset.i === lbIdx)); });
  }
  function closeWork() {
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); lb.textContent = '';
    document.body.style.overflow = ''; lbWork = null; if (lastFocus) lastFocus.focus();
  }

  /* ---------- Outils ---------- */
  function hypNode(h) {
    return el('div', { class: 'hyp' }, [el('h3', { text: t(h.title) }), el('dl', null, [].concat.apply([], h.items.map(function (it) { return [el('dt', { text: t(it.k) }), el('dd', { text: t(it.v) })]; })))]);
  }
  function openPanel(node) {
    lastFocus = document.activeElement; lbWork = { images: [] };
    lb.textContent = '';
    var box = el('div', { class: 'lb-box no-media panel' }, [el('button', { type: 'button', class: 'lb-close', 'aria-label': t(D.site.ui.close), onclick: closeWork }, [icon('close')]), node]);
    lb.appendChild(box); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; box.querySelector('.lb-close').focus();
  }
  function videoNode(src) {
    if (!src) return el('div', { class: 'demo-video soon' }, [icon('play'), el('span', { text: t(D.site.ui.t_videoSoon) })]);
    var yt = src.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
    if (yt) return el('div', { class: 'demo-video' }, [el('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + yt[1] + '?autoplay=1&rel=0', allow: 'autoplay; fullscreen', allowfullscreen: '', title: 'video' })]);
    return el('div', { class: 'demo-video' }, [el('video', { src: src, controls: '', autoplay: '', playsinline: '' })]);
  }
  function openDemo(x) {
    var U = D.site.ui;
    var vslot = el('div', { class: 'demo-vslot' });
    var node = el('div', { class: 'demo' }, [
      el('div', { class: 'demo-kicker', text: x.name + ' ' + x.version }),
      el('h3', { text: t(U.t_demo) }),
      el('ol', { class: 'demo-steps' }, list(x.steps).map(function (s) { return el('li', null, [el('b', { text: s[0] }), el('span', { text: s[1] })]); })),
      el('p', { class: 'demo-ref' }, ['Refer to ', el('a', { href: '#', onclick: function (e) { e.preventDefault(); vslot.textContent = ''; vslot.appendChild(videoNode(x.video)); }, text: 'video' })]),
      vslot
    ]);
    openPanel(node);
  }
  function toolFiche(x, i) {
    var U = D.site.ui;
    var shot = el('button', { type: 'button', class: 'tf-shot', 'aria-label': t(U.t_capture) + ' ' + x.name, onclick: function () { openWork({ title: (x.name + ' ' + (x.version || '')).trim(), summary: x.subtitle, images: [{ src: x.capture, caption: x.captureLabel || U.t_capture }] }, 0); } }, [
      el('img', { src: x.capture, alt: t(x.captureLabel || U.t_capture) + ' ' + x.name, loading: 'lazy' }),
      el('span', { class: 'tf-shot-cap', text: t(x.captureLabel || U.t_capture) })
    ]);
    var info = el('div', { class: 'tf-info' }, [
      el('div', { class: 'tf-top' }, [el('span', { class: 'st prod', text: t(x.badge || U.t_live) }), el('span', { class: 'tf-ver', text: [t(U['tk_' + x.kind]), x.host, t(x.date), x.version].filter(Boolean).join(' · ') })]),
      el('h3', { text: x.name }),
      el('div', { class: 'tf-sub', text: t(x.subtitle) }),
      el('div', { class: 'tf-block' }, [el('b', { text: t(U.t_problem) }), el('p', { text: t(x.problem) })]),
      el('div', { class: 'tf-block' }, [el('b', { text: t(x.doesLabel || U.t_does) }), el('ol', { class: 'tf-steps' }, list(x.steps).map(function (s) { return el('li', null, [el('code', { text: s[0] }), ' ', s[1]]); }))]),
      x.example ? el('p', { class: 'tf-example' }, [icon('chart'), t(x.example)]) : null,
      el('div', { class: 'tf-block' }, [el('b', { text: t(U.t_gains) }), el('ul', { class: 'tf-gains' }, list(x.gains).map(function (g) { return el('li', null, [icon('check'), g]); }))]),
      x.stages ? el('div', { class: 'tf-stages' }, x.stages.map(function (st) {
        var all = [].concat.apply([], x.stages.map(function (z) { return z.images; }));
        return el('div', { class: 'tf-stage' }, [el('b', { text: t(st.label) + ' · ' + st.images.length + ' ' + t(U.t_gallery) }),
          el('div', { class: 'tf-thumbs' }, st.images.map(function (im) {
            return el('button', { type: 'button', 'aria-label': t(im.caption), title: t(im.caption), onclick: function () { openWork({ title: x.name, summary: x.subtitle, tags: x.stack, images: all }, all.indexOf(im)); } }, [el('img', { src: im.src, alt: '', loading: 'lazy' })]);
          }))]);
      })) : null,
      el('div', { class: 'tf-foot' }, [tags(x.stack), el('button', { type: 'button', class: 'btn primary sm', onclick: function () { openDemo(x); } }, [icon('play'), t(U.t_demo)])])
    ]);
    return el('article', { class: 'tf' + (i % 2 ? ' rev' : '') }, [shot, info]);
  }
  function toolSpecs(x) {
    var U = D.site.ui;
    return el('span', { class: 'tc-spec' }, [['kind', t(U['tk_' + x.kind])], ['host', x.host], ['date', t(x.date)], ['version', x.version]].map(function (c) {
      return c[1] ? el('span', { class: 'tc-c ' + c[0] + (c[0] === 'kind' ? ' k-' + x.kind : '') }, [el('small', { text: t(U['tm_' + c[0]]) }), el('b', { text: c[1] })]) : null;
    }));
  }
  function renderTools() {
    var T = D.tools, U = D.site.ui; if (!T) return null;
    var kids = [head(t(U.h_tools), t(U.lead_tools))];
    var grid = el('div', { class: 'tc-grid' });
    var cards = {};
    (T.live || []).forEach(function (x, i) {
      var det = toolFiche(x, 0);
      det.querySelectorAll('.tf-block').forEach(function (bl) { if (bl.querySelector('.tf-steps')) bl.remove(); });
      var open = function () { openPanel(det); };
      cards[x.id] = (el('button', { type: 'button', class: 'tc', onclick: open }, [
        el('span', { class: 'tc-h' }, [
          el('img', { src: x.capture, alt: '', loading: 'lazy' }),
          el('span', { class: 'tc-t' }, [el('b', { text: x.name }), el('small', { text: t(x.subtitle) })]),
          icon('arrow')]),
        toolSpecs(x)]));
    });
    if (T.pfe) {
      var p = T.pfe, has = p.images && p.images.length;
      cards[p.id] = (el(has ? 'button' : 'div', has ? { type: 'button', class: 'tc', onclick: function () { openWork({ title: p.name, summary: p.line, tags: p.stack, images: p.images }, 0); } } : { class: 'tc flat' }, [
        el('span', { class: 'tc-h' }, [
          el('span', { class: 'tc-i' }, [icon('building')]),
          el('span', { class: 'tc-t' }, [el('b', { text: p.name }), el('small', { text: t(p.line) })]),
          has ? icon('arrow') : null]),
        toolSpecs(p)]));
    }
    (T.dev || []).forEach(function (x) {
      cards[x.id] = (el('div', { class: 'tc flat dev' }, [
        el('span', { class: 'tc-h' }, [
          el('span', { class: 'tc-i' }, [icon('code')]),
          el('span', { class: 'tc-t' }, [el('b', { text: x.name }), x.line ? el('small', { text: t(x.line) }) : null]),
          el('span', { class: 'st ' + (x.status === 'soon' ? 'pfe' : 'dev'), text: t(x.status === 'soon' ? U.t_soon : U.t_dev) })]),
        toolSpecs(x)]));
    });
    var order = T.order || [];
    order.concat(Object.keys(cards).filter(function (k) { return order.indexOf(k) < 0; })).forEach(function (k) { if (cards[k]) grid.appendChild(cards[k]); });
    kids.push(grid);
    return section('outils', '', kids);
  }

  /* ---------- Appels d'offres ---------- */
  function renderTenders() {
    var T = D.tenders, U = D.site.ui; if (!T) return null;
    var cycle = el('ol', { class: 'tn-cycle' }, T.steps.map(function (s, i) {
      return el('li', null, [el('i', { text: String(i + 1) }), el('b', { text: t(s.label) }), el('span', { text: t(s.line) })]);
    }));
    var kpis = el('div', { class: 'tn-kpis' }, T.kpis.map(function (k) { return el('div', null, [el('b', { text: k.value, 'data-count': k.value }), el('span', { text: t(k.label) })]); }));
    var headRow = el('div', { class: 'tn-row tn-h' }, [el('span', { text: '' })].concat(T.steps.map(function (s) { return el('span', { text: t(s.label) }); })));
    var rows = T.rows.map(function (r) {
      return el('div', { class: 'tn-row' }, [el('div', { class: 'tn-p' }, [el('b', { text: t(r.project) }), el('small', { text: t(r.note) })])].concat(T.steps.map(function (s) {
        var on = r.steps.indexOf(s.id) >= 0;
        return el('span', { class: 'tn-dot' + (on ? ' on' : ''), 'data-l': t(s.label), title: on ? t(s.label) : '' });
      })));
    });
    return section('appels-offres', 'dark', [head(t(U.h_tenders), t(U.lead_tenders)), cycle, kpis, el('div', { class: 'tn-matrix' }, [headRow].concat(rows))]);
  }

  /* ---------- Parcours ---------- */
  function renderCareer() {
    var P = D.profile, U = D.site.ui;
    var kids = [head(t(U.h_career)), el('ol', { class: 'timeline' }, P.timeline.map(function (x) {
      return el('li', null, [el('div', { class: 'when', text: t(x.when) }), el('div', { class: 'role', text: t(x.role) }), el('div', { class: 'org', text: t(x.org) }), el('div', { class: 'line', text: t(x.line) })]);
    }))];
    var E = P.education;
    if (E) {
      var top = el('div', { class: 'edu-head' }, [
        el('div', null, [el('h3', { class: 'sub', text: t(U.h_edu) }), el('p', { class: 'lead', text: t(U.lead_edu) })])
      ]);
      if (E.photo) {
        var ph = el('img', { class: 'edu-photo', src: E.photo, alt: 'EMI Rabat', loading: 'lazy' });
        ph.addEventListener('error', function () { ph.remove(); });
        top.appendChild(ph);
      }
      kids.push(top);
      kids.push(el('div', { class: 'edu' }, E.domains.map(function (d) {
        return el('div', { class: 'edu-card' }, [el('div', { class: 'edu-t' }, [icon(d.icon), el('h4', { text: t(d.title) })]),
          el('ul', null, list(d.items).map(function (x) { return el('li', { text: x }); }))]);
      })));
      if (E.projects) kids.push(el('div', { class: 'edu-proj' }, [el('b', { text: t(U.edu_projects) + ' :' }), tags(list(E.projects))]));
    }
    return section('parcours', 'alt', kids);
  }

  /* ---------- Compétences ---------- */
  function renderSkills() {
    var P = D.profile, U = D.site.ui;
    return section('competences', '', [
      head(t(U.h_skills)),
      el('div', { class: 'skills' }, P.skills.map(function (g) { return el('div', { class: 'skill' + (g.wide ? ' wide' : '') }, [el('h3', { text: t(g.title) }), tags(list(g.items))]); })),
      el('h3', { class: 'sub', text: t(U.h_certs) }),
      el('ul', { class: 'certs' }, P.certifications.map(function (c) {
        var imgs = (c.images || []).map(function (k) { return { src: 'assets/img/certs/' + k + '.webp', caption: c.title }; });
        var btn = imgs.length ? el('button', { type: 'button', class: 'cert-view', onclick: function () { openWork({ title: c.title, org: c.meta, summary: '', images: imgs }, 0); } },
          [icon('images'), t(imgs.length > 1 ? U.viewCerts : U.viewCert) + (imgs.length > 1 ? ' (' + imgs.length + ')' : '')]) : null;
        return el('li', { class: 'cert' }, [icon('award'), el('div', null, [el('b', { text: t(c.title) }), el('span', { text: t(c.meta) }), btn])]);
      }))
    ]);
  }

  /* ---------- Vidéos (phase 2, masquée tant que videos.js a "enabled": false) ---------- */
  function renderVideos() {
    var V = D.videos; if (!V || !V.enabled) return null;
    var kids = [head(t(V.title), t(V.intro))];
    if (V.channelUrl) kids.push(el('a', { class: 'btn primary', href: V.channelUrl, target: '_blank', rel: 'noopener', text: lang === 'fr' ? 'Voir la chaîne' : 'Visit the channel' }));
    return section('videos', 'alt', kids);
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    var S = D.site, C = S.contact, U = S.ui;
    function link(ic, label, text, href, ext) {
      return el('a', { href: href, target: ext ? '_blank' : false, rel: ext ? 'noopener' : false }, [icon(ic), el('div', null, [el('small', { text: label }), el('span', { text: text })])]);
    }
    return section('contact', '', [el('div', { class: 'contact-card' }, [
      el('div', null, [el('h2', { text: t(U.h_contact) }), el('p', { class: 'lead', text: t(U.lead_contact) }),
        el('div', { class: 'btns' }, [
          el('a', { class: 'btn primary', href: 'mailto:' + C.email + '?subject=' + encodeURIComponent(t(U.mailSubject)) }, [t(U.writeMe), icon('arrow')]),
          el('a', { class: 'btn ghost hidden', id: 'cv-btn-2', href: '#', download: '' }, [icon('download'), t(U.cv)])
        ])]),
      el('div', { class: 'links' }, [
        link('mail', 'Email', C.email, 'mailto:' + C.email),
        el('div', { class: 'lk' }, [icon('phone'), el('div', null, [el('small', { text: t(U.phone) }),
          el('a', { href: 'tel:' + C.phone.replace(/\s/g, ''), text: C.phone }),
          C.phone2 ? el('a', { href: 'tel:' + C.phone2.replace(/\s/g, ''), text: C.phone2 }) : null])]),
        link('linkedin', 'LinkedIn', 'mohamed-said-kaba', C.linkedin, true),
        link('github', 'GitHub', 'Mohamed-Said-Kaba', C.github, true),
        link('images', 'Portfolio', lang === 'fr' ? 'Version imprimable' : 'Printable version', 'book.html', true)
      ])
    ])]);
  }

  /* ---------- Animations ---------- */
  var io = null;
  function reveal(nodes) {
    if (reduce || !('IntersectionObserver' in window)) return;
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
    Array.prototype.forEach.call(nodes, function (n, i) { n.classList.add('reveal'); n.style.setProperty('--d', (i % 3) * 80 + 'ms'); io.observe(n); });
  }
  function countUp() {
    if (reduce) return;
    document.querySelectorAll('[data-count]').forEach(function (n) {
      var m = n.getAttribute('data-count').match(/^(\d+)(.*)$/); if (!m) return;
      var target = +m[1], suf = m[2], t0 = null;
      function step(ts) { if (t0 === null) t0 = ts; var p = Math.min((ts - t0) / 1200, 1); n.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); }
      n.textContent = '0' + suf; requestAnimationFrame(step);
    });
  }
  var navIO = null;
  function observeNav() {
    var links = document.querySelectorAll('.nav a');
    if (!('IntersectionObserver' in window)) return;
    if (navIO) navIO.disconnect();
    navIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); }); }); }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { navIO.observe(s); });
  }
  function checkCv() {
    var path = D.site.cv[lang] || D.site.cv.fr;
    ['cv-btn', 'cv-btn-2'].forEach(function (id) { var b = document.getElementById(id); if (b) { b.href = path; b.classList.remove('hidden'); } });
  }

  /* ---------- Assemblage ---------- */
  function render() {
    document.documentElement.lang = lang;
    var bp = document.getElementById('brand-prefix'); if (bp) bp.textContent = t(D.site.brandPrefix) || 'Ing.';
    var S = D.site, app = document.getElementById('app');
    app.textContent = '';
    [renderHero, renderProjects, renderStructures, renderTools, renderTenders, renderCareer, renderSkills, renderVideos, renderContact].forEach(function (f) { var n = f(); if (n) app.appendChild(n); });
    var nav = document.getElementById('nav'); nav.textContent = '';
    S.nav.forEach(function (n) { nav.appendChild(el('a', { href: '#' + n.id, text: t(n.label) })); });
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    document.getElementById('footer-text').textContent = '© ' + new Date().getFullYear() + ' ' + S.firstName + ' ' + S.lastName + ' · ' + t(S.ui.footer);
    document.getElementById('footer-top').textContent = t(S.ui.top) + ' ↑';
    reveal(document.querySelectorAll('.kpi, .pc, .sf-holder, .tf, .tf-dev, .tn-cycle li, .tn-kpis div, .tn-row, .timeline li, .edu-card, .card, .skill, .cert, .contact-card'));
    countUp(); observeNav(); checkCv();
    var tl = document.querySelector('.timeline'); if (tl) tl.style.setProperty('--tl-w', tl.scrollWidth + 'px');
  }
  function setLang(l) { lang = l; try { localStorage.setItem('lang', l); } catch (e) {} render(); }

  function init() {
    lang = pickLang();
    lb = document.getElementById('lightbox');
    lb.addEventListener('click', function (e) { if (e.target === lb) closeWork(); });
    document.addEventListener('keydown', function (e) {
      if (!lbWork) return;
      if (e.key === 'Escape') closeWork();
      else if (e.key === 'ArrowRight' && lbWork.images && lbWork.images.length > 1) show(lbIdx + 1);
      else if (e.key === 'ArrowLeft' && lbWork.images && lbWork.images.length > 1) show(lbIdx - 1);
    });
    try {
      FILES.forEach(function (f) { if (!window.SITE || !window.SITE[f]) throw new Error('content/' + f + '.js'); D[f] = window.SITE[f]; });
      render();
      if (location.hash) { var h = document.querySelector(location.hash); if (h) h.scrollIntoView(); }
    } catch (e) {
      document.getElementById('app').innerHTML = '<p class="wrap" style="padding:4rem 0">Impossible de charger le contenu (' + e.message + ').</p>';
    }
    document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
    var burger = document.getElementById('burger'), nav = document.getElementById('nav');
    burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o)); });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });
    var bar = document.getElementById('top');
    function onScroll() { bar.classList.toggle('scrolled', window.scrollY > 10); }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* Grand écran ou zoom arrière : la page s'agrandit proportionnellement pour remplir la largeur,
     au lieu de rester une colonne étroite au milieu (comme une application web). */
  function fitWide() {
    var w = document.documentElement.clientWidth, base = 1700;
    var z = w >= 1000 ? Math.max(0.7, Math.min(w / base, 4)) : 1;
    document.documentElement.style.zoom = z === 1 ? '' : String(z);
    document.documentElement.style.setProperty('--vh', (window.innerHeight / z) + 'px');
  }
  fitWide();
  window.addEventListener('resize', fitWide);
  init();
})();
