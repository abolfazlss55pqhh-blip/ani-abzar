/* tools4.js — اعتبارسنج کد ملی/کارت/شبا، ادغام و تقسیم PDF، تقویم شمسی، متن به گفتار
   + کلید ریال/تومان برای ابزارهای مالی + صفحه‌ی «درباره ما» */
(function () {
    const fa = () => AppState.lang === 'fa';
    const L = (a, b) => fa() ? a : b;
    const $ = id => document.getElementById(id);
    const loc = () => fa() ? 'fa-IR' : 'en-US';
    const N = n => Number(n).toLocaleString(loc(), { useGrouping: false });
    TOOLS.push(
        { id: 'idcheck', cat: 'text', title: 'اعتبارسنج کد ملی، کارت و شبا', color: '#0d9488', desc: 'بررسی صحت کد ملی، شماره‌ی کارت بانکی و شماره‌ی شبا.', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>' },
        { id: 'pdf', cat: 'text', title: 'ادغام و تقسیم PDF', color: '#e11d48', desc: 'ادغام چند PDF، استخراج یا حذف صفحه‌ها؛ کاملاً در مرورگر.', icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>' },
        { id: 'calendar', cat: 'date', title: 'تقویم شمسی و مناسبت‌ها', color: '#2563eb', desc: 'تقویم ماهانه با تعطیلات، مناسبت‌ها و تاریخ قمری و میلادی.', icon: '<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><circle cx="12" cy="16" r="1.5"></circle>' },
        { id: 'tts', cat: 'text', title: 'متن به گفتار', color: '#9333ea', desc: 'خواندن متن با صدای دستگاه؛ انتخاب صدا، سرعت و زیر و بمی.', icon: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>' }
    );
    const favs = Store.getJSON('favorites', []);
    AppState.favorites = Array.isArray(favs) ? favs.filter(id => TOOLS.some(t => t.id === id)) : [];
    Object.assign(TOOLS_EN, {
        idcheck: { title: 'National ID, Card & IBAN Validator', desc: 'Validate an Iranian national ID, bank card number and IBAN.' },
        pdf: { title: 'PDF Merge & Split', desc: 'Merge PDFs, extract or delete pages — fully in your browser.' },
        calendar: { title: 'Persian Calendar & Events', desc: 'Monthly calendar with holidays, events, Hijri and Gregorian dates.' },
        tts: { title: 'Text to Speech', desc: 'Read text aloud with your device voices; choose voice, speed and pitch.' }
    });
    window.PLUS_D = Object.assign(window.PLUS_D || {}, {
        idcheck: ['ساختار کد ملی (ارقام کنترلی)، شماره‌ی کارت بانکی (الگوریتم Luhn) و شماره‌ی شبا را بررسی می‌کند و نام بانک را نشان می‌دهد.', ['نوع (کد ملی، کارت یا شبا) را انتخاب کنید.', 'عدد را وارد کنید؛ نتیجه همان لحظه می‌آید.'], ['کد ملی، کارت و شبا', 'تشخیص نام بانک', 'بدون ارسال داده به سرور']],
        pdf: ['چند فایل PDF را به‌ترتیب دلخواه ادغام می‌کند یا صفحه‌های مشخصی را از یک PDF جدا یا حذف می‌کند. فایل‌ها هرگز آپلود نمی‌شوند.', ['حالت (ادغام، استخراج یا حذف صفحه) را انتخاب کنید.', 'فایل‌ها را انتخاب کنید و در ادغام ترتیبشان را با فلش‌ها بچینید.', 'برای استخراج و حذف، شماره‌ی صفحه‌ها را مثل ۱-۳,۵ بنویسید.'], ['ادغام با تغییر ترتیب', 'استخراج و حذف صفحه', 'کاملاً آفلاین']],
        calendar: ['تقویم شمسی ماهانه با تعطیلات رسمی، مناسبت‌ها و نمایش تاریخ قمری و میلادی هر روز.', ['با فلش‌ها ماه را عوض کنید.', 'روی هر روز بزنید تا جزئیاتش را ببینید.'], ['تعطیلات و مناسبت‌ها', 'تاریخ قمری و میلادی', 'داده‌ی قابل ویرایش هر سال']],
        tts: ['متن را با صداهای نصب‌شده روی دستگاه می‌خواند. اگر صدای فارسی نصب باشد، متن فارسی هم خوانده می‌شود.', ['متن را بنویسید.', 'صدا، سرعت و زیر و بمی را تنظیم کنید.', 'پخش را بزنید.'], ['چند صدا', 'تنظیم سرعت و زیر و بمی', 'توقف و ادامه']]
    });
    window.PLUS_D_EN = Object.assign(window.PLUS_D_EN || {}, {
        idcheck: ['Checks the structure of an Iranian national ID (check digit), bank card number (Luhn) and IBAN, and shows the bank name.', ['Pick the type (national ID, card or IBAN).', 'Enter the number; the result is instant.'], ['National ID, card & IBAN', 'Bank detection', 'Nothing sent to a server']],
        pdf: ['Merges several PDFs in any order, or extracts / deletes selected pages. Files are never uploaded.', ['Choose a mode (merge, extract or delete pages).', 'Select files; reorder with arrows when merging.', 'For extract/delete type pages like 1-3,5.'], ['Merge with reordering', 'Extract & delete pages', 'Works offline']],
        calendar: ['Monthly Persian calendar with official holidays, events, and Hijri and Gregorian dates for each day.', ['Use the arrows to change month.', 'Tap a day for details.'], ['Holidays & events', 'Hijri & Gregorian dates', 'Editable yearly data']],
        tts: ['Reads text aloud using the voices installed on your device. Persian works if a Persian voice is installed.', ['Type your text.', 'Pick voice, speed and pitch.', 'Press play.'], ['Multiple voices', 'Speed & pitch', 'Pause & resume']]
    });

    /* ---------- کد ملی / کارت / شبا ---------- */
    const BANKS = { '603799': 'ملی', '589210': 'سپه', '627648': 'توسعه صادرات', '627961': 'صنعت و معدن', '603770': 'کشاورزی', '628023': 'مسکن', '627760': 'پست بانک', '502908': 'توسعه تعاون', '627412': 'اقتصاد نوین', '622106': 'پارسیان', '627884': 'پارسیان', '502229': 'پاسارگاد', '639347': 'پاسارگاد', '627488': 'کارآفرین', '502910': 'کارآفرین', '621986': 'سامان', '639346': 'سینا', '639607': 'سرمایه', '636214': 'آینده', '502806': 'شهر', '504706': 'شهر', '502938': 'دی', '603769': 'صادرات', '610433': 'ملت', '991975': 'ملت', '627353': 'تجارت', '585983': 'تجارت', '589463': 'رفاه', '627381': 'انصار', '639370': 'مهر اقتصاد', '639599': 'قوامین', '606373': 'قرض‌الحسنه مهر ایران', '505416': 'گردشگری', '636795': 'مرکزی', '505785': 'ایران‌زمین', '504172': 'رسالت', '636949': 'حکمت ایرانیان', '505801': 'کوثر', '606256': 'ملل', '585947': 'خاورمیانه' };
    const IBANB = { '011': 'صنعت و معدن', '012': 'ملت', '013': 'رفاه', '014': 'مسکن', '015': 'سپه', '016': 'کشاورزی', '017': 'ملی', '018': 'تجارت', '019': 'صادرات', '020': 'توسعه صادرات', '021': 'پست بانک', '022': 'توسعه تعاون', '052': 'قوامین', '053': 'کارآفرین', '054': 'پارسیان', '055': 'اقتصاد نوین', '056': 'سامان', '057': 'پاسارگاد', '058': 'سرمایه', '059': 'سینا', '060': 'مهر ایران', '061': 'شهر', '062': 'آینده', '063': 'انصار', '064': 'گردشگری', '065': 'حکمت ایرانیان', '066': 'دی', '069': 'ایران‌زمین', '070': 'رسالت', '073': 'کوثر', '075': 'ملل', '078': 'خاورمیانه', '080': 'مرکزی' };
    const dig = s => String(s).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632);
    const luhn = s => { let t = 0; for (let i = 0; i < s.length; i++) { let d = +s[s.length - 1 - i]; if (i % 2) { d *= 2; if (d > 9) d -= 9; } t += d; } return t % 10 === 0; };
    const nid = s => { if (!/^\d{10}$/.test(s) || /^(\d)\1{9}$/.test(s)) return false; let sum = 0; for (let i = 0; i < 9; i++) sum += +s[i] * (10 - i); const r = sum % 11; return (r < 2 ? r : 11 - r) === +s[9]; };
    const iban = s => { if (!/^IR\d{24}$/.test(s)) return false; const r = (s.slice(4) + '1827' + s.slice(2, 4)).replace(/^0+/, ''); let rem = 0; for (const ch of r) rem = (rem * 10 + +ch) % 97; return rem === 1; };

    /* ---------- تقویم ---------- */
    const HM = ['محرم', 'صفر', 'ربیع‌الاول', 'ربیع‌الثانی', 'جمادی‌الاول', 'جمادی‌الثانی', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذی‌القعده', 'ذی‌الحجه'];
    const hf = new Intl.DateTimeFormat('en-u-ca-islamic-civil-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
    const hijri = g => { const o = {}; hf.formatToParts(new Date(Date.UTC(g.gy, g.gm - 1, g.gd))).forEach(p => o[p.type] = parseInt(p.value)); return { y: o.year, m: o.month, d: o.day }; };
    const evCache = {};
    function yearEvents(jy) {
        if (evCache[jy]) return evCache[jy];
        const D = window.EVENTS_DATA || { fixed: [], lunar: [], years: {} }, map = {}, Y = (D.years || {})[jy] || {};
        const add = (m, d, e) => (map[m + '/' + d] = map[m + '/' + d] || []).push(e);
        (D.fixed || []).forEach(e => add(e.m, e.d, { t: e.t, h: !!e.h, k: 'fixed' }));
        if (Array.isArray(Y.religious)) Y.religious.forEach(e => add(e.m, e.d, { t: e.t, h: !!e.h, k: 'exact' }));
        else {
            const days = [];
            for (let m = 1; m <= 12; m++) for (let d = 1, n = Calendar.daysInMonth(jy, m); d <= n; d++) { const g = Calendar.toGregorian(jy, m, d), h = hijri(g); days.push({ m, d, hm: h.m, hd: h.d }); }
            days.forEach((x, i) => (D.lunar || []).forEach(r => { if (x.hm === r.hm && (x.hd === r.hd || (r.hd === 30 && x.hd === 29 && days[i + 1] && days[i + 1].hd === 1))) add(x.m, x.d, { t: r.t, h: !!r.h, k: 'lunar' }); }));
        }
        (Y.extra || []).forEach(e => add(e.m, e.d, { t: e.t, h: !!e.h, k: 'extra' }));
        (Y.remove || []).forEach(k => delete map[k]);
        return evCache[jy] = map;
    }
    let cal = null, pd = { files: [] }, ttsQ = 0;
    const calToday = () => Calendar.todayJalali();
    const jdn = (y, m, d) => Calendar.j2d(y, m, d);
    function drawCal() {
        const box = $('calBody'); if (!box) return;
        const { jy, jm, sel } = cal, ev = yearEvents(jy), dim = Calendar.daysInMonth(jy, jm), t = calToday();
        const first = (jdn(jy, jm, 1) % 7 + 2) % 7, WD = fa() ? ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'] : ['Sa', 'Su', 'Mo', 'Tu', 'We', 'Th', 'Fr'];
        let cells = ''; for (let i = 0; i < first; i++) cells += '<i></i>';
        for (let d = 1; d <= dim; d++) {
            const e = ev[jm + '/' + d] || [], hol = e.some(x => x.h) || (first + d - 1) % 7 === 6, g = Calendar.toGregorian(jy, jm, d);
            const cls = ['cal-day', hol ? 'hol' : '', t.jy === jy && t.jm === jm && t.jd === d ? 'today' : '', sel && sel.jy === jy && sel.jm === jm && sel.jd === d ? 'sel' : ''].join(' ');
            cells += `<button class="${cls}" onclick="Tools4.calPick(${d})"><b>${N(d)}</b><small>${g.gd}</small>${e.length ? `<u style="background:${e.some(x => x.h) ? '#ef4444' : '#3b82f6'}"></u>` : ''}</button>`;
        }
        const list = []; for (let d = 1; d <= dim; d++) (ev[jm + '/' + d] || []).forEach(x => list.push(`<div class="result-row"><span class="result-label">${N(d)} ${Calendar.monthNames()[jm - 1]}</span><strong style="color:${x.h ? '#ef4444' : 'inherit'}">${x.t}${x.h ? ' 🔴' : ''}</strong></div>`));
        let det = '';
        if (sel) {
            const g = Calendar.toGregorian(sel.jy, sel.jm, sel.jd), h = hijri(g), e = (yearEvents(sel.jy)[sel.jm + '/' + sel.jd] || []), wd = ['دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه', 'یکشنبه'], wde = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
            const gd = new Date(Date.UTC(g.gy, g.gm - 1, g.gd)).toLocaleDateString(loc().split('-')[0] + '-u-ca-gregory', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
            det = `<div class="result-card active" style="display:block;margin-top:14px"><div class="result-value" style="font-size:1.3rem">${(fa() ? wd : wde)[jdn(sel.jy, sel.jm, sel.jd) % 7]} ${N(sel.jd)} ${Calendar.monthNames()[sel.jm - 1]} ${N(sel.jy)}</div><div class="result-row"><span class="result-label">${L('میلادی', 'Gregorian')}</span><strong>${gd}</strong></div><div class="result-row"><span class="result-label">${L('قمری', 'Hijri')}</span><strong>${N(h.d)} ${HM[h.m - 1]} ${N(h.y)}</strong></div>${e.map(x => `<div class="result-sub" style="color:${x.h ? '#ef4444' : 'inherit'}">${x.h ? '🔴 ' : '• '}${x.t}${x.k === 'lunar' ? ' <small>(' + L('تقریبی', 'approx.') + ')</small>' : ''}</div>`).join('') || `<div class="result-sub">${L('مناسبتی ثبت نشده', 'No events')}</div>`}</div>`;
        }
        box.innerHTML = `<div class="cal-nav"><button class="copy-btn" onclick="Tools4.calGo(-1)" aria-label="prev">›</button><div><b>${Calendar.monthNames()[jm - 1]} ${N(jy)}</b></div><button class="copy-btn" onclick="Tools4.calGo(1)" aria-label="next">‹</button></div><div class="cal-grid">${WD.map((w, i) => `<span class="${i === 6 ? 'hol' : ''}">${w}</span>`).join('')}${cells}</div><div style="text-align:center"><button class="copy-btn" onclick="Tools4.calToday()">${L('امروز', 'Today')}</button></div>${det}<div class="result-card active" style="display:block;margin-top:14px"><h5 style="margin-bottom:8px;color:var(--accent)">${L('مناسبت‌های این ماه', 'This month')}</h5>${list.join('') || `<div class="result-sub">${L('مناسبتی ثبت نشده', 'No events')}</div>`}</div>`;
    }

    /* ---------- PDF ---------- */
    let libP = null;
    const lib = () => libP || (libP = new Promise((res, rej) => { if (window.PDFLib) return res(window.PDFLib); const s = document.createElement('script'); s.src = 'js/vendor/pdf-lib.min.js'; s.onload = () => res(window.PDFLib); s.onerror = () => { libP = null; rej(new Error('lib')); }; document.head.appendChild(s); }));
    const pdMsg = (h, ok) => { const o = $('pdOut'); if (o) o.innerHTML = `<div class="result-card active" style="display:block"><div class="result-sub" style="color:${ok === false ? '#ef4444' : 'inherit'}">${h}</div></div>`; };
    const pdRender = () => { const l = $('pdList'); if (!l) return; const merge = $('pdMode').value === 'merge'; l.innerHTML = pd.files.map((f, i) => `<div class="pd-file"><span>📄 ${Utils.esc(f.name)} <small>(${N(f.pages)} ${L('صفحه', 'pages')})</small></span>${merge ? `<span><button class="copy-btn" onclick="Tools4.pdMove(${i},-1)">↑</button><button class="copy-btn" onclick="Tools4.pdMove(${i},1)">↓</button>` : '<span>'}<button class="copy-btn" onclick="Tools4.pdDel(${i})">×</button></span></div>`).join(''); };
    const parseRange = (s, n) => { const out = []; for (const part of dig(s).replace(/[\s،]/g, '').split(',').filter(Boolean)) { const m = part.match(/^(\d+)(?:-(\d+))?$/); if (!m) return null; const a = +m[1], b = m[2] ? +m[2] : a; if (a < 1 || b < a || b > n) return null; for (let i = a; i <= b; i++) out.push(i - 1); } return out.length ? out : null; };

    /* ---------- گفتار ---------- */
    const voices = () => (window.speechSynthesis ? speechSynthesis.getVoices() : []);
    function fillVoices() { const s = $('ttsVoice'); if (!s) return; const v = voices().slice().sort((a, b) => (/^fa/i.test(b.lang) - /^fa/i.test(a.lang)) || a.lang.localeCompare(b.lang)); s.innerHTML = v.map((x, i) => `<option value="${x.name}">${x.name} — ${x.lang}</option>`).join(''); const h = $('ttsHint'); if (h) h.textContent = !v.length ? L('هنوز صدایی پیدا نشد؛ چند ثانیه صبر کنید یا در تنظیمات دستگاه صدا نصب کنید.', 'No voices found yet; wait a few seconds or install voices on your device.') : (v.some(x => /^fa/i.test(x.lang)) ? '' : L('صدای فارسی روی این دستگاه نصب نیست؛ متن فارسی ممکن است درست خوانده نشود.', 'No Persian voice installed on this device.')); }
    if (window.speechSynthesis) speechSynthesis.onvoiceschanged = fillVoices;

    /* ---------- کلید ریال/تومان ---------- */
    const MONEY = ['loan', 'interest', 'vat', 'electric', 'homeloan', 'varinterest'], unit = () => Store.get('priceUnit', 'rial') === 'toman' ? 'toman' : 'rial';
    function swap(root, to) {
        const r = to === 'toman' ? [/ریال/g, 'تومان', /\bRial\b/g, 'Toman'] : [/تومان/g, 'ریال', /\bToman\b/g, 'Rial'], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        for (let n; (n = w.nextNode());) { if (n.parentNode.closest && n.parentNode.closest('.t4-unit')) continue; const v = n.nodeValue, nv = v.replace(r[0], r[1]).replace(r[2], r[3]); if (nv !== v) n.nodeValue = nv; }
    }
    function moneyUI() {
        const id = AppState.currentToolId, root = $('dynamicContent'); if (!root) return;
        let c = $('t4Unit');
        if (!c) { c = document.createElement('div'); c.id = 't4Unit'; c.className = 't4-unit'; root.insertAdjacentElement('beforebegin', c); }
        const on = MONEY.includes(id); c.style.display = on ? '' : 'none';
        if (on) {
            c.innerHTML = `<span>${L('واحد پول', 'Currency unit')}</span><button class="${unit() === 'rial' ? 'on' : ''}" onclick="Tools4.unit('rial')">${L('ریال', 'Rial')}</button><button class="${unit() === 'toman' ? 'on' : ''}" onclick="Tools4.unit('toman')">${L('تومان', 'Toman')}</button>`;
            if (unit() === 'toman') swap(root, 'toman');
        }
        if (id === 'numwords') { const s = $('nwUnit'); if (s && !s.dataset.u) { s.dataset.u = 1; s.value = unit(); } }
    }
    let mk = false; const mkick = () => { if (mk) return; mk = true; requestAnimationFrame(() => { mk = false; moneyUI(); }); };
    const rootEl = $('dynamicContent'); if (rootEl) new MutationObserver(mkick).observe(rootEl, { childList: true, subtree: true });

    /* ---------- درباره ما ---------- */
    function buildAbout() {
        let p = $('page-about');
        if (!p) { p = document.createElement('div'); p.className = 'page'; p.id = 'page-about'; document.body.appendChild(p); }
        p.innerHTML = `<div class="about-wrap"><button class="back-btn" onclick="Tools4.aboutBack()" aria-label="back"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"></path></svg></button>
        <div class="t2-hero"><div class="orb"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg></div><div><h2>${L('درباره‌ی آنی ابزار', 'About Ani Abzar')}</h2><p>${L('جعبه‌ابزار آنلاین، رایگان و فارسی برای کارهای روزمره', 'A free online toolbox for everyday tasks')}</p></div></div>
        <div class="tool-content about-card"><h3>${L('معرفی', 'Introduction')}</h3><p>${L('آنی ابزار یک جعبه‌ابزار آنلاین رایگان و فارسی است که برای ساده‌تر کردن کارهای روزمره ساخته شده است. از محاسبه‌ی قسط وام، سود بانکی و مالیات تا محاسبه‌ی سن، تبدیل تاریخ شمسی و تقویم، ویرایش و فشرده‌سازی عکس، ساخت کد QR، تولید رمز عبور، کار با PDF، متن به گفتار و ده‌ها ابزار دیگر — همه در یک صفحه و بدون نیاز به نصب. هدف ما این است که هر ابزار کوچکی که در طول روز لازم دارید، در چند ثانیه و بدون دردسر در دسترس‌تان باشد.', 'Ani Abzar is a free online toolbox built to make everyday tasks easier. From loan instalments, bank interest and VAT to age calculation, Persian date conversion and a full Persian calendar, image resizing and compression, QR codes, secure password generation, PDF tools, text-to-speech and dozens of other utilities — all in one page, with nothing to install. Our goal is to have every small tool you need during the day available in seconds, hassle-free.')}</p>
        <h3>${L('چه ابزارهایی در آنی ابزار هست؟', 'What tools does Ani Abzar offer?')}</h3><p>${L('هم‌اکنون ' + TOOLS.length + ' ابزار در ۵ دسته‌بندی در دسترس است:', 'There are currently ' + TOOLS.length + ' tools available in 5 categories:')}</p>
        <ul><li><b>${L('مالی', 'Finance')}:</b> ${L('قسط وام، سود ساده و مرکب، مالیات بر ارزش افزوده، هزینه‌ی برق', 'loan instalment, simple & compound interest, VAT, electricity cost')}</li><li><b>${L('سلامت', 'Health')}:</b> ${L('شاخص توده‌ی بدنی، کالری روزانه، مقدار آب، تمرین تنفس', 'BMI, daily calories, water intake, breathing exercise')}</li><li><b>${L('تاریخ و زمان', 'Date & time')}:</b> ${L('محاسبه‌ی سن، فاصله‌ی دو تاریخ، روزهای کاری، تبدیل تاریخ شمسی و میلادی، تقویم شمسی، ساعت جهانی', 'age, date difference, working days, Persian/Gregorian conversion, Persian calendar, world clock')}</li><li><b>${L('متن و تصویر', 'Text & image')}:</b> ${L('شمارش کلمات، ویرایش متن فارسی، JSON، کدگذاری، رنگ، تغییر اندازه و فشرده‌سازی عکس، ساخت PDF، کد QR، هش، مقایسه‌ی متن، متن به گفتار', 'word count, Persian text fixer, JSON, encoding, color, image resize & compress, PDF tools, QR codes, hashing, text compare, text-to-speech')}</li><li><b>${L('سرگرمی و عمومی', 'Fun & general')}:</b> ${L('ماشین‌حساب، تبدیل واحد، تولید رمز عبور، تایمر، گردونه‌ی قرعه‌کشی، عدد به حروف، درصد، معدل', 'calculator, unit converter, password generator, timer, decision wheel, number to words, percentage, GPA')}</li></ul>
        <h3>${L('چرا آنی ابزار؟', 'Why Ani Abzar?')}</h3><ul><li><b>${L('رایگان و بدون ثبت‌نام:', 'Free & no sign-up:')}</b> ${L('همه‌ی ابزارها بدون هزینه و بدون نیاز به حساب کاربری در دسترس‌اند.', 'every tool is free and needs no account.')}</li><li><b>${L('حریم خصوصی کامل:', 'Complete privacy:')}</b> ${L('محاسبات و پردازش‌ها — از جمله عکس‌ها و فایل‌های PDF — داخل مرورگر خودتان انجام می‌شود و چیزی به سرور فرستاده نمی‌شود.', 'all processing — including images and PDF files — happens inside your browser and nothing is sent to a server.')}</li><li><b>${L('سریع و آفلاین:', 'Fast & offline:')}</b> ${L('بعد از اولین بازدید می‌توانید سایت را روی دستگاه‌تان نصب کنید و حتی بدون اینترنت هم از ابزارها استفاده کنید.', 'after your first visit you can install the site on your device and keep using the tools even without internet.')}</li><li><b>${L('فارسی و راست‌به‌چپ:', 'Persian & RTL:')}</b> ${L('طراحی‌شده برای کاربران فارسی‌زبان، همراه با نسخه‌ی انگلیسی برای همه.', 'built for Persian speakers, with an English version too.')}</li><li><b>${L('روی همه‌ی دستگاه‌ها:', 'Works everywhere:')}</b> ${L('موبایل، تبلت و کامپیوتر؛ بدون نیاز به نصب برنامه.', 'mobile, tablet and desktop; nothing to install.')}</li></ul>
        <h3>${L('ماموریت ما', 'Our mission')}</h3><p>${L('ماموریت ما ساده کردن کارهای روزمره با ابزارهایی رایگان، سریع و امن است؛ ابزارهایی که همه بتوانند بدون نگرانی از حریم خصوصی‌شان از آن‌ها استفاده کنند.', 'Our mission is to simplify everyday tasks with free, fast and secure tools that anyone can use without worrying about their privacy.')}</p>
        <h3>${L('تیم', 'Team')}</h3><div class="about-team"><div><i>—</i><b class="about-empty" aria-label="${L('نام', 'Name')}"></b><small>${L('مدیر محصول', 'Product manager')}</small></div><div><i>—</i><b class="about-empty" aria-label="${L('نام', 'Name')}"></b><small>${L('توسعه‌دهنده', 'Developer')}</small></div><div><i>—</i><b class="about-empty" aria-label="${L('نام', 'Name')}"></b><small>${L('طراح', 'Designer')}</small></div></div>
        <h3>${L('تماس با ما', 'Contact')}</h3><p>${L('برای ارتباط با ما، پیشنهاد یا گزارش مشکل از راه‌های زیر استفاده کنید:', 'For questions, suggestions or bug reports, reach us through:')}</p><ul class="about-contact"><li><span>${L('ایمیل', 'Email')}:</span><b class="about-empty"></b></li><li><span>${L('تلفن', 'Phone')}:</span><b class="about-empty"></b></li><li><span>${L('شبکه‌های اجتماعی', 'Social media')}:</span><b class="about-empty"></b></li></ul>
        <h3>${L('حریم خصوصی', 'Privacy')}</h3><p>${L('همه‌ی محاسبات و پردازش‌ها (از جمله عکس‌ها، فایل‌های PDF و متن‌ها) کاملاً داخل مرورگر شما انجام می‌شود و هیچ داده‌ای به سرور ارسال یا ذخیره نمی‌شود. تنظیمات و آخرین ورودی‌های ابزارها فقط در حافظه‌ی محلی مرورگر خودتان (localStorage) نگه‌داری می‌شوند و با پاک‌کردن داده‌های مرورگر از بین می‌روند.', 'All calculations and processing (including images, PDF files and text) run entirely inside your browser; no data is sent to or stored on any server. Settings and the last inputs of tools are kept only in your browser’s local storage (localStorage) and disappear when you clear your browser data.')}</p></div></div>`;
    }
    function footerLinks() { const f = $('footerRules'); if (!f) return; let l = f.querySelector('.t4-links'); if (!l) { l = document.createElement('div'); l.className = 't4-links'; f.appendChild(l); } l.innerHTML = `<a href="#about" onclick="event.preventDefault();Tools4.about()">${L('درباره ما', 'About')}</a><a href="#about" onclick="event.preventDefault();Tools4.about()">${L('تماس', 'Contact')}</a><a href="#about" onclick="event.preventDefault();Tools4.about()">${L('حریم خصوصی', 'Privacy')}</a>`; }

    window.Tools4 = {
        idcheck() {
            const m = $('idMode').value, out = $('idOut'); let s = dig($('idIn').value).replace(/[\s\-_]/g, ''); if (m === 'iban') s = s.toUpperCase();
            if (!s) { out.innerHTML = ''; return; }
            let ok, note = '', info = '', shown = s;
            if (m === 'nid') { let p = s; if (/^\d{8,9}$/.test(s)) { p = s.padStart(10, '0'); note = L('صفرهای ابتدایی اضافه شد.', 'Leading zeros added.'); } ok = nid(p); shown = p; if (!/^\d+$/.test(s)) { ok = false; note = L('فقط رقم وارد کنید.', 'Digits only.'); } }
            else if (m === 'card') { ok = /^\d{16}$/.test(s) && luhn(s); shown = s.replace(/(\d{4})(?=\d)/g, '$1 '); const b = BANKS[s.slice(0, 6)]; if (ok || s.length >= 6) info = b ? `<div class="result-row"><span class="result-label">${L('بانک', 'Bank')}</span><strong>${b}</strong></div>` : (s.length >= 6 ? `<div class="result-sub">${L('بانک از روی ۶ رقم اول تشخیص داده نشد.', 'Bank not recognized.')}</div>` : ''); if (!/^\d+$/.test(s) || s.length !== 16) note = L('شماره‌ی کارت باید ۱۶ رقم باشد.', 'Card number must be 16 digits.'); }
            else { ok = iban(s); shown = s.replace(/(.{4})(?=.)/g, '$1 '); const b = IBANB[s.slice(4, 7)]; if (ok && b) info = `<div class="result-row"><span class="result-label">${L('بانک', 'Bank')}</span><strong>${b}</strong></div>`; if (!/^IR\d{24}$/.test(s)) note = L('شبا باید با IR و ۲۴ رقم باشد (مثال: IR12…).', 'IBAN must be IR + 24 digits.'); }
            out.innerHTML = `<div class="result-card active" style="display:block"><div class="result-value" style="font-size:1.4rem;color:${ok ? '#10b981' : '#ef4444'};-webkit-text-fill-color:${ok ? '#10b981' : '#ef4444'}">${ok ? '✓ ' + L('معتبر است', 'Valid') : '✗ ' + L('معتبر نیست', 'Invalid')}</div><div class="result-sub" style="direction:ltr;font-family:monospace">${shown}</div>${info}${note ? `<div class="result-sub">${note}</div>` : ''}<div class="result-sub">${L('این بررسی فقط درستیِ ساختار عدد را می‌سنجد، نه وجود واقعی آن را.', 'This only checks the number’s structure, not whether it really exists.')}</div></div>`;
        },
        calGo(n) { cal.jm += n; if (cal.jm > 12) { cal.jm = 1; cal.jy++; } if (cal.jm < 1) { cal.jm = 12; cal.jy--; } drawCal(); },
        calPick(d) { cal.sel = { jy: cal.jy, jm: cal.jm, jd: d }; drawCal(); },
        calToday() { const t = calToday(); cal = { jy: t.jy, jm: t.jm, sel: t }; drawCal(); },
        pdMode() { const m = $('pdMode').value, i = $('pdFile'); i.multiple = m === 'merge'; $('pdRangeBox').style.display = m === 'merge' ? 'none' : ''; if (m !== 'merge') pd.files = pd.files.slice(0, 1); pdRender(); $('pdRun').textContent = { merge: L('ادغام PDFها', 'Merge PDFs'), extract: L('استخراج صفحه‌ها', 'Extract pages'), remove: L('حذف صفحه‌ها', 'Delete pages') }[m]; },
        async pdAdd(input) {
            const m = $('pdMode').value; let files = Array.from(input.files).filter(f => /pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)); if (m !== 'merge') { files = files.slice(0, 1); pd.files = []; }
            if (!files.length) return pdMsg(L('فقط فایل PDF انتخاب کنید.', 'Please choose PDF files.'), false);
            try { const { PDFDocument } = await lib(); for (const f of files) { const bytes = new Uint8Array(await f.arrayBuffer()); try { const d = await PDFDocument.load(bytes); pd.files.push({ name: f.name, bytes, pages: d.getPageCount() }); } catch (e) { pdMsg(`${Utils.esc(f.name)}: ${L('فایل خراب یا رمزدار است.', 'File is damaged or encrypted.')}`, false); } } pdRender(); input.value = ''; }
            catch (e) { pdMsg(L('کتابخانه‌ی pdf-lib پیدا نشد. فایل <code>js/vendor/pdf-lib.min.js</code> را کنار پروژه قرار دهید.', 'pdf-lib not found. Put <code>js/vendor/pdf-lib.min.js</code> in the project.'), false); }
        },
        pdMove(i, d) { const j = i + d; if (j < 0 || j >= pd.files.length) return; [pd.files[i], pd.files[j]] = [pd.files[j], pd.files[i]]; pdRender(); },
        pdDel(i) { pd.files.splice(i, 1); pdRender(); },
        async pdRun() {
            const m = $('pdMode').value, min = m === 'merge' ? 2 : 1;
            if (pd.files.length < min) return pdMsg(m === 'merge' ? L('حداقل دو فایل PDF انتخاب کنید.', 'Choose at least two PDFs.') : L('یک فایل PDF انتخاب کنید.', 'Choose a PDF.'), false);
            try {
                const { PDFDocument } = await lib(), out = await PDFDocument.create();
                if (m === 'merge') for (const f of pd.files) { const d = await PDFDocument.load(f.bytes); (await out.copyPages(d, d.getPageIndices())).forEach(p => out.addPage(p)); }
                else {
                    const f = pd.files[0], d = await PDFDocument.load(f.bytes), idx = parseRange($('pdRange').value, f.pages);
                    if (!idx) return pdMsg(L(`محدوده نامعتبر است. مثال: 1-3,5 (فایل ${N(f.pages)} صفحه دارد).`, `Invalid range. Example: 1-3,5 (file has ${f.pages} pages).`), false);
                    const keep = m === 'extract' ? idx : d.getPageIndices().filter(i => !idx.includes(i));
                    if (!keep.length) return pdMsg(L('با این انتخاب هیچ صفحه‌ای باقی نمی‌ماند.', 'No pages would remain.'), false);
                    (await out.copyPages(d, keep)).forEach(p => out.addPage(p));
                }
                const bytes = await out.save(), url = ToolLogic.objectUrl(new Blob([bytes], { type: 'application/pdf' }));
                $('pdOut').innerHTML = `<div class="result-card active" style="display:block"><div class="result-value" style="font-size:1.2rem">${L('آماده شد', 'Done')} — ${N(out.getPageCount())} ${L('صفحه', 'pages')}</div><a href="${url}" download="${m}.pdf" class="action-btn">${L('دانلود PDF', 'Download PDF')}</a></div>`;
            } catch (e) { console.error(e); pdMsg(e.message === 'lib' ? L('کتابخانه‌ی pdf-lib پیدا نشد. فایل <code>js/vendor/pdf-lib.min.js</code> را کنار پروژه قرار دهید.', 'pdf-lib not found.') : L('پردازش PDF ناموفق بود.', 'PDF processing failed.'), false); }
        },
        ttsSpeak() {
            if (!window.speechSynthesis) return;
            const text = $('ttsText').value.trim(); if (!text) return;
            speechSynthesis.cancel(); const q = ++ttsQ, v = voices().find(x => x.name === $('ttsVoice').value);
            (text.match(/[^.!?؟۔\n]{1,180}[.!?؟۔\n]?|[^\s]+/g) || [text]).forEach(part => { if (!part.trim()) return; const u = new SpeechSynthesisUtterance(part.trim()); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = fa() ? 'fa-IR' : 'en-US'; u.rate = +$('ttsRate').value; u.pitch = +$('ttsPitch').value; speechSynthesis.speak(u); });
        },
        ttsCtl(a) { if (window.speechSynthesis) speechSynthesis[a](); },
        unit(u) { Store.set('priceUnit', u); const root = $('dynamicContent'); swap(root, u); moneyUI(); },
        about() { buildAbout(); try { history.pushState({ about: 1 }, '', '#about'); } catch (e) {} Router.navigateTo('about'); window.scrollTo(0, 0); },
        aboutBack() { if (history.state && history.state.about) history.back(); else Router.navigateTo('home'); }
    };

    const ta = (id, extra) => `<textarea id="${id}" class="form-control" rows="5" style="${extra || ''}"`;
    const PAGES = {
        idcheck: () => `<div class="form-group"><label>${L('نوع', 'Type')}</label><select id="idMode" class="custom-select" onchange="document.getElementById('idIn').value='';Tools4.idcheck()"><option value="nid">${L('کد ملی', 'National ID')}</option><option value="card">${L('شماره‌ی کارت', 'Card number')}</option><option value="iban">${L('شماره‌ی شبا', 'IBAN')}</option></select></div><div class="form-group"><label>${L('شماره', 'Number')}</label><input type="text" id="idIn" class="form-control" inputmode="text" autocomplete="off" style="direction:ltr;text-align:left;letter-spacing:1px" oninput="Tools4.idcheck()" placeholder="0012345678"></div><div id="idOut"></div>`,
        pdf: () => { pd = { files: [] }; return `<div class="form-group"><label>${L('عملیات', 'Operation')}</label><select id="pdMode" class="custom-select" onchange="Tools4.pdMode()"><option value="merge">${L('ادغام چند PDF', 'Merge PDFs')}</option><option value="extract">${L('استخراج صفحه‌ها', 'Extract pages')}</option><option value="remove">${L('حذف صفحه‌ها', 'Delete pages')}</option></select></div><label class="upload-area"><input type="file" id="pdFile" accept="application/pdf,.pdf" multiple onchange="Tools4.pdAdd(this)"><span>📄 ${L('انتخاب فایل PDF', 'Choose PDF file(s)')}</span></label><div id="pdList" style="margin:12px 0"></div><div class="form-group" id="pdRangeBox" style="display:none"><label>${L('شماره‌ی صفحه‌ها (مثال: 1-3,5,8-10)', 'Pages (e.g. 1-3,5,8-10)')}</label><input type="text" id="pdRange" class="form-control" style="direction:ltr" placeholder="1-3,5"></div><button class="action-btn" id="pdRun" onclick="Tools4.pdRun()">${L('ادغام PDFها', 'Merge PDFs')}</button><div id="pdOut" style="margin-top:14px"></div>`; },
        calendar: () => { const t = calToday(); cal = { jy: t.jy, jm: t.jm, sel: t }; setTimeout(drawCal, 0); return `<div id="calBody"></div>`; },
        tts: () => { setTimeout(fillVoices, 0); setTimeout(fillVoices, 1200); return `<div class="form-group"><label>${L('متن', 'Text')}</label>${ta('ttsText')} placeholder="${L('متن را اینجا بنویسید...', 'Type text here...')}"></textarea></div><div class="form-group"><label>${L('صدا', 'Voice')}</label><select id="ttsVoice" class="custom-select"></select><div id="ttsHint" class="result-sub" style="margin-top:6px"></div></div><div class="unit-row"><div class="form-group"><label>${L('سرعت', 'Speed')}</label><input type="range" id="ttsRate" min="0.5" max="2" step="0.1" value="1"></div><div class="form-group"><label>${L('زیر و بمی', 'Pitch')}</label><input type="range" id="ttsPitch" min="0.5" max="2" step="0.1" value="1"></div></div><div class="plus-chips"><button class="action-btn" style="flex:1" onclick="Tools4.ttsSpeak()">▶ ${L('پخش', 'Play')}</button><button class="action-btn outline" onclick="Tools4.ttsCtl('pause')">⏸</button><button class="action-btn outline" onclick="Tools4.ttsCtl('resume')">⏯</button><button class="action-btn outline" onclick="Tools4.ttsCtl('cancel')">⏹</button></div>`; }
    };
    const oh = Tools.html;
    Tools.html = function (id) { return PAGES[id] ? PAGES[id]() : oh.apply(this, arguments); };

    // بخش‌های وابسته به Router بعد از آماده شدن صفحه اجرا می‌شوند (پیش از Router.init چون زودتر ثبت شده)
    function boot() {
        const ol = Router.setLanguage; Router.setLanguage = function () { ol.apply(this, arguments); footerLinks(); if ($('page-about')) buildAbout(); };
        const op = Router.openTool; Router.openTool = function () { if (window.speechSynthesis) speechSynthesis.cancel(); return op.apply(this, arguments); };
        footerLinks(); mkick();
        if (location.hash === '#about') { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} setTimeout(() => Tools4.about(), 0); }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
