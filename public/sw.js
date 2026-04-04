// PicoLingo Service Worker
// Caches the app shell for fast loads; always fetches API calls from network.

const CACHE = 'picolingo-v1'

const APP_SHELL = [
  '/',
  '/wordbook',
  '/manifest.json',
  '/icon.svg',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(APP_SHELL))
  )
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  )
  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Always go network-first for API routes
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(fetch(request))
    return
  }

  // Network-first for navigations (so updates are picked up)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() => caches.match('/'))
    )
    return
  }

  // Cache-first for everything else (static assets, fonts, etc.)
  event.respondWith(
    caches.match(request).then((cached) => cached ?? fetch(request))
  )
})
