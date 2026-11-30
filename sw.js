const PREFIX = 'lingoquest-'+new URL(self.registration.scope).pathname+'@';
const CACHE = PREFIX+'8.1.0';
const ASSETS = [
  "./index.html",
  "./manifest.webmanifest",
  "./app.css?v=8.1.0",
  "./sprakbank.js?v=8.1.0",
  "./curriculum.js?v=8.1.0",
  "./legacy.js?v=8.1.0",
  "./app.js?v=8.1.0",
  "./extras.js?v=8.1.0",
  "./professional.js?v=8.1.0",
  "./dialogue.js?v=8.1.0",
  "./training.js?v=8.1.0",
  "./grafikk/icon-192.png",
  "./grafikk/icon-512.png",
  "./grafikk/magic-1.webp",
  "./grafikk/magic-2.webp",
  "./grafikk/magic-3.webp",
  "./grafikk/magic-4.webp",
  "./grafikk/magic-5.webp",
  "./grafikk/magic-6.webp",
  "./grafikk/magic-7.webp",
  "./grafikk/magic-8.webp",
  "./grafikk/magic-9.webp",
  "./grafikk/magic.jpg",
  "./grafikk/real-1.webp",
  "./grafikk/real-2.webp",
  "./grafikk/real-3.webp",
  "./grafikk/real-4.webp",
  "./grafikk/real-5.webp",
  "./grafikk/real-6.webp",
  "./grafikk/real-7.webp",
  "./grafikk/real-8.webp",
  "./grafikk/real-9.webp",
  "./grafikk/real.jpg",
  "./grafikk/sprites/astrolabe.webp",
  "./grafikk/sprites/astronaut.webp",
  "./grafikk/sprites/bear.webp",
  "./grafikk/sprites/butterfly.webp",
  "./grafikk/sprites/cape.webp",
  "./grafikk/sprites/cat.webp",
  "./grafikk/sprites/chest.webp",
  "./grafikk/sprites/circlet.webp",
  "./grafikk/sprites/compass.webp",
  "./grafikk/sprites/copper-bird.webp",
  "./grafikk/sprites/crown.webp",
  "./grafikk/sprites/dog.webp",
  "./grafikk/sprites/dragon.webp",
  "./grafikk/sprites/egg.webp",
  "./grafikk/sprites/emerald.webp",
  "./grafikk/sprites/feather.webp",
  "./grafikk/sprites/fox.webp",
  "./grafikk/sprites/frog.webp",
  "./grafikk/sprites/hat.webp",
  "./grafikk/sprites/horse.webp",
  "./grafikk/sprites/lantern.webp",
  "./grafikk/sprites/moon.webp",
  "./grafikk/sprites/owl.webp",
  "./grafikk/sprites/pack.webp",
  "./grafikk/sprites/panda.webp",
  "./grafikk/sprites/peacock.webp",
  "./grafikk/sprites/penguin.webp",
  "./grafikk/sprites/rabbit.webp",
  "./grafikk/sprites/ruby.webp",
  "./grafikk/sprites/seal.webp",
  "./grafikk/sprites/snow-cat.webp",
  "./grafikk/sprites/squirrel.webp",
  "./grafikk/sprites/star-cloak.webp",
  "./grafikk/sprites/stardust.webp",
  "./grafikk/sprites/unicorn.webp",
  "./grafikk/sprites/vase.webp",
  "./grafikk/sprites/wizard.webp",
  "./grafikk/sprites/wolf.webp"
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(PREFIX) && key!==CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request=event.request;
  const url=new URL(request.url);
  if (request.method!=='GET'||url.origin!==location.origin||!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const scope=new URL(self.registration.scope);
    if (request.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===scope.pathname+'index.html')) {
      return await cache.match('./index.html') || fetch(request);
    }
    return await cache.match(request)||fetch(request);
  }));
});
