self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(w=>w.length?w[0].focus():clients.openWindow('./')))});
self.addEventListener('push',e=>{const d=e.data?e.data.json():{};e.waitUntil(self.registration.showNotification(d.title||'PIPNEX alert',{body:d.body,tag:d.tag,icon:'icon-192.png'}))});
// pass-through: some browsers only offer Install when the worker handles fetch
self.addEventListener('fetch',()=>{});
