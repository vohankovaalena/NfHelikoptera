# Nadační fond Helikoptéra – web

Statický web převedený z Wixu (https://vohankova.wixsite.com/nadace-1) do čistého HTML, CSS a JavaScriptu.
Stránky skládá [Eleventy](https://www.11ty.dev/) při buildu. Výsledek v `_site/` je obyčejný statický web
bez frameworku a bez závislostí v prohlížeči. Nasazuje se na GitHub Pages.

## Rychlý start

```bash
npm install
npm start          # vývojový server na http://localhost:8080 s živým obnovením
npm run build      # produkční build do _site/
npm test           # Playwright testy (spustí si vlastní server)
```

Node.js 20 nebo novější.

## Kde co upravit

| Chci změnit…                         | Soubor                                  |
| ------------------------------------ | --------------------------------------- |
| texty sekcí, zakladatele, úrovně podpory | `src/_data/home.js`                  |
| menu, e-mail, telefon, sociální sítě, SEO | `src/_data/site.js`                 |
| barvy, písma, velikosti, mezery      | `src/styles/01-tokens.css`              |
| vzhled konkrétní sekce               | `src/styles/2x-<sekce>.css`             |
| HTML strukturu sekce                 | `src/_includes/sections/<sekce>.njk`    |
| obrázky                              | `src/assets/images/` (originál v dobré kvalitě) |

Obrázky stačí nahrát v plné kvalitě. Build z nich sám vytvoří AVIF, WebP a JPEG/PNG v několika
šířkách. Prohlížeč si pak stáhne jen tu nejmenší verzi, která mu stačí.

## Struktura

```
src/
  _data/            obsah a nastavení (jediný zdroj pravdy pro texty, odkazy, kontakty)
  _includes/
    layouts/        kostra HTML stránky (head, meta, OG)
    partials/       hlavička, patička, plovoucí lišta, SVG ikony, UI makra (tlačítko, sociální sítě)
    sections/       jednotlivé sekce stránky
  styles/           CSS po komponentách; při buildu se spojí do jednoho /assets/css/main.css
  assets/
    images/         zdrojové obrázky (optimalizuje je build)
    icons/          favicon a apple-touch-icon
    js/             ES moduly: mobilní menu, zvýraznění sekce v menu, animace při scrollu
  index.njk         úvodní stránka = seznam sekcí
tests/              Playwright testy
scripts/            pomocné skripty (snímky původního Wix webu)
```

### Principy

- **DRY:** texty, odkazy a kontakty jsou jen v `_data`. Opakované prvky (tlačítko, ikony sociálních sítí,
  dlaždice, karty zakladatelů a úrovní) se generují ze šablon a maker. Ikony jsou jeden SVG sprite.
  Barvy a velikosti jsou design tokeny v CSS.
- **Jedna odpovědnost:** každý CSS soubor patří jedné komponentě, každý JS modul dělá jednu věc
  a dostane jen prvky, se kterými pracuje.
- **Progresivní vylepšení:** bez JavaScriptu web funguje (menu se zobrazí jako řádek odkazů, obsah je vidět).
  Animace se vypínají pro uživatele s `prefers-reduced-motion`.
- **Přístupnost:** sémantické HTML, odkaz „Přeskočit na obsah“, ovládání klávesnicí, viditelný fokus,
  popisky ikon pro čtečky, kontrast podle WCAG 2.1 AA (testuje axe-core).

## Testy

```bash
npm test                         # vše (desktop 1440 px + mobil Pixel 7)
npx playwright test --ui         # interaktivní režim
npm run test:update              # přegeneruje vizuální snímky po schválené změně vzhledu
```

| Soubor               | Co ověřuje |
| -------------------- | ---------- |
| `content.spec.js`    | všechny texty z dat jsou na stránce, metadata, hierarchie nadpisů, kotvy |
| `navigation.spec.js` | menu a kotvy, zvýraznění aktivní sekce, mobilní menu (Escape, fokus), lepivá hlavička |
| `links.spec.js`      | e-mail, telefon, kniha, sociální sítě, bezpečné externí odkazy |
| `images.spec.js`     | obrázky se načtou, mají alt, chodí jako AVIF pod 300 kB, líné načítání |
| `a11y.spec.js`       | axe-core WCAG 2.1 AA, odkaz „Přeskočit na obsah“ |
| `fidelity.spec.js`   | věrnost vůči Wixu: pořadí a výšky sekcí, barvy, typografie (`tests/fixtures/wix-reference.json`) |
| `visual.spec.js`     | `@visual` porovnání celé stránky se schváleným snímkem (jen lokálně) |

Vizuální snímky závisí na operačním systému (vykreslování písma). V CI se proto testy `@visual` nespouštějí.

Snímky původního Wix webu pro ruční porovnání:

```bash
node scripts/capture-reference.mjs reference
```

## Nasazení na GitHub Pages

1. Nahrajte repozitář na GitHub (větev `main`).
2. V repozitáři otevřete **Settings → Pages → Build and deployment → Source** a zvolte **GitHub Actions**.
3. Každý push do `main` spustí `.github/workflows/deploy.yml`: nainstaluje závislosti, pustí testy,
   sestaví web se správnou cestou (`PATH_PREFIX`, `SITE_URL`) a nasadí ho.

### Vlastní doména nfhelikoptera.cz

- V **Settings → Pages → Custom domain** je nastavené `nfhelikoptera.cz`.
- Proměnná repozitáře `SITE_URL` (**Settings → Secrets and variables → Actions → Variables**) je
  `https://nfhelikoptera.cz`. Build z ní skládá canonical a odkazy na obrázky pro sdílení.
- DNS u Webglobe:

  | Typ   | Název | Hodnota |
  | ----- | ----- | ------- |
  | A     | @     | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 |
  | AAAA  | @     | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
  | CNAME | www   | vohankovaalena.github.io. |

  Záznamy MX a SPF (TXT) pro e-mail u Webglobe zůstávají beze změny.

## Rozdíly oproti Wixu

- Písmo Avenir (licencované jen pro Wix) nahrazuje Nunito Sans. Poppins zůstává. Obě písma se načítají z vlastního webu, ne z Google.
- Text je o něco silnější a na barevném pozadí má řez 400 kvůli čitelnosti.
- Aktivní položka menu je růžová místo světle šedé (šedá na bílé neměla dostatečný kontrast).
- Mobilní verze je plně responzivní (Wix měl pevnou šířku 320 px), mobilní menu je přístupné z klávesnice.
- Z odkazů na sociální sítě jsou odstraněné sledovací parametry.
