/* fx.js — افکت‌های تعاملی (فقط ظاهر؛ منطق ابزارها را تغییر نمی‌دهد) */
(function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // شفق متحرک و نوار پیشرفت
    const aur = document.createElement('div'); aur.className = 'fx-aurora'; aur.innerHTML = '<i></i><i></i><i></i>';
    const bar = document.createElement('div'); bar.className = 'fx-progress';
    document.body.prepend(aur, bar);
    let tick = false;
    window.addEventListener('scroll', () => {
        if (tick) return; tick = true;
        requestAnimationFrame(() => {
            const h = document.documentElement.scrollHeight - innerHeight;
            bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
            tick = false;
        });
    }, { passive: true });

    // ایندکس انیمیشن ورود برای کارت‌ها (با هر بار رندر دوباره)
    const stamp = grid => grid.querySelectorAll('.tool-card').forEach((c, i) => c.style.setProperty('--i', Math.min(i, 14)));
    const watch = () => document.querySelectorAll('.tools-grid').forEach(g => {
        stamp(g);
        if (!g._fx) { g._fx = new MutationObserver(() => stamp(g)); g._fx.observe(g, { childList: true }); }
    });
    watch(); setTimeout(watch, 300);

    // کارت سه‌بعدی + نور دنبال‌کننده‌ی ماوس (فقط ماوس، نه لمس)
    if (!reduce) {
        let cur = null;
        document.addEventListener('pointermove', e => {
            if (e.pointerType !== 'mouse') return;
            const card = e.target.closest && e.target.closest('.tool-card');
            if (cur && cur !== card) { cur.classList.remove('fx-hover'); cur.style.removeProperty('--rx'); cur.style.removeProperty('--ry'); }
            cur = card;
            if (!card) return;
            const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
            card.classList.add('fx-hover');
            card.style.setProperty('--mx', x * 100 + '%'); card.style.setProperty('--my', y * 100 + '%');
            card.style.setProperty('--ry', (x - .5) * 14 + 'deg'); card.style.setProperty('--rx', (.5 - y) * 14 + 'deg');
        }, { passive: true });
        document.addEventListener('pointerleave', () => { if (cur) cur.classList.remove('fx-hover'); }, true);
    }

    // موج (ripple) روی دکمه‌ها
    document.addEventListener('pointerdown', e => {
        const b = e.target.closest && e.target.closest('.action-btn, .category-btn, .calc-btn, .copy-btn');
        if (!b || reduce) return;
        const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height);
        const s = document.createElement('span'); s.className = 'fx-ripple';
        s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
        b.appendChild(s); setTimeout(() => s.remove(), 650);
    });

    // چرخش دکمه‌ی تم/زبان
    document.addEventListener('click', e => {
        const b = e.target.closest && e.target.closest('.icon-btn');
        if (!b) return; b.classList.add('spin'); setTimeout(() => b.classList.remove('spin'), 500);
    });
})();
