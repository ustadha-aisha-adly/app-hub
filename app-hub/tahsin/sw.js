var C = 'tahsin-v1';
self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(function(c){ return c.addAll(['./','./index.html','./manifest.webmanifest']).catch(function(){}) }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k!==C && k.indexOf('tahsin-')===0 }).map(function(k){ return caches.delete(k) }));
  }).then(function(){ return self.clients.claim() }));
});
self.addEventListener('fetch', function(e){
  if(e.request.method!=='GET') return;
  var u = new URL(e.request.url);
  if(u.origin!==location.origin) return;
  var isAsset = u.pathname.indexOf('/pages/')>-1 || /\.pdf$/.test(u.pathname);
  if(isAsset){
    e.respondWith(caches.open(C).then(function(c){
      return c.match(e.request,{ignoreSearch:true}).then(function(hit){
        if(hit) return hit;
        return fetch(e.request).then(function(r){ if(r && r.ok) c.put(e.request, r.clone()); return r });
      });
    }));
    return;
  }
  e.respondWith(fetch(e.request,{cache:'no-store'}).then(function(r){
    if(r && r.ok){ var cp=r.clone(); caches.open(C).then(function(c){ c.put(e.request, cp) }) }
    return r;
  }).catch(function(){ return caches.match(e.request,{ignoreSearch:true}).then(function(r){ return r || caches.match('./index.html') }) }));
});
