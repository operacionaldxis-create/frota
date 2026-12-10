var C="motorista-v2";
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).catch(function(){return caches.match(e.request).then(function(r){return r||new Response("Sem conexão",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}})})}));
});
