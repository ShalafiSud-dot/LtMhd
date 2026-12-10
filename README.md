# MHD Litoměřice

Jízdní řády městské dopravy v telefonu. Neoficiální aplikace.

## Soubory
| Soubor | K čemu je |
|---|---|
| index.html | kostra stránky |
| styl.css | vzhled a barvy |
| data.js | **zastávky a jízdní řády** |
| aplikace.js | jak aplikace funguje |
| manifest.webmanifest, ikony/ | ikonka na ploše |
| sw.js | provoz bez internetu |

## Nahrání na GitHub (stačí prohlížeč v počítači)
1. Založte si účet na github.com a přihlaste se.
2. Vpravo nahoře **+** → **New repository**. Název např. `mhd-litomerice`, zvolte **Public**, potvrďte **Create repository**.
3. Klikněte na **uploading an existing file**.
4. Rozbalte ZIP a přetáhněte do okna **obsah** složky (včetně složky `ikony`). Potvrďte **Commit changes**.
5. **Settings** → **Pages** → Source: **Deploy from a branch**, Branch: **main**, složka **/(root)** → **Save**.
6. Za několik minut bude aplikace na adrese `https://VASE-JMENO.github.io/mhd-litomerice/`.

## Ikonka na ploše telefonu
**Android (Chrome):** otevřete adresu → nabídka ⋮ → **Přidat na plochu** (nebo **Instalovat aplikaci**).

**iPhone (Safari):** otevřete adresu → tlačítko **Sdílet** → **Přidat na plochu**.

## Změna jízdního řádu
1. Na GitHubu otevřete `data.js` a klikněte na ikonu tužky.
2. Přepište časy (1405 = 14:05) a datum `PLATNOST_DO`.
3. Potvrďte **Commit changes**. V telefonu aplikaci zavřete a znovu otevřete.

Chybějící čárka nebo závorka aplikaci rozbije. Starší verzi najdete na GitHubu v **History**.

## Co aplikace neumí
- soboty, neděle a svátky (o víkendu jen varuje, o svátku ne)
- linku E, zajížďky linky A a přestupy
- mapa nefunguje bez internetu

Časy byly přepsány ručně z naskenovaných řádů a **nejsou celé zkontrolované**.

## Zdroje
Polohy zastávek: © přispěvatelé OpenStreetMap (ODbL); autobusové nádraží a Lodní náměstí z Mapy.com, Koupaliště z Google Maps. Mapa: Leaflet a OpenStreetMap.
