/* LOGIKA APLIKACE. Běžně není potřeba nic měnit.
   Obsah: názvy zastávek, hledání spojů, oblíbené a nastavení, čas, výpis, mapa, poloha. */

// Zkratky z jízdního řádu -> celé názvy, které se zobrazují.
const FULL={'aut.nádr.':'Autobusové nádraží','u pošty':'U pošty','u závor':'U závor','u stadionu':'U stadionu','výstaviště':'Výstaviště','obchodní centrum':'Obchodní centrum','6.ZŠ':'6. základní škola','nem.hl.vstup':'Nemocnice, hlavní vstup','žel.st.hor.':'Železniční stanice, horní nádraží','Vojtěšské nám.':'Vojtěšské náměstí','předměstí':'Předměstí','Terezín, křiž.':'Terezín, křižovatka','katastrální úřad':'Katastrální úřad'};
const full=n=>FULL[n]||n;
trips.forEach(t=>t.s.forEach(x=>x[0]=full(x[0])));
STOPS.forEach(p=>p.nazev=full(p.nazev));
// Najde přímé spoje ze zastávky "from" do "to" po čase "now" (minuty od půlnoci). Prázdné "to" = všechny odjezdy.
function find(from,to,now){
  const out=[];
  for(const tr of trips){
    let last=null;
    for(let i=0;i<tr.s.length;i++){
      const [n,t]=tr.s[i];
      if(to){
        if(n===from&&t>=now) last=i;
        else if(n===to&&last!==null){out.push({tr,i:last,j:i});break;}
      } else if(n===from&&t>=now&&i<tr.s.length-1) out.push({tr,i,j:tr.s.length-1});
    }
  }
  const dep=r=>r.tr.s[r.i][1], arr=r=>r.tr.s[r.j][1];
  return out.sort((x,y)=>to?arr(x)-arr(y)||dep(y)-dep(x):dep(x)-dep(y)).slice(0,8);
}
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id);
const used=new Set(trips.flatMap(t=>t.s.map(x=>x[0])));
const names=[...used].sort((a,b)=>a.localeCompare(b,'cs'));
let me=null;
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}, load=k=>{try{return localStorage.getItem(k)}catch{return null}};
// Ikonky a uložené seznamy domácích a oblíbených zastávek (ukládají se v telefonu).
const ICON={
  home:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 12h3v9h5v-6h4v6h5v-9h3z"/></svg>',
  star:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7-6.2-3.6L5.800 21l1.400-7L2 9.3l7-.8z"/></svg>',
  gear:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M10 2h4l.5 2.7 1.6.7 2.3-1.6 2.8 2.8-1.6 2.3.7 1.6 2.7.5v4l-2.7.5-.7 1.6 1.6 2.3-2.8 2.8-2.3-1.6-1.6.7-.5 2.7h-4l-.5-2.7-1.6-.7-2.3 1.6-2.8-2.8 1.6-2.3-.7-1.6L1 14v-4l2.7-.5.7-1.600-1.600-2.300 2.800-2.800 2.300 1.600 1.600-.7zM12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z"/></svg>'
};
const sets={};
for(const k of ['fav','home']){ try{sets[k]=new Set(JSON.parse(load(k))||[])}catch{sets[k]=new Set()} }
const rank=n=>sets.home.has(n)*2+sets.fav.has(n);
const lbl=n=>rank(n)?'<span class="fav">'+(sets.home.has(n)?ICON.home:'')+(sets.fav.has(n)?ICON.star:'')+n+'</span>':n;
const plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const found=q=>names.filter(n=>plain(n).includes(plain(q.trim()))).sort((a,b)=>rank(b)-rank(a));
// Pohled Nastavení.
function settings(){
  const box=$('sopts'); box.innerHTML='';
  for(const n of found($('sq').value)){
    const row=document.createElement('div'); row.className='row';
    row.innerHTML='<span class="name">'+lbl(n)+'</span>';
    for(const [k,label] of [['home','Domácí'],['fav','Oblíbená']]){
      const b=document.createElement('button'), on=sets[k].has(n);
      b.className='tg'+(on?' on':''); b.innerHTML=ICON[k==='fav'?'star':'home'];
      b.setAttribute('aria-label',label+': '+n); b.setAttribute('aria-pressed',on);
      b.onclick=()=>{on?sets[k].delete(n):sets[k].add(n); save(k,JSON.stringify([...sets[k]])); settings(); draw();};
      row.append(b);
    }
    box.append(row);
  }
}
$('sq').oninput=settings;
// Velikost písma a vysoký kontrast.
let size=+load('size')||19, hc=load('hc')==='1';
function look(){
  document.documentElement.style.fontSize=size+'px';
  document.documentElement.classList.toggle('hc',hc);
  $('size').innerHTML='';
  for(const [label,on,act] of [['Normální',size===16,()=>size=16],['Velké',size===19,()=>size=19],['Větší',size===22,()=>size=22],['Největší',size===25,()=>size=25],['Vysoký kontrast',hc,()=>hc=!hc]]){
    const b=document.createElement('button'); b.textContent=(on?'✓ ':'')+label; b.className=on?'on':''; b.setAttribute('aria-pressed',on);
    b.onclick=()=>{act(); save('size',size); save('hc',hc?'1':'0'); look();}; $('size').append(b);
  }
}
look();
document.querySelector('[data-v=set]').innerHTML=ICON.gear;
document.querySelector('[data-v=list]').innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v3H3zm0 6h18v3H3zm0 6h18v3H3z"/></svg>Odjezdy';
document.querySelector('[data-v=map]').innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z"/></svg>Mapa';
$('from').value=used.has(load('from'))?load('from'):'U pošty';
const lt=load('to'); $('to').value=lt===''||used.has(lt)?lt:'Pokratická';
let target='from';
function opts(){
  const box=$('opts'); box.innerHTML='';
  const list=found($('q').value);
  if(target==='to') list.unshift('');
  for(const n of list){
    const row=document.createElement('div'); row.className='row';
    const b=document.createElement('button'); b.innerHTML=n?lbl(n):'– všechny odjezdy –';
    b.onclick=()=>{$(target).value=n;$('dlg').close();draw();}; row.append(b); box.append(row);
  }
}
for(const id of ['from','to']) $(id).onclick=()=>{target=id;$('q').value='';opts();$('dlg').showModal();};
$('q').oninput=opts; $('close').onclick=()=>$('dlg').close();
$('dlg').onclick=e=>{
  if(e.target!==$('dlg')) return;
  const b=$('dlg').getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) $('dlg').close();
};
// Výběr času na ciferníku a tlačítko Nyní.
const two=n=>String(n).padStart(2,'0');
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes();};
let time=nowMin(), mode='h';
function clock(){
  const h=Math.floor(time/60), mi=time%60, val=mode==='h'?h:mi;
  $('mh').textContent=two(h); $('mmn').textContent=two(mi);
  $('mh').className=mode==='h'?'on':''; $('mmn').className=mode==='m'?'on':'';
  $('hint').textContent=mode==='h'?'Vyberte hodinu':'Vyberte minuty'; $('step').hidden=mode==='h';
  const inner=mode==='h'&&(h===0||h>12);
  const deg=mode==='h'?(h%12)*30:mi*6;
  $('dial').innerHTML='<i style="height:'+(inner?27:42)+'%;transform:rotate('+deg+'deg)"></i>';
  const items=mode==='h'?Array.from({length:24},(_,i)=>i):Array.from({length:12},(_,i)=>i*5);
  for(const v of items){
    const a=(mode==='h'?(v%12)*30:v*6)*Math.PI/180, rad=mode==='h'&&(v===0||v>12)?27:42;
    const b=document.createElement('button'); b.textContent=two(v); b.className=v===val?'on':'';
    b.style.left=50+rad*Math.sin(a)+'%'; b.style.top=50-rad*Math.cos(a)+'%';
    b.onclick=()=>{ if(mode==='h'){time=v*60+time%60;mode='m';} else time=Math.floor(time/60)*60+v; clock(); draw(); };
    $('dial').append(b);
  }
}
$('time').onclick=()=>{mode='h';clock();$('clk').showModal();};
$('mh').onclick=()=>{mode='h';clock();}; $('mmn').onclick=()=>{mode='m';clock();};
for(const b of $('step').children) b.onclick=()=>{time=(time+ +b.dataset.d+1440)%1440;clock();draw();};
$('ok').onclick=()=>$('clk').close();
$('nowbtn').onclick=()=>{time=nowMin();draw();};
$('clk').onclick=e=>{
  if(e.target!==$('clk')) return;
  const b=$('clk').getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) $('clk').close();
};
// příští zastávka + domácí a oblíbené na trase; bez nich tři po sobě jdoucí
function upcoming(tr,i){
  const rest=[...new Set(tr.s.slice(i+1).map(x=>x[0]))];
  if(!rest.some(rank)) return rest.slice(0,3);
  const pick=rest.slice(1).filter(rank).sort((a,b)=>rank(b)-rank(a)).slice(0,2);
  return [rest[0],...rest.slice(1).filter(n=>pick.includes(n))];
}
// Překreslí seznam odjezdů (volá se po každé změně).
function draw(){
  const from=$('from').value,to=$('to').value,now=time;
  $('time').textContent=two(Math.floor(time/60))+':'+two(time%60);
  save('from',from);save('to',to);
  $('from').innerHTML=lbl(from); $('to').innerHTML=to?lbl(to):'– všechny odjezdy –';
  const res=from===to?[]:find(from,to,now);
  $('list').innerHTML=res.map(({tr,i,j})=>{
    const dep=tr.s[i][1],arr=tr.s[j][1],w=dep-now;
    return `<details data-l="${tr.line}"><summary><span class="l ${tr.line}">${tr.line}</span><span class="g"><span class="t">${f(dep)}</span><b>${w<60?'za '+w+' min':''}</b></span><span class="sub">${to?`<small>příjezd ${f(arr)} · jízda ${arr-dep} min</small>`:''}<small>dále: ${upcoming(tr,i).map(lbl).join(' · ')}</small></span></summary><ol>${tr.s.slice(i,j+1).map(x=>`<li>${lbl(x[0])} → ${f(x[1])}</li>`).join('')}</ol></details>`;
  }).join('')||'<p>Žádný přímý spoj po zvoleném čase.</p>';
  drawMap();
}
// Mapa (knihovna Leaflet, potřebuje internet).
let lmap, layer;
function pick(id,n){
  lmap.closePopup(); $(id).value=n; if(id==='from') $('to').value='';
  draw(); document.querySelector('[data-v=list]').click();
}
function drawMap(){
  if($('map').hidden) return;
  if(typeof L==='undefined'){ $('map').textContent='Mapu se nepodařilo načíst, zkontrolujte připojení k internetu.'; return; }
  if(!lmap){
    $('map').innerHTML='<div id="lf"></div><small>Klepněte na zastávku a zvolte Odsud nebo Sem.</small>';
    lmap=L.map('lf').setView([50.537,14.131],14);
    // OSM odmítá požadavky bez adresy stránky, proto jiný podklad pro soubor z disku
    const url=location.protocol==='file:'?'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png':'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
    L.tileLayer(url,{maxZoom:19,attribution:'© OpenStreetMap'+(location.protocol==='file:'?', © CARTO':'')}).addTo(lmap);
    layer=L.layerGroup().addTo(lmap);
  }
  lmap.invalidateSize();
  layer.clearLayers();
  const from=$('from').value, to=$('to').value;
  for(const p of STOPS){
    const col=p.nazev===from?'#d9611c':p.nazev===to?'#17772a':'#00305e';
    const mk=(rank(p.nazev)
      ? L.marker([p.lat,p.lon],{title:p.nazev,zIndexOffset:500,icon:L.divIcon({className:'',iconSize:[30,30],iconAnchor:[15,15],html:'<div class="mk" style="background:'+(col==='#00305e'?'#c9993b':col)+'">'+ICON[sets.home.has(p.nazev)?'home':'star']+'</div>'})})
      : L.circleMarker([p.lat,p.lon],{radius:col==='#00305e'?7:10,color:'#fff',weight:2,fillColor:col,fillOpacity:1})).addTo(layer);
    const box=document.createElement('div');
    box.innerHTML=lbl(p.nazev)+'<br>';
    if(used.has(p.nazev)) for(const [id,label] of [['from','Odsud'],['to','Sem']]){
      const b=document.createElement('button'); b.textContent=label; b.onclick=()=>pick(id,p.nazev); box.append(b);
    }
    else box.append('V prototypu zatím bez odjezdů.');
    mk.bindPopup(box);
  }
  if(me) L.circleMarker(me,{radius:9,color:'#fff',weight:3,fillColor:'#00a3a3',fillOpacity:1}).bindTooltip('Vaše poloha').addTo(layer);
}
// Nejbližší zastávka podle polohy telefonu.
$('near').onclick=()=>{
  const fail=()=>$('near').textContent='Polohu se nepodařilo zjistit';
  if(!navigator.geolocation) return fail();
  navigator.geolocation.getCurrentPosition(({coords:c})=>{
    me=[c.latitude,c.longitude];
    const dist=p=>Math.min(...(p.body||[[p.lat,p.lon]]).map(([a,o])=>Math.hypot((a-me[0])*111200,(o-me[1])*70700)));
    const best=STOPS.filter(p=>used.has(p.nazev)).sort((a,b)=>dist(a)-dist(b))[0];
    $('from').value=best.nazev;
    $('near').textContent=`📍 ${best.nazev}, ${Math.round(dist(best))} m`;
    draw();
    if(lmap) lmap.setView(me,16);
  },fail,{enableHighAccuracy:true,timeout:10000});
};

for(const b of document.querySelectorAll('nav button')) b.onclick=()=>{
  for(const x of document.querySelectorAll('nav button')) x.classList.toggle('on',x===b);
  const v=b.dataset.v;
  if(v==='list'){ for(const el of $('list').querySelectorAll('details')) el.open=false; scrollTo(0,0); }
  for(const k of ['list','map','set']) $(k).hidden=v!==k;
  document.querySelector('header').hidden=$('warn').hidden=v==='set';
  if(v==='set') settings();
  drawMap();
};
$('map').style.display='';
draw();
}

// Varování, pokud zobrazené časy pro dnešek neplatí.
(function(){
  const d=new Date(), dnes=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  let t='';
  if(dnes>PLATNOST_DO) t='POZOR: jízdní řády v aplikaci už neplatí!';
  else if(d.getDay()===0||d.getDay()===6) t='POZOR: dnes je víkend, zobrazené časy platí jen pro pracovní dny!';
  if(t){const w=document.getElementById('warn'); w.textContent=t; w.style.background='#b00020'; w.style.color='#fff';}
})();
// Umožní spuštění i bez internetu (jen na webové adrese, ne ze souboru).
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
