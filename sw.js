const CACHE_NAME = "caminho-de-maria-shell-v41";
const CORE_SHELL = ["/", "/index.html", "/manifest.webmanifest", "/js/push-session.js", "/js/date-utils.js", "/js/spiritual-content.js", "/js/rosary-builder.js", "/js/mary-path-reflections.js", "/js/sanctuary-moments.js", "/js/bible-study.js", "/js/digital-library.js"];
const OPTIONAL_SHELL = ["/icons/apple-touch-icon.png", "/icons/C8CD4F5F-C6F7-4767-BFED-17647E2EC7BD.png", "/icons/maria-emblema.png", "/icons/capa-joao-cla-dias.jpg"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // A aplicação só depende dos documentos essenciais para concluir a instalação.
    await cache.addAll(CORE_SHELL);
    // Imagens são recursos opcionais: uma falha não deve impedir a instalação da PWA.
    await Promise.all(OPTIONAL_SHELL.map(async path => {
      try {
        await cache.add(path);
      } catch (error) {
        console.warn("Não foi possível guardar um recurso opcional em cache:", path, error);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("caminho-de-maria-shell-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put("/index.html", response.clone());
        }
        return response;
      } catch (_) {
        return (await caches.match("/index.html")) || (await caches.match("/"));
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === "basic") {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      return cached || Response.error();
    }
  })());
});

self.addEventListener("push", event => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; }
  catch (_) { payload = { body: event.data ? event.data.text() : "" }; }
  const title = payload.title || "Caminho de Maria";
  const options = {
    body: payload.body || "Se te for possível, reserva um instante de oração. Sem pressa.",
    icon: "/icons/apple-touch-icon.png?v=6",
    badge: "/icons/apple-touch-icon.png?v=6",
    tag: payload.tag || "caminho-maria-prayer",
    renotify: false,
    data: { url: payload.url || "/" }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data && event.notification.data.url || "/", self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if (client.url === target && "focus" in client) return client.focus();
    }
    if (self.clients.openWindow) return self.clients.openWindow(target);
  })());
});
