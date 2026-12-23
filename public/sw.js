const CACHE_PREFIX = "florcar-pwa-";
const CACHE_NAME = `${CACHE_PREFIX}v3`;
const EXTERNAL_IMAGE_PATHS = new Set([
  "/photo-1717117915754-02f161b861e4",
  "/photo-1586528116311-ad8dd3c8310d",
  "/photo-1695222833131-54ee679ae8e5",
]);
const PUBLIC_ROUTES = [
  "/",
  "/cotizar",
  "/contacto",
  "/empresa",
  "/privacidad",
  "/servicios",
  "/servicios/fletes",
  "/servicios/transporte-de-carga",
];
const CORE_ASSETS = [
  "/offline.html",
  "/florcar-theme-init.js",
  "/manifest.webmanifest",
  "/favicon.ico",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/maskable-192.png",
  "/icons/maskable-512.png",
  "/icons/apple-touch-icon.png",
];

function isPublicImageSource(pathname) {
  if (pathname === "/florcar-logo.jpeg" || pathname.startsWith("/vehiculos/")) {
    return true;
  }

  return [...EXTERNAL_IMAGE_PATHS].some((imagePath) => {
    const prefix = `https://images.unsplash.com${imagePath}`;
    return pathname === prefix || pathname.startsWith(`${prefix}?`);
  });
}

function getSafeImageSource(url) {
  if (url.pathname !== "/_next/image") return null;
  const source = url.searchParams.get("url");
  if (!source) return null;
  if (source.startsWith("/") && !source.startsWith("//")) {
    return isPublicImageSource(source) ? source : null;
  }
  return isPublicImageSource(source) ? source : null;
}

async function cacheDiscoveredAssets(cache, urls) {
  const results = await Promise.all(
    [...urls].map(async (url) => {
      try {
        const response = await fetch(url, { cache: "no-store" });
        const canCacheOpaqueImage =
          response.type === "opaque" && isPublicImageSource(url);
        if (
          (!response.ok && !canCacheOpaqueImage) ||
          !["basic", "cors", "opaque"].includes(response.type)
        ) {
          throw new Error(`HTTP ${response.status} al guardar ${url}`);
        }
        await cache.put(url, response);
        return null;
      } catch (error) {
        return error;
      }
    }),
  );

  results.forEach((error) => {
    if (error) {
      console.warn("No se pudo precargar un recurso público de Florcar.", error);
    }
  });
}

async function precacheApp() {
  const cache = await caches.open(CACHE_NAME);
  const discoveredAssets = new Set(CORE_ASSETS);
  const routeResults = await Promise.all(
    PUBLIC_ROUTES.map(async (path) => {
      try {
        const response = await fetch(path, { cache: "no-store" });
        if (!response.ok || response.type !== "basic") {
          throw new Error(`HTTP ${response.status} al guardar ${path}`);
        }
        const html = await response.clone().text();
        await cache.put(path, response);

        const attributePattern = /(?:src|href)=["']([^"']+)["']/gi;
        let match;
        while ((match = attributePattern.exec(html)) !== null) {
          const assetUrl = new URL(match[1], self.location.origin);
          if (assetUrl.origin !== self.location.origin) {
            if (isPublicImageSource(assetUrl.href)) {
              discoveredAssets.add(assetUrl.href);
            }
            continue;
          }
          if (assetUrl.pathname.startsWith("/_next/static/")) {
            discoveredAssets.add(assetUrl.href);
          } else if (assetUrl.pathname === "/_next/image") {
            const source = getSafeImageSource(assetUrl);
            if (source) {
              discoveredAssets.add(assetUrl.href);
              if (source.startsWith("/")) discoveredAssets.add(source);
            }
          } else if (
            assetUrl.pathname.startsWith("/icons/") ||
            assetUrl.pathname === "/florcar-logo.jpeg" ||
            assetUrl.pathname.startsWith("/vehiculos/")
          ) {
            discoveredAssets.add(assetUrl.href);
          }
        }

        const imagePattern = /["'](\/_next\/image\?[^"']+)["']/g;
        while ((match = imagePattern.exec(html)) !== null) {
          const imageUrl = new URL(
            match[1].replace(/&amp;/g, "&"),
            self.location.origin,
          );
          if (getSafeImageSource(imageUrl)) discoveredAssets.add(imageUrl.href);
        }
        return null;
      } catch (error) {
        return error;
      }
    }),
  );

  routeResults.forEach((error, index) => {
    if (error) {
      console.warn(
        `No se pudo precargar la página pública ${PUBLIC_ROUTES[index]}.`,
        error,
      );
    }
  });

  await cacheDiscoveredAssets(cache, discoveredAssets);
}

self.addEventListener("install", (event) => {
  event.waitUntil(precacheApp());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok && response.type === "basic") {
    await cache.put(request, response.clone());
  }
  return response;
}

async function networkFirst(request) {
  const url = new URL(request.url);
  try {
    const response = await fetch(request);
    const cacheControl = response.headers.get("cache-control") || "";
    const sameOrigin = url.origin === self.location.origin;
    const cacheableResponse =
      (sameOrigin && response.ok && response.type === "basic") ||
      (!sameOrigin &&
        isPublicImageSource(url.href) &&
        (response.type === "cors" || response.type === "opaque"));
    if (
      cacheableResponse &&
      !url.search &&
      !/(?:private|no-store)/i.test(cacheControl) &&
      PUBLIC_ROUTES.includes(url.pathname)
    ) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(url.pathname, response.clone());
    } else if (
      cacheableResponse &&
      !/(?:private|no-store)/i.test(cacheControl) &&
      (isPublicImageSource(sameOrigin ? url.pathname : url.href) ||
        url.pathname.startsWith("/icons/") ||
        url.pathname === "/favicon.ico" ||
        url.pathname === "/manifest.webmanifest" ||
        url.pathname === "/offline.html" ||
        url.pathname === "/florcar-theme-init.js" ||
        getSafeImageSource(url))
    ) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;

    const imageSource = getSafeImageSource(url);
    if (imageSource) {
      const image = await cache.match(imageSource);
      if (image) return image;
    }

    if (url.origin !== self.location.origin) return Response.error();

    const page = await cache.match(url.pathname);
    if (page && PUBLIC_ROUTES.includes(url.pathname)) return page;
    return (await cache.match("/offline.html")) || Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    if (isPublicImageSource(url.href)) event.respondWith(networkFirst(request));
    return;
  }

  if (url.pathname.startsWith("/api/")) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
    return;
  }

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (
    isPublicImageSource(url.pathname) ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/favicon.ico" ||
    url.pathname === "/manifest.webmanifest" ||
    url.pathname === "/offline.html" ||
    url.pathname === "/florcar-theme-init.js" ||
    getSafeImageSource(url)
  ) {
    event.respondWith(networkFirst(request));
  }
});
