// Service worker: chơi được khi mất mạng (chỉ dùng cho bản web)
const CACHE = 'sieusao-v1'
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './index.html', './manifest.webmanifest'])).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return
  if (req.headers.has('range')) return // nhạc phát theo đoạn: để trình duyệt tự xử lý
  if (req.mode === 'navigate') {
    // Trang: ưu tiên mạng để luôn có bản mới
    e.respondWith(fetch(req).then((r) => { caches.open(CACHE).then((c) => c.put('./index.html', r.clone())); return r }).catch(() => caches.match('./index.html')))
    return
  }
  // Hình, nhạc, mã nguồn: ưu tiên bộ nhớ đệm
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => {
    if (r.ok && r.status === 200) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)) }
    return r
  })))
})
