// Ukládá soubory aplikace do telefonu, aby fungovala i bez internetu.
// Nejdřív zkusí stáhnout novou verzi, uloženou použije jen když to nejde.
const CACHE='mhd-v1';
const FILES=['./','index.html','styl.css','data.js','aplikace.js','manifest.webmanifest','ikony/ikona-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
    if(r.ok){const copy=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy));}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
