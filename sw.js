/* ============================================================
   sw.js — Service Worker برای حالت آفلاین (PWA)
   استراتژی: فایل‌های خودِ سایت → «اول کش، همزمان به‌روزرسانی در پس‌زمینه»
   (کاربر هم آفلاین کار می‌کند و هم نسخه‌ی جدید را از بازدید بعدی می‌گیرد)
   ============================================================ */

const CACHE_NAME = 'abzarak-v23';          // با هر انتشار بزرگ این عدد را زیاد کنید
const CDN_CACHE = 'abzarak-cdn-v1';

const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './manifest.json',
    './css/style.css',
    './css/fx.css',
    './js/ui/fx.js',
    './css/plus.css',
    './css/theme2.css',
    './js/ui/theme2.js',
    './js/ui/plus.js',
    './js/core/config.js',
    './js/core/utils.js',
    './js/core/calendar.js',
    './js/tools/tools.js',
    './js/tools/tools2.js',
    './js/core/events-data.js',
    './js/tools/tools4.js',
    './js/core/content.js',
    './js/tools/tools5.js',
    './js/tools/tools6.js',
    './js/vendor/pdf-lib.min.js',
    './js/vendor/qrcode.min.js',
    './css/extra.css',
    './css/flag.css',
    './js/ui/flag.js',
    './assets/img/iran-flag.webp',
    './assets/img/iran-flag.gif',
    './assets/img/iran-flag-still.png',
    './robots.txt',
    './sitemap.xml',
    './js/core/money.js',
    './js/core/router.js',
    './assets/img/logo.svg',
    './assets/img/icon-192.png',
    './assets/img/icon-512.png',
    './t/age.html',
    './t/birthday.html',
    './t/bmi.html',
    './t/breath.html',
    './t/calc.html',
    './t/calendar.html',
    './t/color.html',
    './t/cooking.html',
    './t/dateadd.html',
    './t/dateconvert.html',
    './t/datediff.html',
    './t/electric.html',
    './t/encode.html',
    './t/gpa.html',
    './t/hash.html',
    './t/homeloan.html',
    './t/idcheck.html',
    './t/img-compress.html',
    './t/img-pdf.html',
    './t/img-resize.html',
    './t/interest.html',
    './t/json.html',
    './t/loan.html',
    './t/numwords.html',
    './t/password.html',
    './t/pdf.html',
    './t/percent.html',
    './t/qrcode.html',
    './t/speed.html',
    './t/tdee.html',
    './t/textdiff.html',
    './t/textfix.html',
    './t/timer.html',
    './t/tts.html',
    './t/unit.html',
    './t/varinterest.html',
    './t/vat.html',
    './t/water.html',
    './t/wheel.html',
    './t/word.html',
    './t/workdays.html',
    './t/worldclock.html',
    './c/date.html',
    './c/financial.html',
    './c/fun.html',
    './c/health.html',
    './c/text.html',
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
