/* theme2.js — ذرات شناور، ورود با اسکرول، کارت‌های زنده و صفحه‌ی ابزار بازطراحی‌شده */
(function () {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fa = () => AppState.lang === 'fa', L = (a, b) => fa() ? a : b, $ = id => document.getElementById(id);
    const loc = () => fa() ? 'fa-IR' : 'en-US';

    // پیش‌فرض: تم روشن برای بازدیدکننده‌ی جدید (قبل از اجرای Router.init)
    if (Store.get('theme', '__') === '__') AppState.theme = 'light';

    /* ---------- حالت سبک (خودکار برای دستگاه ضعیف + کلید دستی) ---------- */
    const root = document.documentElement;
    const weak = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    const stored = Store.get('lite', '__');
    if (reduce || (stored === '__' ? weak : stored === '1')) root.classList.add('t2-lite');
    const lite = () => root.classList.contains('t2-lite');

    /* ---------- ذرات شناور (سبک: اسپرایت از پیش ساخته‌شده، بدون shadowBlur، ۳۰ فریم) ---------- */
    const cv = document.createElement('canvas'); cv.className = 't2-canvas'; document.body.appendChild(cv);
    const cx = cv.getContext('2d'), pal = ['#8b5cf6', '#3b82f6', '#06b6d4', '#ec4899', '#f59e0b'];
    const sprites = pal.map(c => { const s = document.createElement('canvas'); s.width = s.height = 32; const g = s.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, c); r.addColorStop(.35, c); r.addColorStop(1, 'transparent'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); return s; });
    let W = 0, H = 0, P = [], mx = -999, my = -999, raf = 0, last = 0;
    const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
    const make = () => ({ x: Math.random() * W, y: Math.random() * H, r: 4 + Math.random() * 7, s: .15 + Math.random() * .4, a: Math.random() * 6.28, i: (Math.random() * pal.length) | 0, t: Math.random() * 6.28 });
    function start() {
        cancelAnimationFrame(raf); if (lite() || document.hidden) { cx.clearRect(0, 0, W, H); return; }
        size(); P = Array.from({ length: Math.min(34, Math.round(innerWidth / 18)) }, make); raf = requestAnimationFrame(frame);
    }
    function frame(ts) {
        raf = requestAnimationFrame(frame);
        if (ts - last < 33) return; last = ts;
        cx.clearRect(0, 0, W, H); const light = document.body.classList.contains('light-mode');
        for (const p of P) {
            p.y -= p.s; p.t += .03; p.x += Math.sin(p.t + p.a) * .4;
            const dx = p.x - mx, dy = p.y - my;
            if (dx * dx + dy * dy < 12100) { const d = Math.hypot(dx, dy) || 1; p.x += dx / d * 1.6; p.y += dy / d * 1.6; }
            if (p.y < -12) { p.y = H + 12; p.x = Math.random() * W; }
            cx.globalAlpha = (light ? .38 : .5) * (.55 + .45 * Math.sin(p.t * 2));
            cx.drawImage(sprites[p.i], p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        }
    }
    addEventListener('resize', () => { clearTimeout(start.t); start.t = setTimeout(start, 250); });
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    document.addEventListener('visibilitychange', start);
    start();
    window.T2 = { start, toggleLite() { root.classList.toggle('t2-lite'); Store.set('lite', lite() ? '1' : '0'); start(); const b = document.getElementById('liteToggle'); if (b) b.classList.toggle('on', lite()); } };
    const ha = document.querySelector('.header-actions');
    if (ha && !document.getElementById('liteToggle')) { const b = document.createElement('button'); b.className = 'icon-btn' + (lite() ? ' on' : ''); b.id = 'liteToggle'; b.textContent = '⚡'; b.title = 'حالت سبک (کاهش انیمیشن‌ها)'; b.setAttribute('aria-label', 'حالت سبک'); b.onclick = () => T2.toggleLite(); ha.prepend(b); }

    /* ---------- ورود با اسکرول ---------- */
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        e.target.classList.add('t2-in'); setTimeout(() => e.target.style.removeProperty('--d'), 1400);
    }), { threshold: .12, rootMargin: '0px 0px -30px 0px' }) : null;
    const reveal = (el, d) => { if (!io || el.dataset.rv) return; el.dataset.rv = 1; el.classList.add('t2-reveal'); el.style.setProperty('--d', d || 0); io.observe(el); };
    const sweep = () => {
        document.querySelectorAll('.tools-grid').forEach(g => [...g.children].forEach((c, i) => { if (!c.dataset.rv) { c.style.setProperty('--i', Math.min(i, 20)); reveal(c, i % 4); } }));
        document.querySelectorAll('.section-title, .footer-rules, .plus-recent, .t2-stats').forEach(e => reveal(e, 0));
    };
    let sp = 0; const sched = () => { if (!sp) sp = requestAnimationFrame(() => { sp = 0; sweep(); }); };
    ['toolsGrid', 'favoritesGrid', 'page-home'].forEach(id => { const e = document.getElementById(id); if (e) new MutationObserver(sched).observe(e, { childList: true, subtree: id === 'page-home' ? false : false }); });

    /* ---------- کارت‌ها: رنگ، توضیح کوتاه، انیمیشن رسم آیکون ---------- */
    const oc = Router.createCard;
    Router.createCard = function (tool) {
        const c = oc.apply(this, arguments), g = Utils.getTool(tool.id);
        c.style.setProperty('--c', tool.color);
        const t = c.querySelector('.tool-title-fa');
        if (t && !c.querySelector('.tool-sub')) { const p = document.createElement('p'); p.className = 'tool-sub'; p.textContent = g.desc || ''; t.insertAdjacentElement('afterend', p); }
        c.querySelectorAll('.tool-icon-container svg *').forEach(n => n.setAttribute('pathLength', '1'));
        return c;
    };

    /* ---------- هیرو: آیکون‌های شناور و آمار ---------- */
    function hero() {
        const h = document.querySelector('.hero'); if (!h) return;
        if (!h.querySelector('.t2-chips')) {
            const w = document.createElement('div'); w.className = 't2-chips';
            ['calc', 'percent', 'timer', 'color', 'qrcode', 'bmi'].forEach((id, i, a) => { const t = TOOLS.find(x => x.id === id); if (!t) return; const e = document.createElement('i'); e.style.cssText = `left:calc(${8 + i * (84 / (a.length - 1))}% - 23px);--c:${t.color};animation-delay:${-i * .8}s;transform-origin:center`; e.innerHTML = `<svg viewBox="0 0 24 24">${t.icon}</svg>`; w.appendChild(e); });
            h.prepend(w);
        }
        let s = h.querySelector('.t2-stats');
        if (!s) { s = document.createElement('div'); s.className = 't2-stats'; h.appendChild(s); }
        s.innerHTML = `<span><b data-n="${TOOLS.length}">0</b> ${L('ابزار', 'tools')}</span><span>${L('رایگان', 'Free')}</span><span>${L('بدون ثبت‌نام', 'No sign-up')}</span><span>${L('کار در مرورگر', 'Runs in browser')}</span>`;
        s.querySelectorAll('[data-n]').forEach(b => { const n = +b.dataset.n, t0 = performance.now(); const st = t => { const k = Math.min(1, (t - t0) / 1200); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))).toLocaleString(loc()); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); });
    }
    const ol = Router.setLanguage; Router.setLanguage = function () { ol.apply(this, arguments); hero(); };
    hero(); sweep();

    /* ---------- صفحه‌ی ابزار: رنگ و هیرو ---------- */
    const oo = Router.openTool;
    Router.openTool = function (id, color) {
        oo.apply(this, arguments);
        const t = TOOLS.find(x => x.id === id); if (!t) return;
        document.documentElement.style.setProperty('--c', color || t.color);
        const pg = $('page-tool'), wrap = pg && pg.querySelector('.tool-content-wrapper'); if (!wrap) return;
        const old = pg.querySelector('.t2-hero'); if (old) old.remove();
        const g = Utils.getTool(id), cat = { financial: L('مالی', 'Finance'), health: L('سلامت', 'Health'), date: L('تاریخ', 'Date'), text: L('متن و تصویر', 'Text & Image'), fun: L('سرگرمی', 'Fun') }[t.cat] || '';
        const h = document.createElement('div'); h.className = 't2-hero';
        h.innerHTML = `<div class="orb"><svg viewBox="0 0 24 24">${t.icon}</svg></div><div><p>${g.desc || ''}</p>${cat ? `<small>${cat}</small>` : ''}</div>`;
        wrap.insertAdjacentElement('beforebegin', h);
    };
    const on = Router.navigateTo; Router.navigateTo = function (p) { on.apply(this, arguments); if (p === 'home') document.documentElement.style.setProperty('--c', '#8b5cf6'); scrollTo(0, 0); };

    // کلاس موقت جلوگیری از فلش تیره پاک می‌شود تا تم تیره درست کار کند
    addEventListener('load', () => document.documentElement.classList.remove('boot-light'));

    // پارالاکس هیرو هنگام اسکرول
    let tk = false, ch = null; addEventListener('scroll', () => { if (tk || scrollY > 700) return; tk = true; requestAnimationFrame(() => { ch = ch || document.querySelector('.t2-chips'); if (ch) ch.style.setProperty('--sy', scrollY); tk = false; }); }, { passive: true });
})();
