/* Service worker do portfólio Kamilla Emilia.
   Páginas: rede primeiro, cópia guardada se cair; sem rede e sem cópia, mostra /offline.
   Arquivos estáticos (JS, CSS, fontes, imagens): cópia guardada primeiro. */
const VERSAO = "ke-v2"; // v2: imagens novas em alta (dez/2026)
const ESTATICO = `${VERSAO}-estatico`;
const PAGINAS = `${VERSAO}-paginas`;
const PRE = ["/", "/offline", "/icon-192.png", "/img/logo-escuro.svg", "/img/mil.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(PAGINAS).then((c) => c.addAll(PRE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => !k.startsWith(VERSAO)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copia = res.clone();
          caches.open(PAGINAS).then((c) => c.put(req, copia));
          return res;
        })
        .catch(async () => (await caches.match(req)) || (await caches.match("/offline"))),
    );
    return;
  }

  const estatico = url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/_next/image") ||
    /\.(?:webp|jpg|jpeg|png|svg|woff2?|css|js)$/.test(url.pathname);
  if (estatico) {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) {
          const copia = res.clone();
          caches.open(ESTATICO).then((c) => c.put(req, copia));
        }
        return res;
      })),
    );
  }
});
