/* DATA APLIKACE: zastávky a jízdní řády (PRACOVNÍ DNY).
   Když se změní jízdní řád, upravuje se jen tento soubor.
   Časy se píší jako číslo bez dvojtečky: 1405 znamená 14:05. */

// Poslední den platnosti jízdních řádů (rok-měsíc-den). Po tomto dni aplikace zobrazí varování.
const PLATNOST_DO='2026-12-12';

// Zastávky: název (přesně jako v jízdním řádu), zeměpisná šířka (lat) a délka (lon).
const STOPS=[
{"nazev": "Terezín, křiž.", "lat": 50.5137019, "lon": 14.1390247, "body": [[50.5134414, 14.1403516], [50.5143647, 14.1387344], [50.5132995, 14.1379881]], "zdroj": "OpenStreetMap"},
{"nazev": "obchodní centrum", "lat": 50.5255814, "lon": 14.1376009, "body": [[50.5255814, 14.1376009]], "zdroj": "OpenStreetMap"},
{"nazev": "aut.nádr.", "lat": 50.533047, "lon": 14.140291, "body": [[50.533047, 14.140291]], "zdroj": "Mapy.com"},
{"nazev": "u stadionu", "lat": 50.5347838, "lon": 14.1442323, "body": [[50.5349741, 14.1454621], [50.5345935, 14.1430025]], "zdroj": "OpenStreetMap"},
{"nazev": "výstaviště", "lat": 50.5368869, "lon": 14.1498804, "body": [[50.5369598, 14.1499333], [50.536814, 14.1498274]], "zdroj": "OpenStreetMap"},
{"nazev": "Timo", "lat": 50.5384173, "lon": 14.149991, "body": [[50.5384173, 14.149991]], "zdroj": "OpenStreetMap"},
{"nazev": "6.ZŠ", "lat": 50.5374771, "lon": 14.1435525, "body": [[50.5373731, 14.1436223], [50.5375811, 14.1434828]], "zdroj": "OpenStreetMap"},
{"nazev": "nem.hl.vstup", "lat": 50.5407735, "lon": 14.1424288, "body": [[50.5407735, 14.1424288]], "zdroj": "OpenStreetMap"},
{"nazev": "Daliborova", "lat": 50.5356414, "lon": 14.1383336, "body": [[50.5358577, 14.1385079], [50.5354251, 14.1381594]], "zdroj": "OpenStreetMap"},
{"nazev": "u pošty", "lat": 50.5362979, "lon": 14.1319835, "body": [[50.5363073, 14.132199], [50.5362885, 14.131768]], "zdroj": "OpenStreetMap"},
{"nazev": "Palachova", "lat": 50.5373376, "lon": 14.1315517, "body": [[50.5374215, 14.1315795], [50.5372537, 14.1315239]], "zdroj": "OpenStreetMap"},
{"nazev": "žel.st.hor.", "lat": 50.5407186, "lon": 14.1307439, "body": [[50.5406938, 14.13133], [50.5407433, 14.1301579]], "zdroj": "OpenStreetMap"},
{"nazev": "u závor", "lat": 50.5417914, "lon": 14.1256151, "body": [[50.5418866, 14.1254409], [50.5416962, 14.1257894]], "zdroj": "OpenStreetMap"},
{"nazev": "Pokratická", "lat": 50.5448904, "lon": 14.1243785, "body": [[50.5447227, 14.1242759], [50.545058, 14.1244812]], "zdroj": "OpenStreetMap"},
{"nazev": "Pokratice, kaplička", "lat": 50.5480652, "lon": 14.1265602, "body": [[50.5480652, 14.1265602]], "zdroj": "OpenStreetMap"},
{"nazev": "Vojtěšské nám.", "lat": 50.5371233, "lon": 14.1258103, "body": [[50.5371097, 14.1261375], [50.5371369, 14.125483]], "zdroj": "OpenStreetMap"},
{"nazev": "Stránského", "lat": 50.53672, "lon": 14.1205774, "body": [[50.5367687, 14.1205958], [50.5366712, 14.1205589]], "zdroj": "OpenStreetMap"},
{"nazev": "Kamýcká", "lat": 50.5396524, "lon": 14.1209696, "body": [[50.5394679, 14.121083], [50.5398369, 14.1208563]], "zdroj": "OpenStreetMap"},
{"nazev": "předměstí", "lat": 50.5434229, "lon": 14.1158458, "body": [[50.5433496, 14.1162488], [50.5434962, 14.1154428]], "zdroj": "OpenStreetMap"},
{"nazev": "Plešivecká", "lat": 50.5426934, "lon": 14.1204009, "body": [[50.5425591, 14.1207616], [50.5428277, 14.1200402]], "zdroj": "OpenStreetMap"},
{"nazev": "Revoluční u pekáren", "lat": 50.5429419, "lon": 14.1256198, "body": [[50.5429419, 14.1256198]], "zdroj": "OpenStreetMap"},
{"nazev": "Revoluční u lávky", "lat": 50.5445725, "lon": 14.1255532, "body": [[50.5445725, 14.1255532]], "zdroj": "OpenStreetMap"},
{"nazev": "Březinova cesta", "lat": 50.5460583, "lon": 14.1284461, "body": [[50.5460981, 14.1284917], [50.5460186, 14.1284005]], "zdroj": "OpenStreetMap"},
{"nazev": "Nezvalova", "lat": 50.544129, "lon": 14.130566, "body": [[50.5441721, 14.1305275], [50.5440859, 14.1306045]], "zdroj": "OpenStreetMap"},
{"nazev": "Nerudova", "lat": 50.5414259, "lon": 14.1304782, "body": [[50.5414259, 14.1304782]], "zdroj": "OpenStreetMap"},
{"nazev": "Husova", "lat": 50.5406287, "lon": 14.135285, "body": [[50.5406287, 14.135285]], "zdroj": "OpenStreetMap"},
{"nazev": "katastrální úřad", "lat": 50.5401715, "lon": 14.140544, "body": [[50.5401649, 14.1406218], [50.5401781, 14.1404662]], "zdroj": "OpenStreetMap"},
{"nazev": "Mírové náměstí", "lat": 50.53436, "lon": 14.1303046, "body": [[50.53436, 14.1303046]], "zdroj": "OpenStreetMap"},
{"nazev": "České armády", "lat": 50.5352339, "lon": 14.1258784, "body": [[50.5352339, 14.1258784]], "zdroj": "OpenStreetMap"},
{"nazev": "Štursova", "lat": 50.5396017, "lon": 14.1238783, "body": [[50.5396017, 14.1238783]], "zdroj": "OpenStreetMap"},
{"nazev": "Léčebný dům", "lat": 50.5500438, "lon": 14.1256573, "body": [[50.5500438, 14.1256573]], "zdroj": "OpenStreetMap"},
{"nazev": "Masarykova", "lat": 50.5391766, "lon": 14.1266343, "body": [[50.5391766, 14.1266343]], "zdroj": "OpenStreetMap"},
{"nazev": "Dalimilova", "lat": 50.541878, "lon": 14.1361744, "body": [[50.541878, 14.1361744]], "zdroj": "OpenStreetMap"},
{"nazev": "Plešivecká přejezd", "lat": 50.5420788, "lon": 14.1241636, "body": [[50.5420788, 14.1241636]], "zdroj": "OpenStreetMap"},
{"nazev": "Michalovická", "lat": 50.5338016, "lon": 14.1219498, "body": [[50.5338016, 14.1219498]], "zdroj": "OpenStreetMap"},
{"nazev": "Lodní náměstí", "lat": 50.530926, "lon": 14.130718, "body": [[50.530926, 14.130718]], "zdroj": "Mapy.com"},
{"nazev": "Koupaliště", "lat": 50.530716, "lon": 14.123404, "body": [[50.530716, 14.123404]], "zdroj": "Google Maps (poloha koupaliště, ne označníku)"}
];
// Pomocné funkce: m() převede 1405 na minuty od půlnoci, f() minuty zpět na text 14:05.
const m=s=>Math.floor(s/100)*60+s%100, f=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
const trips=[];
const add=(line,start,names,off)=>trips.push({line,s:names.map((n,i)=>[n,m(start)+off[i]])});
const N=s=>s.split('|');
/* Každý spoj = seznam zastávek s časy.
   U linek B, C, D: B/C/D je pořadí zastávek, v cyklu "for" jsou časy odjezdů z nádraží
   a čísla v hranatých závorkách říkají, kolik minut po odjezdu je spoj na jednotlivých zastávkách. */
