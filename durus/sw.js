/* الدروس الدينية — offline shell. Only touches its own caches. */
var CACHE='durus-shell-v1';
var SHELL=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('durus-shell-')===0&&x!==CACHE}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var u=new URL(req.url);
  if(u.origin!==location.origin)return;
  if(u.pathname.indexOf('/durus-audio/')>-1)return;
  e.respondWith(fetch(req).then(function(r){
    if(r&&r.ok){var cp=r.clone();caches.open(CACHE).then(function(c){c.put(req,cp)})}
    return r;
  }).catch(function(){return caches.match(req).then(function(r){return r||caches.match('./index.html')})}));
});
