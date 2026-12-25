/* flag.js — پرچم متحرک ایران در وسط هدر (هم‌اندازه‌ی لوگو)
   اسپرایت باکیفیت از گیف کاربر (assets/flag-sprite.webp) + ترکیب نرم فریم‌ها برای حرکت روان.
   اگر فایل اسپرایت نبود، پرچم کدی (Canvas) جایگزین می‌شود. */
(function () {
    const hdr = document.querySelector('header'); if (!hdr || document.querySelector('.hdr-flag')) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const box = document.createElement('div'); box.className = 'hdr-flag'; box.setAttribute('role', 'img'); box.setAttribute('aria-label', 'پرچم جمهوری اسلامی ایران — Flag of Iran');
    const cv = document.createElement('canvas'); box.appendChild(cv); hdr.appendChild(box);
    let BW = 97, BH = 60;                       // هم‌اندازه‌ی لوگو (ارتفاع ۶۰ پیکسل)

    function place() {
        const l = hdr.querySelector('#headerLogo, .logo'), a = hdr.querySelector('.header-actions'); if (!l || !a) return;
        const hr = hdr.getBoundingClientRect(), lr = l.getBoundingClientRect(), ar = a.getBoundingClientRect(), mid = hr.left + hr.width / 2;
        // پرچم با CSS دقیقاً در وسطِ هندسی هدر قرار می‌گیرد (left:50% + translate -50%)؛
        // اینجا فقط اندازه‌اش را طوری تنظیم می‌کنیم که با لوگو و دکمه‌های دو طرف برخورد نکند.
        let leftFree = hr.left + 6, rightFree = hr.right - 6;
        [lr, ar].forEach(r => {
            if (r.right <= mid) leftFree = Math.max(leftFree, r.right);
            else if (r.left >= mid) rightFree = Math.min(rightFree, r.left);
        });
        const s = Math.min(1, (rightFree - leftFree - 14) / BW);
        box.style.display = s < .45 ? 'none' : ''; box.style.setProperty('--fs', s.toFixed(3));
    }
    const watch = () => { place(); addEventListener('resize', place); addEventListener('load', place); if ('ResizeObserver' in window) new ResizeObserver(place).observe(hdr); };
    const D = Math.min(3, Math.max(2, devicePixelRatio || 2));

    function sprite(img) {
        const FW = 300, FH = 186, COLS = 4, N = 12, LOOP = 1.2;
        cv.width = BW * D; cv.height = BH * D; cv.style.width = BW + 'px'; cv.style.height = BH + 'px';
        const ctx = cv.getContext('2d'); ctx.imageSmoothingQuality = 'high';
        const put = (i, al, mode) => { ctx.globalAlpha = al; ctx.globalCompositeOperation = mode; ctx.drawImage(img, (i % COLS) * FW, ((i / COLS) | 0) * FH, FW, FH, 0, 0, cv.width, cv.height); };
        const draw = t => { const p = ((t / LOOP) % 1) * N, i = p | 0, f = p - i; ctx.clearRect(0, 0, cv.width, cv.height); put(i, 1 - f, 'source-over'); put((i + 1) % N, f, 'lighter'); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; };
        watch(); draw(0);
        if (reduce) return;
        let raf = 0, last = 0, t0 = performance.now();
        const loop = ts => { raf = requestAnimationFrame(loop); const lite = document.documentElement.classList.contains('t2-lite'); if (ts - last < (lite ? 40 : 16)) return; last = ts; draw((ts - t0) / 1000); };
        const run = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(loop); };
        document.addEventListener('visibilitychange', run); run();
    }

    function procedural() {
        BW = 76; BH = 52; box.classList.add('proc');
    const CW = 76, CH = 52, D = Math.min(3, Math.max(2, devicePixelRatio || 2));
    const cw = CW * D, ch = CH * D, fw = 62 * D, fh = 35 * D, x0 = 9 * D, y0 = 9 * D;
    cv.width = cw; cv.height = ch; cv.style.width = CW + 'px'; cv.style.height = CH + 'px';
    const ctx = cv.getContext('2d');

    /* ---------- بافت پرچم: سه‌رنگ + تکبیر + نشان ---------- */
    const T = document.createElement('canvas'); T.width = fw * 2; T.height = fh * 2;
    (function paint() {
        const g = T.getContext('2d'), w = T.width, h = T.height, b = h / 3;
        g.fillStyle = '#239f40'; g.fillRect(0, 0, w, b + 1);
        g.fillStyle = '#ffffff'; g.fillRect(0, b, w, b + 1);
        g.fillStyle = '#da0000'; g.fillRect(0, 2 * b, w, b);
        const n = 22, dw = w / n; g.fillStyle = '#fff';
        for (let i = 0; i < n; i++) { g.fillRect(i * dw + dw * .16, b - h * .052, dw * .68, h * .03); g.fillRect(i * dw + dw * .16, 2 * b + h * .022, dw * .68, h * .03); }
        // نشان (ساده‌شده): شمشیر میانی + چهار هلال
        g.save(); g.translate(w / 2, h / 2); const s = h / 150; g.scale(s, s);
        g.strokeStyle = '#da0000'; g.fillStyle = '#da0000'; g.lineCap = 'round'; g.lineJoin = 'round';
        g.lineWidth = 7; g.beginPath(); g.moveTo(0, -30); g.lineTo(0, 34); g.stroke();          // تیغه
        g.beginPath(); g.moveTo(0, -42); g.lineTo(5, -28); g.lineTo(-5, -28); g.closePath(); g.fill();
        g.lineWidth = 5; g.beginPath(); g.moveTo(-13, 12); g.lineTo(13, 12); g.stroke();       // دستگیره
        g.lineWidth = 8; g.beginPath(); g.arc(9, 2, 30, Math.PI * .66, Math.PI * 1.34); g.stroke();    // هلال چپ
        g.beginPath(); g.arc(-9, 2, 30, -Math.PI * .34, Math.PI * .34); g.stroke();               // هلال راست
        g.lineWidth = 6; g.beginPath(); g.arc(-12, -12, 15, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); // هلال بالا چپ
        g.beginPath(); g.arc(12, -12, 15, Math.PI * 1.05, Math.PI * 1.95); g.stroke();                  // هلال بالا راست
        g.restore();
    })();

    const colW = D;                       // هر ستون یک پیکسل CSS
    const cols = Math.floor(fw / colW), sw = T.width / cols;
    const pole = ctx.createLinearGradient(0, 0, 3 * D, 0); pole.addColorStop(0, '#9aa3b2'); pole.addColorStop(.5, '#f1f5f9'); pole.addColorStop(1, '#7b8494');

    function draw(t) {
        ctx.clearRect(0, 0, cw, ch);
        ctx.fillStyle = pole; ctx.fillRect(4 * D, 3 * D, 2.4 * D, ch - 5 * D);                       // میله
        ctx.fillStyle = '#d4a72c'; ctx.beginPath(); ctx.arc(5.2 * D, 3 * D, 2.4 * D, 0, 6.3); ctx.fill(); // سر میله
        for (let i = 0; i < cols; i++) {
            const u = i / (cols - 1), ph = u * 6.4 - t * 3.4, dy = Math.sin(ph) * (0.6 + 6.2 * u) * D + Math.sin(ph * .45 + t) * u * 1.4 * D;
            const x = x0 + i * colW, y = y0 + dy;
            ctx.drawImage(T, i * sw, 0, sw + .6, T.height, x, y, colW + .7, fh);
            const sh = Math.cos(ph) * Math.min(1, u * 1.6);
            ctx.globalCompositeOperation = 'source-atop';
            ctx.fillStyle = sh > 0 ? `rgba(255,255,255,${sh * .26})` : `rgba(0,0,0,${-sh * .34})`;
            ctx.fillRect(x, y - 1, colW + .7, fh + 2);
            ctx.globalCompositeOperation = 'source-over';
        }
    }

        watch(); draw(0.6);
        if (reduce) return;
        let last = 0, raf = 0;
        const loop = ts => { raf = requestAnimationFrame(loop); if (ts - last < 33) return; last = ts; draw(ts / 1000); };
        const run = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(loop); };
        document.addEventListener('visibilitychange', run); run();
    }

    const img = new Image(); img.onload = () => sprite(img); img.onerror = procedural; img.src = 'assets/flag-sprite.webp';
})();
