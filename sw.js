const CACHE = 'khotwa-v35';
const ASSETS = ['./', 'index.html', 'styles.css', 'app.js', 'config.js',
  'manifest.webmanifest', 'data-seed.json',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  // صور ومرفقات الجامعات الرسمية، حتى تظهر للطالب حتى دون اتصال
  'images/baghdad/almarifa-analyses-poster.jpg', 'images/baghdad/baghdad-science-microbiology-table.jpg',
  'images/baghdad/iraqi-medicine-microbiology.jpg', 'images/baghdad/karkh-microbiology-subjects.jpg',
  'images/baghdad/mtu-analyses-subjects.jpg', 'images/baghdad/nahrain-biotech-table.jpg',
  'images/baghdad/nahrain-medicine-microbiology.jpg', 'images/najaf/furat-analyses-course-poster.jpg',
  'images/najaf/furat-analyses-subjects.jpg', 'images/najaf/furat-nano-about.jpg',
  'images/najaf/furat-nano-backgrounds-subjects.jpg', 'images/najaf/jaber-medicine-plan.jpg',
  'images/najaf/kufa-pharmacy-backgrounds.jpg', 'images/najaf/kufa-pharmacy-sources-1.jpg',
  'images/najaf/kufa-pharmacy-sources-2.jpg', 'images/najaf/kufa-science-analyses-subjects.jpg',
  'images/najaf/kufa-science-microbiology-subjects.jpg', 'images/najaf/najaf-guide-cover.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.hostname.endsWith('.supabase.co')) {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }
  // الشبكة أولاً لملفات التطبيق حتى تصل التحديثات فوراً، والكاش احتياط دون اتصال
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match('index.html')))
  );
});
