/* Búnaður – flýtileið. Geymir ekkert og breytir engu; er aðeins til svo vafrinn bjóði „Setja upp“. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
