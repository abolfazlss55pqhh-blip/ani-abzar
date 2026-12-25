/* ============================================================
   sw.js — Service Worker برای حالت آفلاین (PWA)
   استراتژی: فایل‌های خودِ سایت → «اول کش، همزمان به‌روزرسانی در پس‌زمینه»
   (کاربر هم آفلاین کار می‌کند و هم نسخه‌ی جدید را از بازدید بعدی می‌گیرد)
   ============================================================ */

const CACHE_NAME = 'abzarak-v19';          // با هر انتشار بزرگ این عدد را زیاد کنید
const CDN_CACHE = 'abzarak-cdn-v1';

const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './manifest.json',
    './css/style.css',
    './css/fx.css',
    './js/fx.js',
    './css/plus.css',
    './css/theme2.css',
    './js/theme2.js',
    './js/plus.js',
    './js/config.js',
    './js/utils.js',
    './js/calendar.js',
    './js/tools.js',
    './js/tools2.js',
    './js/events-data.js',
    './js/tools4.js',
    './js/content.js',
    './js/tools5.js',
    './js/tools6.js',
    './js/vendor/pdf-lib.min.js',
    './css/extra.css',
    './css/flag.css',
    './js/flag.js',
    './assets/iran-flag.webp',
    './assets/iran-flag.gif',
    './assets/iran-flag-still.png',
    './robots.txt',
    './sitemap.xml',
    './js/money.js',
    './js/router.js',
    './logo.svg',
    './icon-192.png',
    './icon-512.png'
];

// نصب: هر فایل جدا کش می‌شود تا اگر یکی پیدا نشد، کل نصب خراب نشود
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => Promise.allSettled(ASSETS_TO_CACHE.map((url) => cache.add(url))))
            .then(() => self.skipWaiting())
    );
});

// فعال‌سازی: پاک کردن کش‌های قدیمی
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((names) => Promise.all(
                names.filter((n) => n !== CACHE_NAME && n !== CDN_CACHE).map((n) => caches.delete(n))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);

    // کتابخانه‌ی QR از CDN: اول شبکه، اگر نبود از کش (تا آفلاین هم کار کند)
    if (url.hostname === 'cdn.jsdelivr.net') {
        event.respondWith(
            fetch(req).then((res) => {
                if (res && (res.ok || res.type === 'opaque')) {
                    const copy = res.clone();
                    caches.open(CDN_CACHE).then((c) => c.put(req, copy));
                }
                return res;
            }).catch(() => caches.match(req))
        );
        return;
    }

    // فونت‌های گوگل و سایر دامنه‌ها دست نمی‌خورد
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        caches.open(CACHE_NAME).then((cache) =>
            cache.match(req, { ignoreSearch: true }).then((cached) => {
                const network = fetch(req).then((res) => {
                    if (res && res.status === 200) cache.put(req, res.clone());
                    return res;
                }).catch(() => null);

                if (cached) { event.waitUntil(network); return cached; }
                return network.then((res) => {
                    if (res) return res;
                    if (req.mode === 'navigate') return cache.match('./index.html');
                    return Response.error();
                });
            })
        )
    );
});
