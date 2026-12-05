const V='kanz-shell-v6',S=['./','index.html','data.json','manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(S)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf('kanz-shell')===0&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  if(u.pathname.indexOf('/__kanz__/')===0)return;
  const net=()=>fetch(e.request).then(r=>{if(r&&r.ok&&e.request.method==='GET'){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}));
  if(e.request.mode==='navigate'||u.pathname.slice(-9)==='data.json'){e.respondWith(net());return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||net()));
});
