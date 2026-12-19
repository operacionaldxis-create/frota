/* Guarda a página do app: com sinal fraco ou sem sinal ele abre assim mesmo. Com sinal, vale sempre a versão nova. */
var C="motorista-v5",CASA=self.registration.scope;
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.add(new Request(CASA,{cache:"reload"}))}).catch(function(){}).then(function(){return self.skipWaiting()}))});
/* Versões 1 a 3 ainda falavam com o Google: se o app estiver aberto numa delas, recarrega sozinho (uma vez) para passar ao servidor. */
self.addEventListener("activate",function(e){var velha=false;e.waitUntil(caches.keys().then(function(l){velha=l.some(function(k){return /^motorista-v[123]$/.test(k)});return Promise.all(l.filter(function(k){return /^motorista-/.test(k)&&k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}).then(function(){return velha?self.clients.matchAll({type:"window"}):[]}).then(function(l){l.forEach(function(c){c.navigate(c.url).catch(function(){})})}))});
function semRede(){return new Response("Sem conexão",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}})}
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET"||r.url.indexOf(self.location.origin)!==0)return;
  if(r.mode!=="navigate"||r.url.split(/[?#]/)[0]!==CASA){e.respondWith(fetch(r).catch(function(){return caches.match(r).then(function(x){return x||semRede()})}));return}
  var rede=fetch(r).then(function(x){if(x.ok){var k=x.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(CASA,k)}))}return x});
  var demora=new Promise(function(ok){setTimeout(ok,5000)}).then(function(){return caches.match(CASA)}).then(function(x){return x||rede});
  e.respondWith(Promise.race([rede,demora]).catch(function(){return caches.match(CASA).then(function(x){return x||semRede()})}));
});
