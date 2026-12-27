/* flag.js — پرچم متحرک ایران در وسط هدر
   خودِ تصویر متحرک (WebP با ۱۸۷ فریم + جایگزین GIF و تصویر ثابت برای reduced-motion)
   در index.html داخل .hdr-flag قرار دارد و انیمیشن موج را خود مرورگر پخش می‌کند.
   مرکزچینی دقیق با CSS انجام می‌شود (left:50% + translate:-50% -50%).
   کار این اسکریپت فقط کوچک‌کردن خودکار پرچم است تا در نمایشگرهای باریک
   با لوگو و دکمه‌های دو طرف برخورد نکند. */
(function () {
    const hdr = document.querySelector('header'); if (!hdr) return;
    let box = hdr.querySelector('.hdr-flag');
    if (!box) {
        box = document.createElement('div'); box.className = 'hdr-flag'; box.id = 'hdrFlag';
        box.setAttribute('role', 'img'); box.setAttribute('aria-label', 'پرچم جمهوری اسلامی ایران');
        box.innerHTML = '<picture>'
            + '<source media="(prefers-reduced-motion: reduce)" srcset="assets/img/iran-flag-still.png" type="image/png">'
            + '<source srcset="assets/img/iran-flag.webp" type="image/webp">'
            + '<img src="assets/img/iran-flag.gif" alt="" width="280" height="172" draggable="false" decoding="async">'
            + '</picture>';
        hdr.appendChild(box);
    }

    function place() {
        const l = hdr.querySelector('#headerLogo, .logo'), a = hdr.querySelector('.header-actions'); if (!l || !a) return;
        const hr = hdr.getBoundingClientRect(), lr = l.getBoundingClientRect(), ar = a.getBoundingClientRect(), mid = hr.left + hr.width / 2;
        const bw = box.offsetWidth, bh = box.offsetHeight; if (!bw || !bh) return;   // اندازه‌ی بدون scale
        let leftFree = hr.left + 6, rightFree = hr.right - 6;
        [lr, ar].forEach(r => {
            if (r.right <= mid) leftFree = Math.max(leftFree, r.right);
            else if (r.left >= mid) rightFree = Math.min(rightFree, r.left);
        });
        const s = Math.max(.35, Math.min(1, (rightFree - leftFree - 10) / bw));
        box.style.setProperty('--fs', s.toFixed(3));
    }

    place();
    addEventListener('resize', place);
    addEventListener('load', place);
    addEventListener('orientationchange', place);
    if ('ResizeObserver' in window) new ResizeObserver(place).observe(hdr);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
})();
