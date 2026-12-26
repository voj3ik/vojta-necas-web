/* =========================================================
   Dotazník s orientační cenou webu (stránka weby.html)
   CENY SE MĚNÍ TADY. "cena" je příplatek v Kč k základu.
   ========================================================= */
var ZAKLAD = 4000;   // nejnižší cena webu
var REZERVA = 1.2;   // horní hranice odhadu, 1.2 = o 20 % víc

var OTAZKY = [
  {
    otazka: 'Jak velký web potřebujete?',
    moznosti: [
      { text: 'Jedna stránka', popis: 'Všechno důležité na jednom místě', cena: 0 },
      { text: '2 až 4 stránky', popis: 'Třeba úvod, služby a kontakt', cena: 2000 },
      { text: '5 a více stránek', popis: 'Větší web s více sekcemi', cena: 4000 }
    ]
  },
  {
    otazka: 'Co má na webu být navíc?',
    vic: true, // dá se vybrat víc možností
    moznosti: [
      { text: 'Poptávkový formulář', popis: 'Zákazník vám napíše přímo z webu', cena: 500 },
      { text: 'Rezervace', popis: 'Napojení na rezervační systém', cena: 1000 },
      { text: 'Fotogalerie', popis: 'Ukázky práce nebo provozovny', cena: 500 },
      { text: 'Něco jiného', popis: 'Probereme spolu, v odhadu to není', cena: 0 }
    ]
  },
  {
    otazka: 'Máte připravené texty?',
    moznosti: [
      { text: 'Ano, mám je hotové', cena: 0 },
      { text: 'Mám aspoň body', popis: 'Texty z nich poskládám', cena: 0 },
      { text: 'Zatím nic nemám', popis: 'Texty vymyslíme spolu', cena: 1000 }
    ]
  },
  {
    otazka: 'Chcete, abych se o web dál staral?',
    sprava: true, // neplatí se v ceně webu, ukáže se zvlášť
    moznosti: [
      { text: 'Ano, na rok', popis: '3 600 Kč, vychází na 300 Kč měsíčně', zvlast: 'Správa na 12 měsíců: 3 600 Kč' },
      { text: 'Ano, na půl roku', popis: '2 100 Kč, vychází na 350 Kč měsíčně', zvlast: 'Správa na 6 měsíců: 2 100 Kč' },
      { text: 'Ještě nevím', popis: 'Vysvětlím vám to na hovoru', zvlast: 'Správa: probereme na hovoru' }
    ]
  }
];

