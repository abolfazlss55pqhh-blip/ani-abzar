/* tools2.js — ۷ ابزار جدید: عدد به حروف، درصد، معدل، JSON، کدگذاری، رنگ، ویرایش متن فارسی */
(function () {
    const fa = () => AppState.lang === 'fa';
    const L = (a, b) => fa() ? a : b;
    const $ = id => document.getElementById(id);
    const loc = () => fa() ? 'fa-IR' : 'en-US';
    const ic = {
        numwords: '<line x1="4" y1="9" x2="20" y2="9"></line><line x1="4" y1="15" x2="20" y2="15"></line><line x1="10" y1="3" x2="8" y2="21"></line><line x1="16" y1="3" x2="14" y2="21"></line>',
        percent: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path>',
        gpa: '<path d="M22 10L12 5 2 10l10 5 10-5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path>',
        json: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"></path><path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"></path>',
        encode: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
        color: '<circle cx="13.5" cy="6.5" r="1.5"></circle><circle cx="17.5" cy="10.5" r="1.5"></circle><circle cx="8.5" cy="7.5" r="1.5"></circle><circle cx="6.5" cy="12.5" r="1.5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z"></path>',
        textfix: '<path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>'
    };
    TOOLS.push(
        { id: 'numwords', cat: 'text', title: 'عدد به حروف', color: '#14b8a6', icon: ic.numwords, desc: 'تبدیل عدد به حروف فارسی برای چک و فاکتور.' },
        { id: 'percent', cat: 'financial', title: 'ماشین‌حساب درصد', color: '#f97316', icon: ic.percent, desc: 'درصد یک عدد، چند درصد بودن و تغییر درصدی.' },
        { id: 'gpa', cat: 'financial', title: 'محاسبه معدل', color: '#6366f1', icon: ic.gpa, desc: 'معدل ترم و معدل کل با ضریب واحد درس‌ها.' },
        { id: 'json', cat: 'text', title: 'فرمت‌کننده JSON', color: '#eab308', icon: ic.json, desc: 'زیباسازی، فشرده‌سازی و اعتبارسنجی JSON.' },
        { id: 'encode', cat: 'text', title: 'کدگذاری Base64 و URL', color: '#0ea5e9', icon: ic.encode, desc: 'رمزگذاری و رمزگشایی Base64، URL، Hex و HTML.' },
        { id: 'color', cat: 'text', title: 'ابزار رنگ', color: '#d946ef', icon: ic.color, desc: 'تبدیل HEX/RGB/HSL، پالت رنگ و کنتراست.' },
        { id: 'textfix', cat: 'text', title: 'ویرایش‌گر متن فارسی', color: '#22c55e', icon: ic.textfix, desc: 'اصلاح ی و ک، تبدیل ارقام و تمیزکردن متن.' }
    );
    // علاقه‌مندی‌ها هنگام لود config.js فیلتر شده بود؛ بعد از افزودن ابزارهای جدید دوباره خوانده می‌شود
    const favs = Store.getJSON('favorites', []);
    AppState.favorites = Array.isArray(favs) ? favs.filter(id => TOOLS.some(t => t.id === id)) : [];
    Object.assign(TOOLS_EN, {
        numwords: { title: 'Number to Words', desc: 'Convert numbers to Persian words for cheques and invoices.' },
        percent: { title: 'Percentage Calc', desc: 'Percent of a number, what percent, and percent change.' },
        gpa: { title: 'GPA Calculator', desc: 'Term and cumulative GPA weighted by course units.' },
        json: { title: 'JSON Formatter', desc: 'Beautify, minify and validate JSON.' },
        encode: { title: 'Base64 & URL Encoder', desc: 'Encode and decode Base64, URL, Hex and HTML.' },
        color: { title: 'Color Tool', desc: 'HEX/RGB/HSL converter, palettes and contrast.' },
        textfix: { title: 'Persian Text Editor', desc: 'Fix Persian letters, convert digits and clean text.' }
    });
    window.PLUS_D = {
        numwords: ['هر عدد تا ۱۸ رقم را به حروف فارسی می‌نویسد؛ مناسب نوشتن مبلغ در چک، سفته و فاکتور.', ['عدد را وارد کنید (جداکننده و ارقام فارسی هم قبول است).', 'واحد تومان، ریال یا بدون واحد را انتخاب کنید.', 'نتیجه را کپی کنید.'], ['تا کوادریلیون', 'معادل ریال و تومان', 'نتیجه‌ی لحظه‌ای']],
        percent: ['سه محاسبه‌ی پرکاربرد درصد را همزمان انجام می‌دهد.', ['در هر بخش دو عدد را بنویسید.', 'نتیجه همان لحظه نمایش داده می‌شود.'], ['درصدِ یک عدد', 'چند درصد است', 'درصد تغییر (افزایش/کاهش)']],
        gpa: ['معدل ترم و معدل کل را با در نظر گرفتن تعداد واحد هر درس حساب می‌کند.', ['برای هر درس واحد و نمره (۰ تا ۲۰) را وارد کنید.', 'با «افزودن درس» ردیف جدید بسازید.', 'برای معدل کل، معدل و واحدهای قبلی را هم بنویسید.'], ['میانگین وزنی', 'معدل کل', 'هشدار مشروطی']],
        json: ['JSON را زیبا، فشرده یا اعتبارسنجی می‌کند و محل خطا را نشان می‌دهد.', ['JSON را در کادر بچسبانید.', 'فرمت، فشرده‌سازی یا اعتبارسنجی را بزنید.', 'خروجی را کپی کنید.'], ['تورفتگی ۲ / ۴ / تب', 'مرتب‌سازی کلیدها', 'نمایش خط و محل خطا']],
        encode: ['متن را با پشتیبانی کامل از فارسی (UTF-8) کدگذاری یا رمزگشایی می‌کند.', ['نوع تبدیل را انتخاب کنید.', 'متن را بنویسید؛ خروجی فوری است.', 'با دکمه‌ی جابه‌جایی خروجی را ورودی کنید.'], ['Base64 / URL / Hex / HTML', 'پشتیبانی فارسی', 'پیام خطای واضح']],
        color: ['رنگ را بین HEX، RGB و HSL تبدیل می‌کند، پالت هماهنگ می‌سازد و کنتراست متن را می‌سنجد.', ['رنگ را انتخاب یا کد HEX را بنویسید.', 'روی مقدارها بزنید تا کپی شوند.', 'روی رنگ‌های پالت بزنید تا انتخاب شوند.'], ['پالت مکمل و سه‌گانه', 'کنتراست WCAG', 'کپی با یک کلیک']],
        textfix: ['متن فارسی را اصلاح و تمیز می‌کند.', ['متن را بچسبانید.', 'یکی از عملیات را بزنید (با «بازگردانی» برمی‌گردد).', 'نتیجه را کپی کنید.'], ['ي و ك عربی به ی و ک', 'تبدیل ارقام فارسی/انگلیسی/عربی', 'حذف فاصله‌ی اضافه و تکراری‌ها']]
    };

    /* ---------- عدد به حروف ---------- */
    const O = ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه', 'ده', 'یازده', 'دوازده', 'سیزده', 'چهارده', 'پانزده', 'شانزده', 'هفده', 'هجده', 'نوزده'];
    const T = ['', '', 'بیست', 'سی', 'چهل', 'پنجاه', 'شصت', 'هفتاد', 'هشتاد', 'نود'];
    const H = ['', 'صد', 'دویست', 'سیصد', 'چهارصد', 'پانصد', 'ششصد', 'هفتصد', 'هشتصد', 'نهصد'];
    const S = ['', 'هزار', 'میلیون', 'میلیارد', 'تریلیون', 'کوادریلیون'];
    const w3 = n => { const p = [], h = Math.floor(n / 100), r = n % 100; if (h) p.push(H[h]); if (r && r < 20) p.push(O[r]); else if (r) { p.push(T[Math.floor(r / 10)]); if (r % 10) p.push(O[r % 10]); } return p.join(' و '); };
    const words = ds => { ds = ds.replace(/^0+(?=\d)/, ''); if (/^0*$/.test(ds)) return 'صفر'; const g = []; for (let i = ds.length; i > 0; i -= 3) g.unshift(parseInt(ds.slice(Math.max(0, i - 3), i))); return g.map((n, i) => { const sc = g.length - 1 - i; return n ? w3(n) + (S[sc] ? ' ' + S[sc] : '') : ''; }).filter(Boolean).join(' و '); };
    const normDigits = s => s.replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632);

    /* ---------- رنگ ---------- */
    const h2r = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return /^[0-9a-fA-F]{6}$/.test(h) ? [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)) : null; };
    const r2h = (r, g, b) => '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
    const r2hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s * 100, l * 100]; };
    const hsl2r = (h, s, l) => { h = ((h % 360) + 360) % 360; s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return [f(0) * 255, f(8) * 255, f(4) * 255]; };
    const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
    const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };

    /* ---------- معدل ---------- */
    let gpaRows = [];
    const gpaHtml = () => gpaRows.map((r, i) => `<div class="unit-row" style="margin-bottom:8px"><input type="number" class="form-control" placeholder="${L('واحد', 'Units')}" min="0" value="${r.u}" oninput="Tools2.gpaSet(${i},'u',this.value)"><input type="number" class="form-control" placeholder="${L('نمره', 'Grade')}" min="0" max="20" step="0.01" value="${r.g}" oninput="Tools2.gpaSet(${i},'g',this.value)"><button class="copy-btn" style="margin:0" onclick="Tools2.gpaDel(${i})" aria-label="x">×</button></div>`).join('');

    /* ---------- متن ---------- */
    let tfUndo = [];

    window.Tools2 = {
        numwords() {
            const raw = normDigits(($('nwIn').value || '').replace(/[,٬\s،]/g, '')), unit = $('nwUnit').value;
            if (!raw) return Utils.hideResult('resBox');
            const m = raw.match(/^(-)?(\d+)(\.\d*)?$/);
            if (!m) return Utils.showResult('resBox', `<div class="result-value" style="font-size:1rem">${L('فقط عدد وارد کنید', 'Enter digits only')}</div>`);
            if (m[2].replace(/^0+/, '').length > 18) return Utils.showResult('resBox', `<div class="result-value" style="font-size:1rem">${L('حداکثر ۱۸ رقم', 'Max 18 digits')}</div>`);
            const big = BigInt(m[2]), u = unit === 'none' ? '' : ' ' + (unit === 'toman' ? 'تومان' : 'ریال');
            const txt = (m[1] && big ? 'منفی ' : '') + words(m[2]) + u;
            const other = unit === 'toman' ? `<div class="result-row"><span class="result-label">${L('معادل ریال', 'In Rial')}</span><strong>${(big * 10n).toLocaleString('fa-IR')}</strong></div>` : unit === 'rial' ? `<div class="result-row"><span class="result-label">${L('معادل تومان', 'In Toman')}</span><strong>${(big / 10n).toLocaleString('fa-IR')}</strong></div>` : '';
            Utils.showResult('resBox', `<div class="result-value" style="font-size:1.25rem;line-height:1.9" id="nwText">${txt}</div><div class="result-row"><span class="result-label">${L('عدد', 'Number')}</span><strong>${big.toLocaleString('fa-IR')}</strong></div>${other}${m[3] ? `<div class="result-sub">${L('بخش اعشاری نادیده گرفته شد', 'Decimal part ignored')}</div>` : ''}<button class="copy-btn" onclick="Utils.copy(document.getElementById('nwText').textContent, this)">${Utils.t().copy}</button>`);
        },
        pct() {
            const v = i => parseFloat(normDigits($(i).value || '')), f = x => isFinite(x) ? Number(x.toFixed(4)).toLocaleString(loc(), { maximumFractionDigits: 4 }) : '—';
            const put = (id, x, s) => { $(id).textContent = isFinite(x) ? f(x) + (s || '') : '—'; };
            put('pr1', v('p1a') * v('p1b') / 100); put('pr2', v('p2a') / v('p2b') * 100, '٪');
            const c = (v('p3b') - v('p3a')) / v('p3a') * 100; put('pr3', c, '٪'); $('pr3').style.color = c > 0 ? '#10b981' : c < 0 ? '#ef4444' : '';
        },
        gpaSet(i, k, val) { gpaRows[i][k] = val; Tools2.gpa(); },
        gpaAdd() { gpaRows.push({ u: '', g: '' }); $('gpaRows').innerHTML = gpaHtml(); },
        gpaDel(i) { if (gpaRows.length > 1) gpaRows.splice(i, 1); $('gpaRows').innerHTML = gpaHtml(); Tools2.gpa(); },
        gpa() {
            let su = 0, sg = 0;
            gpaRows.forEach(r => { const u = parseFloat(r.u), g = parseFloat(r.g); if (u > 0 && g >= 0 && g <= 20) { su += u; sg += u * g; } });
            const pu = parseFloat($('gpaPU').value), pg = parseFloat($('gpaPG').value), out = $('gpaRes');
            if (!su) { out.innerHTML = ''; return; }
            const term = sg / su, f = x => Number(x.toFixed(2)).toLocaleString(loc());
            let html = `<div class="result-value">${f(term)}</div><div class="result-sub">${L('معدل ترم', 'Term GPA')} — ${su.toLocaleString(loc())} ${L('واحد', 'units')}</div>`;
            if (pu > 0 && pg >= 0) html += `<div class="result-row"><span class="result-label">${L('معدل کل', 'Cumulative GPA')}</span><strong>${f((sg + pu * pg) / (su + pu))}</strong></div><div class="result-row"><span class="result-label">${L('کل واحدها', 'Total units')}</span><strong>${(su + pu).toLocaleString(loc())}</strong></div>`;
            if (fa() && term < 12) html += `<div class="result-sub" style="color:#ef4444">معدل کمتر از ۱۲ است (در اغلب دانشگاه‌ها مشروطی)</div>`;
            out.innerHTML = `<div class="result-card active" style="display:block">${html}</div>`;
        },
        json(mode) {
            const src = $('jsIn').value, st = $('jsStat'), out = $('jsOut');
            if (!src.trim()) { out.value = ''; st.textContent = ''; return; }
            try {
                let o = JSON.parse(src);
                if ($('jsSort').checked) { const so = x => Array.isArray(x) ? x.map(so) : x && typeof x === 'object' ? Object.keys(x).sort().reduce((a, k) => (a[k] = so(x[k]), a), {}) : x; o = so(o); }
                const ind = $('jsInd').value; out.value = mode === 'min' ? JSON.stringify(o) : JSON.stringify(o, null, ind === 'tab' ? '\t' : +ind);
                st.style.color = '#10b981'; st.textContent = '✓ ' + L('JSON معتبر است', 'Valid JSON') + ' — ' + out.value.length.toLocaleString(loc()) + ' ' + L('کاراکتر', 'chars');
            } catch (e) {
                const p = (e.message.match(/position (\d+)/) || [])[1]; let where = '';
                if (p !== undefined) { const b = src.slice(0, +p).split('\n'); where = ` (${L('خط', 'line')} ${b.length}, ${L('ستون', 'col')} ${b[b.length - 1].length + 1})`; }
                out.value = ''; st.style.color = '#ef4444'; st.textContent = '✗ ' + e.message + where;
            }
        },
        enc() {
            const m = $('encMode').value, s = $('encIn').value, out = $('encOut'), st = $('encStat'); st.textContent = '';
            const bytes = x => new TextEncoder().encode(x), str = b => new TextDecoder('utf-8', { fatal: true }).decode(b);
            try {
                let r = '';
                if (m === 'b64e') r = btoa(Array.from(bytes(s), b => String.fromCharCode(b)).join(''));
                else if (m === 'b64d') { const t = s.trim().replace(/-/g, '+').replace(/_/g, '/'); r = str(Uint8Array.from(atob(t + '='.repeat((4 - t.length % 4) % 4)), c => c.charCodeAt(0))); }
                else if (m === 'urle') r = encodeURIComponent(s);
                else if (m === 'urld') r = decodeURIComponent(s.replace(/\+/g, ' '));
                else if (m === 'hexe') r = Array.from(bytes(s), b => b.toString(16).padStart(2, '0')).join(' ');
                else if (m === 'hexd') { const h = s.replace(/[^0-9a-fA-F]/g, ''); if (h.length % 2) throw new Error('odd'); r = str(Uint8Array.from(h.match(/../g) || [], x => parseInt(x, 16))); }
                else if (m === 'htmle') r = Utils.esc(s);
                else r = new DOMParser().parseFromString(s, 'text/html').documentElement.textContent;
                out.value = r;
            } catch (e) { out.value = ''; st.textContent = '✗ ' + L('ورودی برای این نوع تبدیل معتبر نیست', 'Invalid input for this mode'); }
        },
        encSwap() { const o = $('encOut').value; if (!o) return; $('encIn').value = o; const mm = { b64e: 'b64d', b64d: 'b64e', urle: 'urld', urld: 'urle', hexe: 'hexd', hexd: 'hexe', htmle: 'htmld', htmld: 'htmle' }; $('encMode').value = mm[$('encMode').value]; Tools2.enc(); },
        color(src) {
            let hex = src === 'pick' ? $('colPick').value : $('colHex').value.trim(); if (hex[0] !== '#') hex = '#' + hex;
            const rgb = h2r(hex), out = $('colOut'); if (!rgb) { out.innerHTML = `<div class="result-sub" style="color:#ef4444">${L('کد رنگ معتبر نیست', 'Invalid color')}</div>`; return; }
            hex = r2h(...rgb); if (src !== 'pick') $('colPick').value = hex; if (src === 'pick') $('colHex').value = hex;
            const [h, s, l] = r2hsl(...rgb), R = Math.round, row = (lb, v) => `<div class="result-row"><span class="result-label">${lb}</span><button class="copy-btn" style="margin:0;direction:ltr" onclick="Utils.copy('${v}', this)">${v}</button></div>`;
            const sw = (hh, ss, ll) => { const c = r2h(...hsl2r(hh, ss, ll)); return `<button aria-label="${c}" title="${c}" onclick="Tools2.setColor('${c}')" style="width:44px;height:44px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:${c};cursor:pointer"></button>`; };
            const ct = (bg, lb) => { const r = ratio(rgb, bg); return `<div class="result-row"><span class="result-label">${lb}</span><strong>${r.toFixed(2)} : 1 — ${r >= 7 ? 'AAA ✓' : r >= 4.5 ? 'AA ✓' : r >= 3 ? 'AA Large' : '✗'}</strong></div>`; };
            out.innerHTML = `<div style="height:70px;border-radius:16px;background:${hex};margin:14px 0;box-shadow:0 8px 30px -8px ${hex}"></div>${row('HEX', hex.toUpperCase())}${row('RGB', `rgb(${rgb.join(', ')})`)}${row('HSL', `hsl(${R(h)}, ${R(s)}%, ${R(l)}%)`)}<h5 style="margin:16px 0 8px;color:var(--accent)">${L('پالت هماهنگ', 'Harmonies')}</h5><div class="plus-chips">${sw(h + 180, s, l)}${sw(h + 120, s, l)}${sw(h + 240, s, l)}${sw(h - 30, s, l)}${sw(h + 30, s, l)}${sw(h, s, Math.min(95, l + 20))}${sw(h, s, Math.max(5, l - 20))}</div><h5 style="margin:16px 0 8px;color:var(--accent)">${L('کنتراست متن', 'Text contrast')}</h5>${ct([255, 255, 255], L('با متن سفید', 'With white'))}${ct([0, 0, 0], L('با متن مشکی', 'With black'))}`;
        },
        setColor(c) { $('colHex').value = c; Tools2.color('hex'); },
        tf(op) {
            const el = $('tfIn'); if (op === 'undo') { if (tfUndo.length) el.value = tfUndo.pop(); Tools2.tfCount(); return; }
            tfUndo.push(el.value); if (tfUndo.length > 30) tfUndo.shift(); let v = el.value;
            const dg = (s, base) => s.replace(/[0-9۰-۹٠-٩]/g, d => { const n = d.charCodeAt(0); const x = n >= 1776 ? n - 1776 : n >= 1632 ? n - 1632 : n - 48; return String.fromCharCode(base + x); });
            const ops = { yk: s => s.replace(/ي/g, 'ی').replace(/ى/g, 'ی').replace(/ك/g, 'ک'), fa: s => dg(s, 1776), en: s => dg(s, 48), ar: s => dg(s, 1632),
                spaces: s => s.replace(/[ \t\u00a0]+/g, ' ').split('\n').map(x => x.trim()).join('\n').replace(/\n{3,}/g, '\n\n').trim(),
                upper: s => s.toUpperCase(), lower: s => s.toLowerCase(), dedupe: s => [...new Set(s.split('\n'))].join('\n'),
                sort: s => s.split('\n').sort((a, b) => a.localeCompare(b, 'fa')).join('\n') };
            el.value = ops[op](v); Tools2.tfCount();
        },
        tfCount() { const e = $('tfCount'), t = $('tfIn').value; if (e) e.textContent = t.length.toLocaleString(loc()) + ' ' + L('کاراکتر', 'chars') + ' — ' + (t.trim() ? t.trim().split(/\s+/).length : 0).toLocaleString(loc()) + ' ' + L('کلمه', 'words'); }
    };

    /* ---------- صفحه‌ی هر ابزار ---------- */
    const ta = (id, extra) => `<textarea id="${id}" class="form-control" rows="6" style="direction:ltr;font-family:monospace;min-height:130px;${extra || ''}"`;
    const chips = a => `<div class="plus-chips" style="margin:10px 0">${a.map(([o, l]) => `<button class="copy-btn" style="margin:0" onclick="Tools2.tf('${o}')">${l}</button>`).join('')}</div>`;
    const PAGES = {
        numwords: () => `<div class="form-group"><label>${L('عدد', 'Number')}</label><input type="text" inputmode="numeric" id="nwIn" class="form-control" placeholder="${L('مثلاً ۱۲٬۳۵۰٬۰۰۰', 'e.g. 12,350,000')}" oninput="Tools2.numwords()"></div><div class="form-group"><label>${L('واحد', 'Unit')}</label><select id="nwUnit" class="custom-select" onchange="Tools2.numwords()"><option value="rial">${L('ریال', 'Rial')}</option><option value="toman">${L('تومان', 'Toman')}</option><option value="none">${L('بدون واحد', 'No unit')}</option></select></div><div id="resBox" class="result-card"></div>`,
        percent: () => { const blk = (n, a, b, t, ra, rb) => `<div class="form-group" style="margin-bottom:22px"><label>${t}</label><div class="unit-row"><input type="text" inputmode="decimal" id="p${n}a" class="form-control" placeholder="${ra}" oninput="Tools2.pct()"><input type="text" inputmode="decimal" id="p${n}b" class="form-control" placeholder="${rb}" oninput="Tools2.pct()"></div><div class="result-value" id="pr${n}" style="font-size:1.4rem;margin-top:8px">—</div></div>`; return blk(1, 0, 0, L('الف) ... درصدِ ... چقدر است؟', 'A) X percent of Y'), L('درصد', '%'), L('عدد', 'Number')) + blk(2, 0, 0, L('ب) ... چند درصدِ ... است؟', 'B) X is what % of Y'), L('عدد اول', 'X'), L('عدد دوم', 'Y')) + blk(3, 0, 0, L('ج) تغییر درصدی از ... به ...', 'C) Percent change from X to Y'), L('از', 'From'), L('به', 'To')); },
        gpa: () => { gpaRows = [{ u: '', g: '' }, { u: '', g: '' }, { u: '', g: '' }]; return `<div class="form-group"><label>${L('درس‌ها (واحد و نمره)', 'Courses (units & grade)')}</label><div id="gpaRows">${gpaHtml()}</div><button class="copy-btn" onclick="Tools2.gpaAdd()">+ ${L('افزودن درس', 'Add course')}</button></div><div class="form-group"><label>${L('اختیاری: سوابق قبلی', 'Optional: previous record')}</label><div class="unit-row"><input type="number" id="gpaPG" class="form-control" placeholder="${L('معدل کل قبلی', 'Prev. GPA')}" min="0" max="20" step="0.01" oninput="Tools2.gpa()"><input type="number" id="gpaPU" class="form-control" placeholder="${L('واحدهای گذرانده', 'Prev. units')}" min="0" oninput="Tools2.gpa()"></div></div><div id="gpaRes"></div>`; },
        json: () => `<div class="form-group"><label>JSON</label>${ta('jsIn')} placeholder='{"name":"Ali","age":25}' oninput="Tools2.json('format')"></textarea></div><div class="unit-row" style="margin-bottom:10px"><select id="jsInd" class="custom-select" onchange="Tools2.json('format')"><option value="2">${L('۲ فاصله', '2 spaces')}</option><option value="4">${L('۴ فاصله', '4 spaces')}</option><option value="tab">Tab</option></select><label style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="jsSort" onchange="Tools2.json('format')"> ${L('مرتب‌سازی کلیدها', 'Sort keys')}</label></div><div class="plus-chips"><button class="action-btn" style="flex:1" onclick="Tools2.json('format')">${L('زیباسازی', 'Beautify')}</button><button class="action-btn outline" style="flex:1" onclick="Tools2.json('min')">${L('فشرده', 'Minify')}</button></div><div id="jsStat" class="result-sub" style="margin:12px 0;direction:ltr;text-align:start"></div><div class="form-group"><label>${L('خروجی', 'Output')}</label>${ta('jsOut')} readonly></textarea></div><button class="copy-btn" onclick="Utils.copy(document.getElementById('jsOut').value, this)">${Utils.t().copy}</button>`,
        encode: () => `<div class="form-group"><label>${L('نوع تبدیل', 'Mode')}</label><select id="encMode" class="custom-select" onchange="Tools2.enc()"><option value="b64e">Base64 ${L('رمزگذاری', 'Encode')}</option><option value="b64d">Base64 ${L('رمزگشایی', 'Decode')}</option><option value="urle">URL ${L('رمزگذاری', 'Encode')}</option><option value="urld">URL ${L('رمزگشایی', 'Decode')}</option><option value="hexe">Hex ${L('رمزگذاری', 'Encode')}</option><option value="hexd">Hex ${L('رمزگشایی', 'Decode')}</option><option value="htmle">HTML ${L('رمزگذاری', 'Escape')}</option><option value="htmld">HTML ${L('رمزگشایی', 'Unescape')}</option></select></div><div class="form-group"><label>${L('ورودی', 'Input')}</label>${ta('encIn', 'direction:auto')} oninput="Tools2.enc()"></textarea></div><div id="encStat" class="result-sub" style="color:#ef4444"></div><div class="form-group"><label>${L('خروجی', 'Output')}</label>${ta('encOut', 'direction:auto')} readonly></textarea></div><div class="plus-chips"><button class="copy-btn" onclick="Utils.copy(document.getElementById('encOut').value, this)">${Utils.t().copy}</button><button class="copy-btn" onclick="Tools2.encSwap()">⇄ ${L('خروجی را ورودی کن', 'Use output as input')}</button></div>`,
        color: () => { setTimeout(() => Tools2.color('hex'), 0); return `<div class="form-group"><label>${L('رنگ', 'Color')}</label><div class="unit-row"><input type="color" id="colPick" value="#a855f7" style="height:48px;min-width:64px;border-radius:12px;border:none;background:none;cursor:pointer" oninput="Tools2.color('pick')"><input type="text" id="colHex" class="form-control" value="#a855f7" style="direction:ltr" oninput="Tools2.color('hex')" placeholder="#a855f7"></div></div><div id="colOut"></div>`; },
        textfix: () => { tfUndo = []; setTimeout(Tools2.tfCount, 0); return `<div class="form-group"><label>${L('متن', 'Text')}</label><textarea id="tfIn" class="form-control" rows="8" style="min-height:160px" placeholder="${L('متن را اینجا بچسبانید...', 'Paste text here...')}" oninput="Tools2.tfCount()"></textarea><div id="tfCount" class="result-sub" style="margin-top:6px"></div></div>${chips([['yk', 'ي ك ← ی ک'], ['fa', L('ارقام ← فارسی', 'Digits → Persian')], ['en', L('ارقام ← انگلیسی', 'Digits → English')], ['ar', L('ارقام ← عربی', 'Digits → Arabic')], ['spaces', L('تمیزکردن فاصله‌ها', 'Clean spaces')], ['dedupe', L('حذف خطوط تکراری', 'Remove duplicate lines')], ['sort', L('مرتب‌سازی خطوط', 'Sort lines')], ['upper', 'ABC'], ['lower', 'abc'], ['undo', '↩ ' + L('بازگردانی', 'Undo')]])}<button class="action-btn" onclick="Utils.copy(document.getElementById('tfIn').value, this)">${Utils.t().copy}</button>`; }
    };
    const oh = Tools.html;
    Tools.html = function (id) { return PAGES[id] ? PAGES[id]() : oh.apply(this, arguments); };
})();
