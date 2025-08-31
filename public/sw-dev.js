// Service Worker simples para desenvolvimento
// Em produção, o next-pwa gerará automaticamente o sw.js

const CACHE_NAME = 'organizador-dev-v1';

self.addEventListener('install', (event) => {
  console.log('Service Worker instalado (dev)');
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker ativado (dev)');
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Em desenvolvimento, apenas deixar passar sem cache
  event.respondWith(fetch(event.request));
});