(function () {
  var box = document.getElementById('kalkulacka-obsah');
  if (!box) return;
  var krok = 0;
  var vyber = OTAZKY.map(function () { return []; });
  // e-mail se bere z menu na stránce, takže se mění jen na jednom místě
  var mail = document.querySelector('.menu-contact a[href^="mailto:"]').getAttribute('href');

  function kc(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0Kč'; }
  function mezery(t) { return t.replace(/(\d) (\d{3}) Kč/g, '$1\u00a0$2\u00a0Kč').replace(/(\d) Kč/g, '$1\u00a0Kč'); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = mezery(text);
    return e;
  }
  function tlacitko(text, cls, fn) {
    var b = el('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  function prouzky(hotovo) {
    var p = el('div', 'quiz-bars');
    p.setAttribute('aria-hidden', 'true');
    OTAZKY.forEach(function (_, i) { p.appendChild(el('i', i < hotovo ? 'done' : '')); });
    return p;
  }

  function otazka(fokus) {
    var o = OTAZKY[krok];
    box.textContent = '';
    box.appendChild(prouzky(krok + 1));
    var f = el('fieldset');
    var l = el('legend', '', o.otazka);
    l.tabIndex = -1;
    f.appendChild(l);
    f.appendChild(el('p', 'quiz-info', 'Otázka ' + (krok + 1) + ' z ' + OTAZKY.length + (o.vic ? '. Vyberte, co chcete, nebo pokračujte dál.' : '')));
    var mriz = el('div', 'quiz-options');
    o.moznosti.forEach(function (m, i) {
      var lab = el('label', 'quiz-option');
      var inp = document.createElement('input');
      inp.type = o.vic ? 'checkbox' : 'radio';
      inp.name = 'otazka-' + krok;
      inp.checked = vyber[krok].indexOf(i) > -1;
      inp.addEventListener('change', function () {
        if (!o.vic) vyber[krok] = [i];
        else if (inp.checked) vyber[krok].push(i);
        else vyber[krok] = vyber[krok].filter(function (x) { return x !== i; });
        chyba.textContent = '';
      });
      var t = el('span');
      t.appendChild(el('b', '', m.text));
      if (m.popis) t.appendChild(el('small', '', m.popis));
      lab.appendChild(inp);
      lab.appendChild(t);
      mriz.appendChild(lab);
    });
    f.appendChild(mriz);
    box.appendChild(f);

    var chyba = el('p', 'quiz-error');
    chyba.setAttribute('role', 'alert');
    box.appendChild(chyba);

    var akce = el('div', 'actions');
    akce.appendChild(tlacitko(krok === OTAZKY.length - 1 ? 'Ukázat odhad' : 'Pokračovat', 'btn', function () {
      if (!o.vic && !vyber[krok].length) { chyba.textContent = 'Vyberte prosím jednu z možností.'; return; }
      krok++;
      if (krok < OTAZKY.length) otazka(true); else vysledek();
    }));
    if (krok) akce.appendChild(tlacitko('Zpět', 'btn ghost', function () { krok--; otazka(true); }));
    box.appendChild(akce);
    if (fokus) ukaz(l);
  }

  function vysledek() {
    var od = ZAKLAD, sprava = '', prehled = [];
    OTAZKY.forEach(function (o, i) {
      var v = o.moznosti.filter(function (_, j) { return vyber[i].indexOf(j) > -1; });
      if (o.sprava) sprava = v[0].zvlast;
      v.forEach(function (m) { od += m.cena || 0; });
      prehled.push([o.otazka, v.map(function (m) { return m.text; }).join(', ') || 'Nic navíc']);
    });
    var az = Math.ceil(od * REZERVA / 500) * 500;
    var cena = kc(od).replace('\u00a0Kč', '') + ' až ' + kc(az);

    box.textContent = '';
    box.appendChild(prouzky(OTAZKY.length));
    var h = el('h3', 'quiz-title', 'Váš web by vyšel zhruba na');
    h.tabIndex = -1;
    box.appendChild(h);
    box.appendChild(el('p', 'price', cena));
    box.appendChild(el('p', 'quiz-care', sprava));
    box.appendChild(el('p', 'quiz-info', 'Je to jen orientační odhad a výsledná cena se může lišit. Přesnou částku se dozvíte předem, po krátkém nezávazném hovoru.'));
    var dl = el('dl', 'quiz-summary');
    prehled.forEach(function (r) {
      var d = el('div');
      d.appendChild(el('dt', '', r[0]));
      d.appendChild(el('dd', '', r[1]));
      dl.appendChild(d);
    });
    box.appendChild(dl);

    var text = 'Dobrý den,\n\nmám zájem o web. Moje odpovědi z dotazníku:\n\n' +
      prehled.map(function (r) { return r[0] + '\n' + r[1]; }).join('\n\n') +
      '\n\nOrientační odhad: ' + cena + '\n\nMoje firma: \nTelefon: \n';
    var akce = el('div', 'actions');
    var a = el('a', 'btn', 'Poslat odpovědi e-mailem');
    a.href = mail + '?subject=' + encodeURIComponent('Poptávka webu') + '&body=' + encodeURIComponent(text.replace(/\u00a0/g, ' ').replace(/\n/g, '\r\n'));
    akce.appendChild(a);
    akce.appendChild(tlacitko('Upravit odpovědi', 'btn ghost', function () { krok = 0; otazka(true); }));
    box.appendChild(akce);
    ukaz(h);
  }

  // po přepnutí kroku přesune čtečku i obrazovku na začátek dotazníku
  function ukaz(nadpis) {
    nadpis.focus({ preventScroll: true });
    if (box.getBoundingClientRect().top < 80) box.scrollIntoView({ block: 'start' });
  }

  otazka(false);
})();
