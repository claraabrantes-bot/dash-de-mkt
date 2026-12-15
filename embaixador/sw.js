/* Service worker mínimo: deixa o portal instalável no Android.
   Não guarda nada em cache (dados pessoais nunca ficam salvos no aparelho). */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
