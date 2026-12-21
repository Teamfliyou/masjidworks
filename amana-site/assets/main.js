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

  /* Fonctionnalités (tirées du README du dépôt Amana) */
  var I = {
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16.5 14.6c2.6.3 4.4 2 5 5"/>',
    grid: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 4v16M15 4v16"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    form: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
    bank: '<path d="M3 10h18"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 21h18"/><path d="M12 3l9 5H3z"/>',
    swap: '<path d="M7 4L3 8l4 4"/><path d="M3 8h14"/><path d="M17 12l4 4-4 4"/><path d="M21 16H7"/>',
    check: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 14h6M16 10h1"/>',
    chart: '<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    heart: '<path d="M20.8 6.6a5 5 0 0 0-8.8-2.2 5 5 0 0 0-8.8 2.2c-.6 4.6 4.3 8.6 8.8 12.4 4.5-3.8 9.4-7.8 8.8-12.4z"/>',
    build: '<path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M10 21v-5h4v5"/>',
    receipt: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h3"/>',
    euro: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5a4 4 0 1 0 0 7M7 11h6M7 13.5h6"/>',
    gavel: '<path d="M14 13l-7.5 7.5a2.1 2.1 0 0 1-3-3L11 10"/><path d="M16 16l6-6M8 8l6-6M9 7l8 8M21 11l-8-8"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    folder: '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    box: '<path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>'
  };
  var FEATURES = [
    ['adh', 'users', 'Fiches des adhérents', 'Coordonnées, cotisation mensuelle, mode de paiement, consentements, fusion des doublons.'],
    ['adh', 'grid', 'Cotisations mois par mois', 'Grille des 12 mois, listes « en retard » et « sans cotisation », feuille de suivi à afficher sans montants.'],
    ['adh', 'bell', 'Relances', 'Message WhatsApp ou SMS prêt à envoyer, email ou lettre, avec un aperçu avant chaque envoi.'],
    ['adh', 'form', 'Adhésion en ligne', 'Formulaire public, bulletin papier et affiche avec QR code, validation par le bureau.'],
    ['compta', 'bank', 'Banque et caisse', 'Import du relevé, classement automatique, rapprochement avec le solde, comptage des caisses.'],
    ['compta', 'swap', 'Opérations', 'Recettes, dépenses et virements entre comptes, triés et filtrés comme dans Excel.'],
    ['compta', 'check', 'Chèques', 'Reçus, remis avec un bordereau, encaissés retrouvés sur le relevé, rejetés.'],
    ['compta', 'chart', 'Bilan par activité', 'Mosquée, école, social, épicerie ; frais communs répartis ; comparaison avec l’année précédente.'],
    ['dons', 'heart', 'Dons et HelloAsso', 'Par don ou par donateur ; paiements HelloAsso importés et rattachés à leur versement.'],
    ['dons', 'build', 'Projet de construction', 'Promesses de dons par campagne, versements comptés tout seuls, relances des retards.'],
    ['dons', 'receipt', 'Reçus fiscaux', 'Modèle Cerfa n° 11580, registre numéroté, envoi en PDF par email.'],
    ['dons', 'euro', 'Déclaration annuelle', 'Nombre de reçus et montant total à déclarer, récapitulatif à imprimer.'],
    ['bureau', 'gavel', 'Réunions et PV', 'Réunions, procès-verbaux, décisions et instances de l’association.'],
    ['bureau', 'cal', 'Échéances et agenda', 'Rendez-vous comptables de l’année, rappels par email, agenda à ajouter au téléphone.'],
    ['bureau', 'folder', 'Dossier de l’association', 'Les documents officiels rangés au même endroit.'],
    ['bureau', 'box', 'Inventaire et clôture', 'Inventaire du matériel, clôture de l’exercice et archives.']
  ];
  var CAT = { adh: 'Adhérents', compta: 'Comptabilité', dons: 'Dons et reçus', bureau: 'Bureau' };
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

  /* Relevé de banque fictif : les lignes passent de « à classer » à classées */
  var LINES = [
    ['03/11', 'VIR COTISATION A. KARIM', '+30,00', 'Cotisation · novembre', 'done'],
    ['05/11', 'REM CHQ 4 CHEQUES', '+190,00', 'Remise découpée · 4 dons', 'split'],
    ['08/11', 'HELLOASSO VERSEMENT', '+415,00', 'HelloAsso · 9 paiements', 'split'],
    ['12/11', 'PRLV FOURNISSEUR ENERGIE', '-212,40', 'Dépense · énergie', 'done'],
    ['18/11', 'VIR DON CONSTRUCTION', '+200,00', 'Projet de construction', 'done'],
    ['26/11', 'CB TPE EPICERIE', '+86,50', 'Épicerie · ventes', 'done']
  ];
  $('#lines').innerHTML = LINES.map(function (l) {
    return '<div class="line" data-kind="' + l[4] + '"><span class="d">' + l[0] + '</span><span class="l">' + l[1] + '</span>' +
      '<span class="m' + (l[2].charAt(0) === '-' ? ' out' : '') + '">' + l[2] + ' €</span>' +
      '<span class="c" data-label="' + l[3] + '">À classer</span></div>';
  }).join('');
  function classify() {
    var rows = $$('#lines .line'), n = 0;
    rows.forEach(function (r, k) {
      setTimeout(function () {
        var c = $('.c', r); c.textContent = c.getAttribute('data-label');
        r.classList.add(r.getAttribute('data-kind'));
        $('#stmt-count').textContent = (++n) + ' / ' + rows.length + ' classées';
      }, reduce ? 0 : 500 + k * 420);
    });
  }

  /* Bandeau */
  var words = ['Adhérents', 'Cotisations', 'Relances', 'Relevé de banque', 'Chèques', 'Dons', 'Promesses', 'Reçus fiscaux', 'Bilan', 'Réunions', 'Échéances'];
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

  /* Apparitions + compteurs */
  function count(el) {
    var t = +el.getAttribute('data-count'); if (reduce) return;
    var s = performance.now();
    (function f(n) { var k = Math.min(1, (n - s) / 1200); el.textContent = Math.round(t * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(s);
  }
  $$('.mock [data-count]').forEach(count);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        if (e.target.id === 'stmt') classify();
        $$('[data-count]', e.target).forEach(count);
        io.unobserve(e.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); });
  } else { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); classify(); }
})();