// B
const B=N('aut.nádr.|u pošty|Vojtěšské nám.|Stránského|Kamýcká|předměstí|Plešivecká|Revoluční u pekáren|Revoluční u lávky|Pokratice, kaplička|Březinova cesta|Nezvalova|Nerudova|Husova|nem.hl.vstup|katastrální úřad|Daliborova|aut.nádr.');
for(const s of [415,450,525,600,635,715,745,845,945,1045,1130,1200,1305,1340,1415,1445,1520,1555,1630,1715,1815,1930,2015,2115,2215]){
  const long=s>=525, names=[...B], off=[0,3,5,7,8,10,11,13,14,16,18,19,20,21,23,long?25:24,long?27:25,long?30:28];
  if([525,600,635,715].includes(s)) names[16]='6.ZŠ';
  add('B',s,names,off);
}
// C
const C=N('aut.nádr.|Daliborova|katastrální úřad|nem.hl.vstup|Daliborova|u pošty|Mírové náměstí|České armády|Stránského|Kamýcká|Štursova|Pokratická|Pokratice, kaplička|Léčebný dům|Pokratická|Masarykova');
const tail=N('u pošty|Daliborova|katastrální úřad|nem.hl.vstup|Daliborova|aut.nádr.');
const co=[0,2,3,4,6,7,9,12,15,17,18,20,22,24,26,28];
for(const s of [600,700,800,900,1000,1100,1300,1400,1500,1600,1700,1800]){
  if([1000,1100,1300,1400].includes(s)) add('C',s,[...C,'Mírové náměstí',...tail],[...co,31,34,36,37,38,40,42]);
  else add('C',s,[...C,...tail],[...co,30,32,33,34,36,38]);
}
// D
const D=N('aut.nádr.|Daliborova|katastrální úřad|nem.hl.vstup|Dalimilova|Nezvalova|Březinova cesta|Pokratice, kaplička|Pokratická|Plešivecká přejezd|Plešivecká|předměstí|Kamýcká|Stránského|Michalovická|Vojtěšské nám.|u pošty|aut.nádr.');
for(const s of [435,510,540,630,700,735,835,920,1020,1120,1220,1335,1410,1445,1530,1605,1635,1735,1835,1910,2035,2135,2235]){
  const long=![435,510,2135,2235].includes(s);
  add('D',s,D,[0,2,3,5,7,9,10,12,13,14,15,16,18,19,21,23,long?26:24,long?30:26]);
}
// A: [odjezd z nádraží, u pošty tam, u pošty zpět, příjezd na nádraží]
const A=N('u pošty|Palachova|žel.st.hor.|u závor|Pokratická|Pokratice, kaplička|Pokratická|u závor|žel.st.hor.|Palachova|u pošty');
for(const [s,a,b,e] of [[425,427,439,441],[450,454,506,514],[520,524,536,548],[550,600,612,615],[620,622,634,636],[650,701,713,716],[730,744,756,759],[805,809,821,833],[925,938,950,956],[1025,1038,1050,1056],[1125,1138,1150,1156],[1225,1238,1250,1256],[1325,1329,1341,1348],[1355,1409,1421,1424],[1430,1434,1446,1453],[1500,1514,1526,1529],[1535,1539,1551,1555],[1607,1621,1633,1636],[1640,1644,1656,1703],[1745,1756,1808,1814],[1855,1903,1915,1921],[2015,2023,2035,2042],[2055,2103,2113,2115],[2210,2219,2229,2231]]){
  const off=m(b)-m(a)==10?[0,1,2,3,4,5,6,7,8,9,10]:[0,1,2,3,4,6,7,8,10,11,12];
  trips.push({line:'A',s:[['aut.nádr.',m(s)],...A.map((n,i)=>[n,m(a)+off[i]]),['aut.nádr.',m(e)]]});
}
