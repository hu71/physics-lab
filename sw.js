// フィジクス・ラボ：電波がなくても開けるようにするしくみ（サービスワーカー）
// ページ本体（index.html）は「まずネット、だめなら保存した版」。それ以外のファイルは「保存した版を先に使う」。
const CACHE = "physics-lab-20261226124438";   // deploy.py が版ごとの名前に書きかえる
// 遊ぶのに要るファイル（本体のプログラム・見た目）。deploy.py が版ごとに書き入れる（2026-12-04：CPU対戦をオフラインでも）
const PRECACHE = ["./assets/cards-page-20261226124438.css", "./assets/cards-page-20261226124438.js", "./assets/chemistry-20261226124438.css", "./assets/chemistry-20261226124438.js", "./assets/cpu-20261226124438.js", "./assets/data-chemistry-20261226124438.js", "./assets/data-physics-cards-20261226124438.js", "./assets/echem-20261226124438.js", "./assets/echem-ui-20261226124438.js", "./assets/fields-20261226124438.js", "./assets/inorg-20261226124438.js", "./assets/inorg-ui-20261226124438.js", "./assets/kinetics-20261226124438.js", "./assets/kinetics-ui-20261226124438.js", "./assets/lab-20261226124438.js", "./assets/main-20261226124438.css", "./assets/main-20261226124438.js", "./assets/music-20261226124438.js", "./assets/net-20261226124438.js", "./assets/physics-20261226124438.js", "./assets/preload-20261226124438.css", "./assets/preload-20261226124438.js", "./assets/rules-20261226124438.js", "./assets/sounds-20261226124438.js", "./assets/sugar-20261226124438.js", "./assets/sugar-art-20261226124438.js", "./assets/sugar-core-20261226124438.js", "./assets/sugar-ui-20261226124438.js", "./assets/view-20261226124438.css", "./assets/view-20261226124438.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192-v4.png", ...PRECACHE])));
  self.skipWaiting();
});

// 古い版を消す。文字の形（フォント）はファイル名が同じなら中身も同じなので、新しい版へ引きつぐ（オフラインでも同じ文字で出るように）
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keep = await caches.open(CACHE);
    for (const k of await caches.keys()) {
      if (k === CACHE) continue;
      try {
        const old = await caches.open(k);
        for (const req of await old.keys()) {
          if (!/\.woff2?$/.test(new URL(req.url).pathname) || (await keep.match(req))) continue;
          const res = await old.match(req);
          if (res) await keep.put(req, res);
        }
      } catch { /* 引きつげなくても、使うときにまた読みこむ */ }
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // オンライン対戦の通信は保存しない
  // アイコンと manifest は、いつもネットから（古いアイコンが出つづけないように。2026-12-03）
  if (/\/icons\/|manifest\.webmanifest|favicon/.test(url.pathname)) {
    e.respondWith(fetch(req).catch(() => caches.match(req)));
    return;
  }
  if (req.mode === "navigate") {
    // まずネット。ただし電波が弱くて3秒たっても返ってこなければ、保存した版で開く（2026-12-04：オフラインで開けないときがあった）
    e.respondWith((async () => {
      const net = fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)); return res; });
      const saved = await caches.match("./index.html");
      if (!saved) return net;
      const slow = new Promise((r) => setTimeout(() => r(null), 3000));
      try { return (await Promise.race([net, slow])) || saved; } catch { return saved; }
    })());
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
