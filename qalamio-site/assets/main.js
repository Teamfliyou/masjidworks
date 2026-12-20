(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Liens vers MasjidWorks */
  var MW = (window.MASJIDWORKS_URL || '').replace(/\/$/, '');
  $$('[data-mw]').forEach(function (a) {
    if (MW) { a.href = MW + '/' + (a.getAttribute('data-mw') || ''); }
    else { a.href = '#rejoindre'; }
  });
  $('#year').textContent = new Date().getFullYear();

  /* Fonctionnalités (tirées du README du dépôt Qalamio) */
  var I = {
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16.5 14.6c2.6.3 4.4 2 5 5"/>',
    check: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 12l3 3 5-6"/>',
    grade: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 15l4-5 3 3 5-6"/>',
    book: '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
    report: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    form: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
    euro: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5a4 4 0 1 0 0 7M7 11h6M7 13.5h6"/>',
    teacher: '<circle cx="12" cy="7" r="3.5"/><path d="M5 21c.8-4 3.6-6.5 7-6.5s6.2 2.5 7 6.5"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    chart: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 16v-5M12 16V8M16 16v-3"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>'
  };
  var FEATURES = [
    ['scol', 'users', 'Répertoire des élèves', 'Inscription, fiche complète, historique des classes suivies et responsables.'],
    ['scol', 'check', 'Appel et présences', 'Pointage rapide sur téléphone, historique par classe, retards et absences.'],
    ['scol', 'form', 'Pré-inscriptions en ligne', 'Formulaire public pour les familles, liste d’attente et validation en un clic.'],
    ['scol', 'cal', 'Emplois du temps', 'Cours par classe ou par professeur, imprimables, sans chevauchement possible.'],
    ['peda', 'grade', 'Notes et évaluations', 'Matières à coefficient, trimestres, barèmes libres, saisie en grille.'],
    ['peda', 'book', 'Compétences Coran', '11 niveaux, sourate par sourate puis rob’ par rob’, avec le prochain hizb conseillé.'],
    ['peda', 'report', 'Bulletins', 'Moyennes sur 20, rang, mention, Coran, absences et appréciation, un par page.'],
    ['peda', 'pen', 'Cahier de textes', 'Contenu des séances et travail à faire, copiable en message pour les familles.'],
    ['peda', 'award', 'Diplômes', 'Attestations et diplômes générés pour les élèves.'],
    ['admin', 'euro', 'Suivi financier', 'Acomptes, soldes, reçus, paiement groupé et réduction famille automatique.'],
    ['admin', 'teacher', 'Professeurs', 'Affectation à plusieurs classes et matières, accès dédié.'],
    ['admin', 'upload', 'Import CSV et sauvegardes', 'Import en masse des élèves, export complet des données.'],
    ['admin', 'chart', 'Tableau de bord', 'Élèves, classes, revenus et tâches du jour en temps réel.'],
    ['admin', 'bell', 'Messages et rappels', 'Annonces, rappels de paiement et alertes d’appel manquant.']
  ];
  var CAT = { scol: 'Scolarité', peda: 'Pédagogie', admin: 'Administration' };
  $('#features').innerHTML = FEATURES.map(function (f) {
    return '<article class="feat reveal" data-cat="' + f[0] + '"><span class="tag">' + CAT[f[0]] + '</span>' +
      '<span class="feat-ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + I[f[1]] + '</svg></span>' +
      '<h3>' + f[2] + '</h3><p>' + f[3] + '</p></article>';
  }).join('');
  $('#tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    $$('#tabs button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
    var c = b.getAttribute('data-cat');
    $$('.feat').forEach(function (el) {
      var show = c === 'all' || el.getAttribute('data-cat') === c;
      el.classList.toggle('hide', !show);
      if (show && !reduce) { el.classList.add('in'); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
    });
  });

  /* Les 11 niveaux de Coran */
  var LEVELS = [
    ['Juz Amma', 'Al-Fatiha, 99 à 114', 4],
    ['Juz Amma', 'Sourates 87 à 98', 7],
    ['Juz Amma', 'Sourates 78 à 86', 10],
    ['Dar Al Coran 1', 'Juz Tabarak, 67 à 77', 13],
    ['Dar Al Coran 2', '8 hizbs sur 60', 8 / 60 * 100],
    ['Dar Al Coran 3', '14 hizbs', 14 / 60 * 100],
    ['Dar Al Coran 4', '20 hizbs', 20 / 60 * 100],
    ['Dar Al Coran 5', '28 hizbs', 28 / 60 * 100],
    ['Dar Al Coran 6', '38 hizbs', 38 / 60 * 100],
    ['Dar Al Coran 7', '48 hizbs', 48 / 60 * 100],
    ['Dar Al Coran 8', '60 hizbs · Coran complet', 100]
  ];
  $('#levels').innerHTML = LEVELS.map(function (l, i) {
    return '<div class="lvl' + (i < 3 ? ' juz' : '') + (i === 10 ? ' end' : '') + '" title="' + l[0] + ' — ' + l[1] + '">' +
      '<b>' + (i + 1) + '</b><small>' + l[0] + '<br>' + l[1] + '</small>' +
      (i === 10 ? '' : '<span class="bar"><i data-w="' + l[2].toFixed(0) + '"></i></span>') + '</div>';
  }).join('') + '<div class="lvl" style="background:transparent;border-style:dashed"><small>Échelle par sourate ou rob’ : non acquis → maîtrisé</small></div>';

  /* Bandeau */
  var words = ['Inscriptions', 'Appel', 'Notes', 'Coran', 'Bulletins', 'Emploi du temps', 'Cahier de textes', 'Paiements', 'Espace parents', 'Pré-inscriptions'];
  var row = words.map(function (w) { return '<span>' + w + '</span>'; }).join('');
  $('#band').innerHTML = '<div>' + row + '</div><div>' + row + '</div>';

  /* Menu mobile */
  var mb = $('#menu-btn'), menu = $('#menu');
  function setMenu(o) { menu.hidden = !o; mb.setAttribute('aria-expanded', String(o)); mb.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu'); }
  mb.addEventListener('click', function () { setMenu(menu.hidden); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* Défilement */
  var header = $('#header'), bar = $('#bar'), links = $$('.nav a'), secs = $$('main section[id]');
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('scrolled', y > 8);
    bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    var cur = ''; secs.forEach(function (s) { if (s.offsetTop - 120 <= y) cur = s.id; });
    links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Apparitions + jauges + compteurs */
  function fillBars() { $$('.lvl .bar i').forEach(function (i, k) { setTimeout(function () { i.style.width = i.getAttribute('data-w') + '%'; }, reduce ? 0 : k * 70); }); }
  function count(el) {
    var t = +el.getAttribute('data-count'); if (reduce) return;
    var s = performance.now();
    (function f(n) { var k = Math.min(1, (n - s) / 1200); el.textContent = Math.round(t * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(s);
  }
  $$('[data-count]').forEach(count);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        if (e.target.id === 'levels') fillBars();
        io.unobserve(e.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); });
  } else { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); fillBars(); }
})();
