var C="m1-v2",MAX=6048e5;
function fresh(m){var d=m&&m.headers.get("date");return m&&(!d||Date.now()-new Date(d)<MAX)?m:0}
self.addEventListener("install",function(e){e.waitUntil(self.skipWaiting())});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url),K;if(r.method!=="GET"||u.origin!==location.origin)return;K=r.mode==="navigate"?self.registration.scope:u.origin+u.pathname;
e.respondWith(new Promise(function(ok,no){function old(f){caches.match(K).then(function(m){m=fresh(m);if(m)ok(m);else if(f)no()})}var t=setTimeout(function(){old(0)},5000);
fetch(r).then(function(x){clearTimeout(t);if(x&&x.ok){var k=x.clone();caches.open(C).then(function(c){c.put(K,k)})}ok(x)}).catch(function(){clearTimeout(t);old(1)})}))});
