// Vynl moved to /vynl/. This replaces the worker that earlier visits installed here, then removes itself.
// Caches are shared with the new address, so they are left for its own worker to tidy.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister()));
