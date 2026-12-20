/* MasjidWorks — comportement du site.
   Tout le contenu modifiable est dans config.js : normalement, pas besoin de toucher ce fichier. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var C = window.MASJIDWORKS || { projets: [], mosqueesTest: [] };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- icônes ---------- */
  var ICONS = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    book: '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
    building: '<path d="M3 21h18"/><path d="M5 21V10l7-5 7 5v11"/><path d="M9 21v-6h6v6"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16.5 14.6c2.6.3 4.4 2 5 5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 8a5 5 0 0 1 0 8"/>',
    box: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>'
  };
  function icon(name, extra) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + (ICONS[name] || ICONS.box) + '</svg>';
  }
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';
  var ARROW_OUT = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" fill="#E2C68C"/></svg>';

  var STATUTS = {
    disponible: { label: 'Disponible', court: 'Disponible', ordre: 0 },
    test: { label: 'En phase de test', court: 'En test', ordre: 1 },
    preparation: { label: 'En préparation', court: 'En préparation', ordre: 2 },
    idee: { label: 'À l’étude', court: 'À l’étude', ordre: 3 }
  };
  function statusPill(p) {
    var s = STATUTS[p.statut] || STATUTS.idee;
    return '<span class="status st-' + esc(p.statut) + '"><i class="' + (p.statut === 'disponible' ? '' : 'shimmer') + '"></i>' + s.label + '</span>';
  }
  var projets = (C.projets || []).slice();
  function byId(id) { for (var i = 0; i < projets.length; i++) if (projets[i].id === id) return projets[i]; }
  function isExternal(url) { return /^https?:\/\//i.test(url || ''); }
  function linkAttrs(url) { return 'href="' + esc(url) + '"' + (isExternal(url) ? ' target="_blank" rel="noopener"' : ''); }

  /* ---------- chiffres de l'accueil ---------- */
  var taken = (C.mosqueesTest || []).length;
  var total = Math.max(C.placesTest || 5, taken);
  var free = total - taken;
  var count = function (st) { return projets.filter(function (p) { return p.statut === st; }).length; };
  var nbProjets = projets.length;
  var nbDispo = count('disponible');
  var nbTest = count('test');
  var nbAvenir = count('preparation') + count('idee');

  $('#hero-places').textContent = free > 0
    ? 'Phase de test ouverte · ' + free + (free > 1 ? ' places' : ' place')
    : 'Phase de test : complète';
  $('#stats').innerHTML = [
    [nbProjets, 'projets'], [nbDispo, nbDispo > 1 ? 'disponibles' : 'disponible'],
    [nbTest, 'en test'], [nbAvenir, 'à venir']
  ].map(function (s) { return '<div><dt>' + s[1] + '</dt><dd data-count="' + s[0] + '">' + s[0] + '</dd></div>'; }).join('');

  /* ---------- orbite ---------- */
  var orbitList = projets.filter(function (p) { return p.statut === 'disponible' || p.statut === 'test'; });
  if (orbitList.length < 3) orbitList = projets.slice(0, 4);
  var track = $('#orbit-track');
  track.innerHTML = orbitList.map(function (p) {
    return '<div class="orbit-item"><div class="bubble"><i style="background:' + esc(p.couleur) + '">' + icon(p.icone) + '</i><span><b>' + esc(p.nom) + '</b><small>' + esc(p.categorie) + '</small></span></div></div>';
  }).join('');
  var orbitItems = $$('.orbit-item', track);
  var orbitEl = $('.orbit');
  function placeOrbit(t) {
    var r = orbitEl.clientWidth / 2;
    var k = r < 200 ? 0.66 : 0.86; // sur téléphone, orbite plus serrée pour ne pas sortir de l'écran
    orbitItems.forEach(function (el, i) {
      var a = t + (i / orbitItems.length) * Math.PI * 2;
      el.style.transform = 'translate(' + (Math.cos(a) * r * k).toFixed(1) + 'px,' + (Math.sin(a) * r * k * 0.92).toFixed(1) + 'px)';
    });
  }
  var angle = -Math.PI / 2;
  placeOrbit(angle);
  if (!reduce) {
    var last = performance.now();
    (function loop(now) {
      angle += (now - last) * 0.00012; last = now;
      placeOrbit(angle);
      requestAnimationFrame(loop);
    })(last);
  }
  window.addEventListener('resize', function () { placeOrbit(angle); });

  /* ---------- bandeau ---------- */
  var bandItems = projets.filter(function (p) { return p.statut !== 'idee'; })
    .map(function (p) { return p.nom + ' — ' + p.categorie.toLowerCase(); })
    .concat(['Saint-Omer — mosquée pilote', free + ' places ouvertes pour les tests', '100 % open source', 'D’autres projets en cours']);
  var bandRow = bandItems.map(function (t) { return '<span>' + esc(t) + STAR + '</span>'; }).join('');
  $('#marquee').innerHTML = '<div>' + bandRow + '</div><div aria-hidden="true">' + bandRow + '</div>';

  /* ---------- catalogue ---------- */
  function projectCard(p) {
    var actions = '';
    if (p.url) {
      actions += '<a class="btn btn-primary" ' + linkAttrs(p.url) + ' style="background:' + esc(p.couleur) + '">Ouvrir ' + esc(p.nom) + ' ' + ARROW_OUT + '</a>';
    } else {
      actions += '<button class="btn btn-ghost" type="button" data-project="' + esc(p.id) + '">' +
        (p.statut === 'test' ? 'Découvrir ' + esc(p.nom) : 'En savoir plus') + ' →</button>';
    }
    if (p.source) actions += '<a class="btn btn-soft" ' + linkAttrs(p.source) + ' aria-label="Code source de ' + esc(p.nom) + '">' + icon('box', ' width="18" height="18"') + 'Code</a>';
    var dim = (p.statut === 'preparation' || p.statut === 'idee') ? ' dim' : '';
    return '<article class="card project reveal' + dim + '" data-statut="' + esc(p.statut) + '" data-search="' +
      esc((p.nom + ' ' + p.categorie + ' ' + p.description + ' ' + (p.points || []).join(' ')).toLowerCase()) + '" style="--c:' + esc(p.couleur) + '">' +
      '<div class="project-top"><span class="project-ico" style="background:' + esc(p.couleur) + '">' + icon(p.icone) + '</span>' + statusPill(p) + '</div>' +
      '<div><h3>' + esc(p.nom) + '</h3><p class="cat">' + esc(p.categorie) + '</p></div>' +
      '<p class="desc">' + esc(p.description) + '</p>' +
      '<ul class="points">' + (p.points || []).map(function (x) { return '<li style="color:inherit"><span style="color:' + esc(p.couleur) + '">' + CHECK + '</span>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="project-actions">' + actions + '</div>' +
      '<span class="project-watermark">' + icon(p.icone) + '</span>' +
      '</article>';
  }
  var sorted = projets.slice().sort(function (a, b) { return (STATUTS[a.statut] || {}).ordre - (STATUTS[b.statut] || {}).ordre; });
  $('#projects').innerHTML = sorted.map(projectCard).join('');

  var FILTERS = [['tous', 'Tous', nbProjets], ['disponible', 'Disponibles', nbDispo], ['test', 'En test', nbTest], ['avenir', 'À venir', nbAvenir]];
  $('#filters').innerHTML = FILTERS.map(function (f, i) {
    return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-filter="' + f[0] + '">' + f[1] + ' <span>' + f[2] + '</span></button>';
  }).join('');
  var currentFilter = 'tous';
  var searchInput = $('#search');
  function applyFilter() {
    var q = searchInput.value.trim().toLowerCase();
    var shown = 0;
    $$('.project').forEach(function (el) {
      var st = el.getAttribute('data-statut');
      var okF = currentFilter === 'tous' || st === currentFilter || (currentFilter === 'avenir' && (st === 'preparation' || st === 'idee'));
      var okQ = !q || el.getAttribute('data-search').indexOf(q) !== -1;
      var show = okF && okQ;
      var wasHidden = el.classList.contains('is-hidden');
      el.classList.toggle('is-hidden', !show);
      if (show) {
        shown++;
        el.classList.add('in');
        if (wasHidden && !reduce) { el.classList.remove('appear'); void el.offsetWidth; el.classList.add('appear'); }
      }
    });
    $('#empty').hidden = shown > 0;
  }
  $('#filters').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    currentFilter = b.getAttribute('data-filter');
    $$('#filters button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
    applyFilter();
  });
  searchInput.addEventListener('input', applyFilter);

  /* effet lumineux qui suit la souris sur les cartes */
  document.addEventListener('pointermove', function (e) {
    var card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  /* ---------- feuille de route ---------- */
  var COLS = [
    { st: ['disponible'], titre: 'Disponible', txt: 'Utilisable dès aujourd’hui.' },
    { st: ['test'], titre: 'En test', txt: 'Testé en conditions réelles à Saint-Omer.' },
    { st: ['preparation', 'idee'], titre: 'En préparation', txt: 'Projets en cours de conception ou à l’étude.' },
    { st: [], titre: 'Vos idées', txt: 'Le prochain outil viendra peut-être de vous.' }
  ];
  $('#roadmap').innerHTML = COLS.map(function (c, i) {
    var items = projets.filter(function (p) { return c.st.indexOf(p.statut) !== -1; });
    var list = items.map(function (p) {
      return '<button type="button" class="rm-item" data-project="' + esc(p.id) + '"><i style="background:' + esc(p.couleur) + '">' + icon(p.icone) + '</i>' + esc(p.nom) + '</button>';
    }).join('');
    if (i === COLS.length - 1) list += '<button type="button" class="rm-item rm-add" data-contact="projet"><i style="background:var(--green)">' + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></i>Proposer un projet</button>';
    return '<li class="rm-col reveal' + (i < 2 ? ' on' : '') + '"><span class="rm-dot">' + (i + 1) + '</span><h3>' + c.titre + '</h3><p>' + c.txt + '</p><div class="rm-list">' + list + '</div></li>';
  }).join('');

  /* ---------- mosquée pilote ---------- */
  var pilote = (C.mosqueesTest || [])[0];
  if (pilote) {
    $('#pilote-logo').innerHTML = pilote.logo
      ? '<img src="' + esc(pilote.logo) + '" alt="Logo de la ' + esc(pilote.nom) + '">'
      : '<span class="mono">' + esc(pilote.initiales) + '</span><span class="mono-sub">' + esc(pilote.nom.replace(/^Mosquée de /, '')) + '</span>';
  }

  /* ---------- mosquées test ---------- */
  $('#test-title').textContent = free > 0
    ? 'Nous recherchons ' + free + ' mosquée' + (free > 1 ? 's' : '') + ' pour tester Qalamio et Amana'
    : 'Toutes les places de test sont prises — merci !';
  $('#meter-label').textContent = taken + ' sur ' + total;
  var slotsHtml = '';
  for (var i = 0; i < total; i++) {
    var m = (C.mosqueesTest || [])[i];
    if (m) {
      slotsHtml += '<div class="slot slot-taken"><div class="slot-head"><span class="slot-av">' +
        (m.logo ? '<img src="' + esc(m.logo) + '" alt="">' : esc(m.initiales)) + '</span><span class="slot-tag">' + esc(m.role || 'Mosquée test') + '</span></div>' +
        '<strong>' + esc(m.nom) + '</strong><small>Mosquée test n°' + (i + 1) + (m.ville ? ' · ' + esc(m.ville) : '') + '</small></div>';
    } else {
      slotsHtml += '<button type="button" class="slot slot-free" data-contact="test"><div class="slot-head"><span class="slot-av pulsegold"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span><span class="slot-tag">Place libre</span></div>' +
        '<strong>Mosquée test n°' + (i + 1) + '</strong><small>Votre mosquée ?</small></button>';
    }
  }
  $('#slots').innerHTML = '<div>' + slotsHtml + '</div><div aria-hidden="true" inert>' + slotsHtml + '</div>';

  /* ---------- pied de page ---------- */
  $('#footer-projects').innerHTML = projets.filter(function (p) { return p.statut === 'disponible' || p.statut === 'test'; }).map(function (p) {
    return p.url ? '<a ' + linkAttrs(p.url) + '>' + esc(p.nom) + '</a>' : '<button type="button" data-project="' + esc(p.id) + '">' + esc(p.nom) + '</button>';
  }).join('') + '<a href="#feuille-de-route">Projets à venir</a>';
  $('#year').textContent = new Date().getFullYear();

  if (C.codeSource) {
    var cc = $('#contrib-code');
    cc.href = C.codeSource; cc.target = '_blank'; cc.rel = 'noopener'; cc.removeAttribute('data-contact');
    $('#contrib-code-label').textContent = 'Voir le code →';
  }

  /* ---------- menu mobile ---------- */
  var menuBtn = $('#menu-btn'), menu = $('#menu-mobile');
  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- fenêtres ---------- */
  var lastFocus = null;
  function closeModals() {
    var wasOpen = $$('.modal').some(function (m) { return !m.hidden; });
    $$('.modal').forEach(function (m) { m.hidden = true; });
    document.body.classList.remove('modal-open');
    if (wasOpen && lastFocus) lastFocus.focus();
  }
  function openModal(id) {
    $$('.modal').forEach(function (m) { m.hidden = true; });
    setMenu(false);
    if (!document.body.classList.contains('modal-open')) lastFocus = document.activeElement;
    var m = $('#' + id);
    m.hidden = false;
    document.body.classList.add('modal-open');
    var first = $('input:not([type=radio]), .modal-actions .btn, .modal-x', m);
    if (first) setTimeout(function () { first.focus(); }, 30);
  }

  function openProject(id) {
    var p = byId(id); if (!p) return;
    var s = STATUTS[p.statut] || STATUTS.idee;
    var note = p.url ? '' : '<div class="note"><i class="shimmer"></i><span>' +
      (p.statut === 'test'
        ? esc(p.nom) + ' est en phase de test à Saint-Omer. Le lien public arrive bientôt : en attendant, votre mosquée peut rejoindre les tests.'
        : esc(p.nom) + ' est ' + s.label.toLowerCase() + '. Vous avez un besoin précis ou voulez participer ? Écrivez-nous.') +
      '</span></div>';
    var primary = p.url
      ? '<a class="btn btn-primary btn-lg" ' + linkAttrs(p.url) + '>Ouvrir ' + esc(p.nom) + ' ' + ARROW_OUT + '</a>'
      : (p.statut === 'test'
        ? '<button class="btn btn-primary btn-lg" type="button" data-contact="test">Devenir mosquée test</button>'
        : '<button class="btn btn-primary btn-lg" type="button" data-contact="besoin" data-about="' + esc(p.nom) + '">Je suis intéressé</button>');
    $('#mp-body').innerHTML =
      '<div class="project-top" style="padding-right:56px"><span class="project-ico" style="background:' + esc(p.couleur) + ';--c:' + esc(p.couleur) + '">' + icon(p.icone) + '</span>' + statusPill(p) + '</div>' +
      '<div><h2 id="mp-title" class="modal-title" style="margin:0;padding:0">' + esc(p.nom) + '</h2><p style="font-weight:600;color:' + esc(p.couleur) + '">' + esc(p.categorie) + '</p></div>' +
      '<p class="muted">' + esc(p.description) + '</p>' +
      '<ul class="points">' + (p.points || []).map(function (x) { return '<li><span style="color:' + esc(p.couleur) + '">' + CHECK + '</span>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      note +
      '<div class="modal-actions">' + primary +
      (p.source ? '<a class="btn btn-soft btn-lg" ' + linkAttrs(p.source) + '>Code source</a>' : '') +
      '<button class="btn btn-ghost btn-lg" type="button" data-close>Fermer</button></div>';
    openModal('modal-project');
  }

  /* délégation : un seul écouteur pour tous les boutons générés */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-project],[data-contact],[data-close]');
    if (!t) return;
    if (t.hasAttribute('data-close')) { closeModals(); return; }
    if (t.hasAttribute('data-project')) { openProject(t.getAttribute('data-project')); return; }
    if (t.hasAttribute('data-contact')) {
      e.preventDefault();
      openContact(t.getAttribute('data-contact'), t.getAttribute('data-about'));
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModals(); setMenu(false); }
    // garder le focus clavier dans la fenêtre ouverte
    if (e.key === 'Tab') {
      var m = $$('.modal').filter(function (x) { return !x.hidden; })[0];
      if (!m) return;
      var f = $$('a[href],button:not([disabled]),input:not([type=hidden]),textarea,select', m).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- formulaire de contact ---------- */
  var TYPES = {
    test: { titre: 'Proposer ma mosquée', eyebrow: 'Devenir mosquée test', sujet: 'Mosquée test', placeholder: 'Vos besoins : école, comptabilité, secrétariat…' },
    projet: { titre: 'Proposer un projet', eyebrow: 'Enrichir le catalogue', sujet: 'Nouveau projet', placeholder: 'Ce que fait l’outil, sa licence, qui le maintient…' },
    besoin: { titre: 'Exprimer un besoin', eyebrow: 'Idée de projet', sujet: 'Besoin', placeholder: 'Décrivez ce qui vous manque au quotidien…' },
    dev: { titre: 'Contribuer aux projets', eyebrow: 'Rejoindre l’équipe', sujet: 'Contribution', placeholder: 'Ce que vous aimeriez faire, votre disponibilité…' },
    autre: { titre: 'Nous écrire', eyebrow: 'Contact', sujet: 'Message', placeholder: 'Votre message…' }
  };
  var form = $('#contact-form'), errorBox = $('#form-error');
  var currentType = 'test';
  function setType(type) {
    currentType = TYPES[type] ? type : 'autre';
    var T = TYPES[currentType];
    $('#mc-title').textContent = T.titre;
    $('#mc-eyebrow').textContent = T.eyebrow;
    $('#f-message').placeholder = T.placeholder;
    $$('#seg input').forEach(function (r) { r.checked = r.value === currentType; });
    $$('[data-for]', form).forEach(function (el) {
      el.hidden = el.getAttribute('data-for').split(' ').indexOf(currentType) === -1;
    });
    errorBox.hidden = true;
  }
  function showStep(step) {
    $('#step-edit').hidden = step !== 'edit';
    $('#step-ready').hidden = step !== 'ready';
  }
  function openContact(type, about) {
    setType(type);
    showStep('edit');
    if (about && !form.message.value) form.message.value = 'Je suis intéressé par « ' + about + ' ». ';
    openModal('modal-contact');
  }
  $('#seg').addEventListener('change', function (e) { setType(e.target.value); });
  form.addEventListener('input', function () { errorBox.hidden = true; });
  function showError(msg, field) {
    errorBox.textContent = msg; errorBox.hidden = false;
    if (field) form[field].focus();
  }

  var lastMessage = '';
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (n) { return (form[n].value || '').trim(); };
    var d = { mosque: v('mosque'), city: v('city'), project: v('project'), link: v('link'), skills: v('skills'), name: v('name'), email: v('email'), message: v('message') };
    if ((currentType === 'test' || currentType === 'besoin') && !d.mosque) return showError('Indiquez le nom de la mosquée.', 'mosque');
    if (currentType === 'projet' && !d.project) return showError('Indiquez le nom du projet.', 'project');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return showError('Indiquez une adresse email valide.', 'email');
    if ((currentType === 'autre' || currentType === 'dev') && !d.message && !d.skills) return showError('Écrivez quelques mots dans le message.', 'message');

    var T = TYPES[currentType];
    var lines = ['Bonjour,', ''];
    var subjectTail = '';
    if (currentType === 'test') {
      var pr = [form.qalamio.checked && 'Qalamio', form.amana.checked && 'Amana'].filter(Boolean).join(' et ') || 'à préciser';
      lines.push('Nous souhaitons devenir mosquée test.', '', 'Mosquée : ' + d.mosque, 'Ville : ' + (d.city || '-'), 'Projets : ' + pr);
      subjectTail = d.mosque;
    } else if (currentType === 'besoin') {
      lines.push('Voici un besoin de notre mosquée.', '', 'Mosquée : ' + d.mosque, 'Ville : ' + (d.city || '-'));
      subjectTail = d.mosque;
    } else if (currentType === 'projet') {
      lines.push('Je propose d’ajouter un projet au catalogue MasjidWorks.', '', 'Projet : ' + d.project, 'Lien : ' + (d.link || '-'));
      subjectTail = d.project;
    } else if (currentType === 'dev') {
      lines.push('J’aimerais contribuer aux projets MasjidWorks.', '', 'Compétences : ' + (d.skills || '-'));
      subjectTail = d.name || d.email;
    }
    lines.push('Contact : ' + (d.name || '-') + ' (' + d.email + ')');
    if (d.message) lines.push('', d.message);
    lines.push('', 'Merci.');
    lastMessage = lines.join('\n');
    var subject = 'MasjidWorks · ' + T.sujet + (subjectTail ? ' : ' + subjectTail : '');

    $('#preview').textContent = lastMessage;
    $('#ready-sub').textContent = subject;
    var mail = $('#mailto-link');
    if (C.contactEmail) {
      mail.hidden = false;
      mail.href = 'mailto:' + C.contactEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lastMessage);
      $('#ready-hint').textContent = 'Cliquez sur « Envoyer par email » : votre messagerie s’ouvre avec le message déjà rempli, il ne reste qu’à l’envoyer.';
    } else {
      mail.hidden = true;
      $('#ready-hint').textContent = 'L’adresse de contact n’est pas encore configurée : copiez le message pour l’envoyer.';
    }
    lastMessage = subject + '\n\n' + lastMessage;
    showStep('ready');
  });
  $('#edit-form').addEventListener('click', function () { showStep('edit'); });
  $('#copy-btn').addEventListener('click', function () {
    var done = function () { toast('Message copié ✓'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(lastMessage).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = lastMessage; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { toast('Sélectionnez le texte pour le copier'); }
      document.body.removeChild(ta);
    }
  });
  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ---------- défilement : en-tête, barre de progression, menu actif ---------- */
  var header = $('#header'), bar = $('#progress-bar');
  var sections = $$('main section[id]');
  var navLinks = $$('.nav a');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 8);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    var cur = '';
    sections.forEach(function (s) { if (s.offsetTop - 120 <= y) cur = s.id; });
    navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- apparitions au défilement + compteurs + jauge ---------- */
  function countUp(el) {
    var target = +el.getAttribute('data-count');
    if (reduce || !target) return;
    var start = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - start) / 1100);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(start);
  }
  var meterDone = false;
  function fillMeter() { if (meterDone) return; meterDone = true; $('#meter-fill').style.width = (taken / total * 100) + '%'; }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        if (en.target.classList.contains('meter')) fillMeter();
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (el, i) {
      el.style.transitionDelay = ((i % 3) * 70) + 'ms';
      io.observe(el);
    });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
    fillMeter();
  }
  $$('[data-count]').forEach(countUp);
})();
