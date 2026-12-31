// Generated with the game. The launcher, code and audio ship as a unit.
const GAME_CACHE = "bottown-64757900eabea192";
const GAME_FILES = ["/play.html", "/bottown/combat.jpg", "/bottown/mech.svg", "/bottown/game.webmanifest", "/bottown/mech-180.png", "/bottown/mech-192.png", "/bottown/mech-512.png", "/bottown/mech-maskable.png", "/bottown/game-fdba8ba4d82d94e1.wasm", "/bottown/ui-e61918beec65b791.js", "/bottown/stream-54b2678bb05724bf.js", "/bottown/notices.txt"];
const GAME_UI = "/bottown/ui-e61918beec65b791.js";
const CACHE_NAME = "timcash-project-index-v4";
const APP_SHELL = [
  "/projects.html",
  "/README.md",
  "/offline.html",
  "/manifest.webmanifest",
  "/styles.css",
  "/favicon.ico",
  "/icons/portfolio-icon.svg",
  "/icons/apple-touch-icon.png",
  "/icons/pwa-192.png",
  "/icons/pwa-512.png",
  "/icons/pwa-maskable-512.png"
];

async function installGame() {
  const cache = await caches.open(GAME_CACHE);
  const requests = ["/", ...GAME_FILES].map(path => new Request(path, {cache:"reload"}));
  // A CDN can serve HTML from the previous release during a rollout.
  // Never replace the working offline copy with a mismatched set.
  const [landing, player] = await Promise.all([fetch(requests[0]),fetch(requests[1])]);
  const home = await landing.clone().text();
  if (!landing.ok || !home.includes('/portal/v0.4.0/install.ps1') ||
      !home.includes('/portal-wide.mp4?v=b3b642ef0725') ||
      !player.ok || !(await player.clone().text()).includes(GAME_UI)) {
    throw new Error("Waiting for the matching BOT TOWN home page");
  }
  await cache.addAll(requests.slice(2));
  await cache.put("/play.html", player);
  await cache.put("/", landing);
}

self.addEventListener("install", event => {
  event.waitUntil(installGame().then(() => self.skipWaiting()));
  // The projects index is optional on standalone game hosts.
  if (self.location.hostname === "timcash.github.io") {
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).catch(() => {}));
  }
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if ((key.startsWith("bottown-") && key !== GAME_CACHE) ||
          (key.startsWith("timcash-project-index-") && key !== CACHE_NAME)) {
        await caches.delete(key);
      }
    }
    await self.clients.claim();
  })());
});

async function play(request, key) {
  const cache = await caches.open(GAME_CACHE);
  const hit = await cache.match(key);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok && key !== "/") await cache.put(key, response.clone());
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/math-atlas/")) return;
  const home = request.mode === "navigate" && (url.pathname === "/" || url.pathname === "/index.html");
  if (home || GAME_FILES.includes(url.pathname)) {
    event.respondWith(play(request, home ? "/" : url.pathname));
    return;
  }
  // A still-open older session can request an earlier audio processor.
  if (url.pathname.startsWith("/bottown/") || request.destination === "video" || url.pathname.endsWith(".mp4")) return;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request));
    return;
  }

  event.respondWith(handleAssetRequest(request));
});

async function handleNavigation(request) {
  const cache = await caches.open(CACHE_NAME);

  try {
    const response = await fetch(request);
    if (response.ok && !["/", "/index.html"].includes(new URL(request.url).pathname)) {
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    return (await cache.match(request)) || (await cache.match("/offline.html"));
  }
}

async function handleAssetRequest(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    if (request.destination === "image") {
      return cache.match("/icons/pwa-192.png");
    }

    return Response.error();
  }
}
