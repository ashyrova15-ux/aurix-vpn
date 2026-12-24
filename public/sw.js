// AURIX: сайт открывается без интернета, а обновления подхватываются сразу
const CACHE='aurix-v16';
const SHELL=['./','./app.js','./config.js','./sky.js','./owner.js','./manifest.webmanifest','./icons/icon-192.png','./icons/mark.png','./icons/wordmark.svg','./icons/favicon-32.png','./fonts/manrope-cyrillic.woff2','./fonts/manrope-latin.woff2','./fonts/unbounded-cyrillic.woff2','./fonts/unbounded-latin.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||/\/app\//.test(r.url))return;
  const still=/\/(icons|fonts)\//.test(r.url);
  const net=()=>fetch(r).then(x=>{if(x.ok&&x.type==='basic'&&!x.redirected){const c=x.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put(r,c)))}return x});
  if(still)e.respondWith(caches.match(r).then(x=>x||net()));
  else e.respondWith(net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('./'):Response.error()))));
});
