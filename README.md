# Web Vojtěcha Nečase

Obyčejné HTML, CSS a trocha JavaScriptu. Nic se neinstaluje ani nesestavuje.

## Co je kde

| Soubor | Co v něm je |
|---|---|
| `index.html` | Úvod |
| `weby.html` | Tvorba webů, ceny a podmínky |
| `socialni-site.html` | Obsah na sociální sítě, ceny a podmínky |
| `nataceni.html` | Natáčení |
| `portfolio.html` | Ukázky webů a příspěvků |
| `o-mne.html` | O mně |
| `kontakt.html` | Kontakt |
| `ochrana-udaju.html` | Ochrana osobních údajů, odkaz je úplně dole na každé stránce |
| `storno.html` | Storno podmínky, co se zálohou při zrušení, odkaz je úplně dole na každé stránce |
| `404.html` | Ukáže se, když někdo otevře neexistující adresu |
| `css/style.css` | Vzhled všech stránek, barvy jsou hned nahoře |
| `js/main.js` | Menu, proužky nahoře, telefon na úvodu, zvětšení slajdů |
| `js/kalkulacka.js` | Dotazník s orientační cenou, otázky a příplatky jsou nahoře |
| `img/` | Obrázky, slajdy jsou v `img/slajdy/` |
| `fonts/` | Písma |
| `googleaccf73f4ef39a764.html` | Ověření pro Google, **nemazat** |

## Jak web spustit u sebe

Stáhněte složku a dvakrát klikněte na `index.html`.

## Jak web zveřejnit

Netlify sleduje větev `main`. Jakmile se v ní na GitHubu něco změní, web se sám aktualizuje, obvykle do minuty.

## Jak změnit text nebo cenu

1. Na GitHubu otevřete soubor stránky a klikněte na ikonu tužky.
2. Přes Ctrl+F najděte text a přepište ho. Značky v `< >` nechte být.
3. Klikněte na **Commit changes**.

`&nbsp;` je mezera, na které se řádek nezalomí. Používá se v cenách, třeba `4&nbsp;000&nbsp;Kč`.

Pozor na údaje, které jsou na více místech:

- **Ceny webů a správy:** `weby.html` (i nahoře v `<title>` a `description`), přehled v `index.html` a dotazník v `js/kalkulacka.js`
- **Ceny sítí:** `socialni-site.html` (i v `description`) a přehled v `index.html`
- **E-mail a telefon:** menu na každé stránce, `kontakt.html` a konec `index.html`

## Jak vyměnit fotku

Nahrajte novou fotku do `img/` a na stránce přepište název souboru v `src="..."`. Nejjednodušší je nahrát ji pod stejným názvem, pak se nemusí měnit nic.
Fotky zmenšete zhruba na 1600 px na šířku, ať se web načítá rychle.

V `o-mne.html` je připravený schovaný blok pro další fotky, stačí ho odkrýt podle poznámky v souboru.

## Jak přidat web do portfolia

1. Udělejte snímek webu na počítači (poměr 16:10, třeba 1600 × 1000) a na mobilu. Nahrajte je do `img/`.
2. V `portfolio.html` zkopírujte vše mezi `PROJEKT: začátek` a `PROJEKT: konec` a vložte to hned pod to.
3. Přepište název, popis, odkaz (je tam dvakrát) a názvy obrázků.
4. U skutečného klienta smažte řádek `<span class="badge">Ukázkový projekt</span>` a upravte větu nahoře na stránce, že firmy jsou smyšlené.

## Jak přidat příspěvek na sítě

1. Slajdy (poměr 4:5) nahrajte do `img/slajdy/`.
2. V `portfolio.html` zkopírujte vše mezi `SADA SLAJDŮ: začátek` a `SADA SLAJDŮ: konec`.
3. Přepište název, popis a názvy obrázků. Slajdů může být libovolný počet, zvětšování funguje samo.
