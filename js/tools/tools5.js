/* tools5.js — سه ابزار جدید: تولید هش، مقایسه‌ی متن، مبدل سرعت اینترنت */
(function () {
    const fa = () => AppState.lang === 'fa';
    const L = (a, b) => fa() ? a : b;
    const $ = id => document.getElementById(id);
    const loc = () => fa() ? 'fa-IR' : 'en-US';
    const N = (n, d) => Number(n).toLocaleString(loc(), { maximumFractionDigits: d == null ? 2 : d });
    const ic = {
        hash: '<rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path>',
        diff: '<path d="M16 3h5v5"></path><path d="M4 20L21 3"></path><path d="M21 16v5h-5"></path><path d="M15 15l6 6"></path><path d="M4 4l5 5"></path>',
        speed: '<path d="M12 14l4-4"></path><path d="M3.34 19a10 10 0 1 1 17.32 0"></path>'
    };
    TOOLS.push(
        { id: 'hash', cat: 'text', title: 'تولید هش (MD5 / SHA)', color: '#475569', desc: 'هش متن یا فایل با MD5، SHA-1، SHA-256 و SHA-512.', icon: ic.hash },
        { id: 'textdiff', cat: 'text', title: 'مقایسه‌ی دو متن', color: '#f43f5e', desc: 'تفاوت دو متن را کلمه‌به‌کلمه نشان می‌دهد.', icon: ic.diff },
        { id: 'speed', cat: 'fun', title: 'مبدل سرعت اینترنت', color: '#0284c7', desc: 'تبدیل Mbps و MB/s و محاسبه‌ی زمان دانلود فایل.', icon: ic.speed }
    );
    const favs = Store.getJSON('favorites', []);
    AppState.favorites = Array.isArray(favs) ? favs.filter(id => TOOLS.some(t => t.id === id)) : [];
    Object.assign(TOOLS_EN, {
        hash: { title: 'Hash Generator (MD5 / SHA)', desc: 'Hash text or files with MD5, SHA-1, SHA-256 and SHA-512.' },
        textdiff: { title: 'Text Compare', desc: 'Shows the word-by-word difference between two texts.' },
        speed: { title: 'Internet Speed Converter', desc: 'Convert Mbps and MB/s and estimate download time.' }
    });
    const D = {
        hash: ['هش یک اثرانگشت ثابت از داده است؛ با کوچک‌ترین تغییر، هش کاملاً عوض می‌شود. برای بررسی سلامت فایل یا مقایسه‌ی رمزها مفید است. هش‌ها برگشت‌پذیر نیستند.', ['متن را بنویسید یا فایل را انتخاب کنید.', 'نتیجه‌ی هر الگوریتم فوراً نمایش داده می‌شود.', 'با دکمه‌ی کپی مقدار را بردارید.'], ['MD5، SHA-1، SHA-256، SHA-512', 'هش فایل روی دستگاه', 'بدون ارسال داده']],
        textdiff: ['دو متن را کنار هم می‌گذارد و کلمات حذف‌شده و اضافه‌شده را رنگی نشان می‌دهد.', ['متن اول و دوم را در دو کادر بچسبانید.', 'تفاوت‌ها خودکار نمایش داده می‌شود.'], ['مقایسه‌ی کلمه‌به‌کلمه', 'شمارش تغییرات', 'مناسب ویرایش مقاله و قرارداد']],
        speed: ['سرعت اینترنت را بین Mbps (مگابیت) و MB/s (مگابایت) تبدیل می‌کند و زمان دانلود یک فایل را حساب می‌کند.', ['سرعت اینترنت و واحد آن را وارد کنید.', 'حجم فایل را بنویسید تا زمان دانلود نمایش داده شود.'], ['تبدیل Mbps و MB/s', 'زمان دانلود فایل', 'سرعت واقعی کمتر از نظری است']]
    };
    const DE = {
        hash: ['A hash is a fixed fingerprint of data; any tiny change produces a totally different hash. Useful for checking file integrity. Hashes cannot be reversed.', ['Type text or choose a file.', 'Each algorithm result appears instantly.', 'Copy the value you need.'], ['MD5, SHA-1, SHA-256, SHA-512', 'File hashing on your device', 'Nothing is uploaded']],
        textdiff: ['Places two texts side by side and highlights added and removed words.', ['Paste the first and second text.', 'Differences appear automatically.'], ['Word-by-word compare', 'Change count', 'Good for editing documents']],
        speed: ['Converts internet speed between Mbps (megabits) and MB/s (megabytes) and estimates download time for a file.', ['Enter the speed and its unit.', 'Enter the file size to see the download time.'], ['Mbps and MB/s conversion', 'Download time', 'Real speed is usually lower than advertised']]
    };
    window.PLUS_D = Object.assign(window.PLUS_D || {}, { hash: D.hash, textdiff: D.textdiff, speed: D.speed });
    window.PLUS_D_EN = Object.assign(window.PLUS_D_EN || {}, { hash: DE.hash, textdiff: DE.textdiff, speed: DE.speed });

    /* ---------- MD5 (پیاده‌سازی استاندارد RFC 1321، چون crypto.subtle از MD5 پشتیبانی نمی‌کند) ---------- */
    function md5(bytes) {
        const K = [], S = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
        for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) >>> 0;
        const len = bytes.length, withOne = len + 9, padded = new Uint8Array(Math.ceil(withOne / 64) * 64);
        padded.set(bytes); padded[len] = 0x80;
        const bits = len * 8, dv = new DataView(padded.buffer);
        dv.setUint32(padded.length - 8, bits >>> 0, true); dv.setUint32(padded.length - 4, Math.floor(bits / 4294967296), true);
        let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
        const rol = (x, c) => (x << c) | (x >>> (32 - c));
        for (let off = 0; off < padded.length; off += 64) {
            const M = []; for (let i = 0; i < 16; i++) M[i] = dv.getUint32(off + i * 4, true);
            let A = a0, B = b0, C = c0, Dd = d0;
            for (let i = 0; i < 64; i++) {
                let F, g;
                if (i < 16) { F = (B & C) | (~B & Dd); g = i; }
                else if (i < 32) { F = (Dd & B) | (~Dd & C); g = (5 * i + 1) % 16; }
                else if (i < 48) { F = B ^ C ^ Dd; g = (3 * i + 5) % 16; }
                else { F = C ^ (B | ~Dd); g = (7 * i) % 16; }
                F = (F + A + K[i] + M[g]) >>> 0;
                A = Dd; Dd = C; C = B; B = (B + rol(F, S[i])) >>> 0;
            }
            a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + Dd) >>> 0;
        }
        const out = new Uint8Array(16), ov = new DataView(out.buffer);
        [a0, b0, c0, d0].forEach((v, i) => ov.setUint32(i * 4, v, true));
        return Array.from(out, b => b.toString(16).padStart(2, '0')).join('');
    }
    async function shaHex(alg, bytes) {
        if (!(window.crypto && crypto.subtle)) throw new Error('nosubtle');
        const buf = await crypto.subtle.digest(alg, bytes);
        return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
    }
    async function hashAll(bytes) {
        const out = { MD5: md5(bytes) };
        for (const [k, alg] of [['SHA-1', 'SHA-1'], ['SHA-256', 'SHA-256'], ['SHA-512', 'SHA-512']]) {
            try { out[k] = await shaHex(alg, bytes); } catch (e) { out[k] = null; }
        }
        return out;
    }
    let fileBytes = null, fileName = '';
    const rowH = (k, v) => v ? `<div class="result-row" style="align-items:flex-start"><span class="result-label" style="min-width:70px">${k}</span><code style="direction:ltr;word-break:break-all;font-size:.72rem;flex:1;text-align:left">${v}</code><button class="copy-btn" style="margin:0 8px 0 0" onclick="Utils.copy('${v}', this)">${Utils.t().copy}</button></div>` : `<div class="result-row"><span class="result-label">${k}</span><small>${L('در این مرورگر پشتیبانی نمی‌شود (نیاز به اتصال امن HTTPS)', 'Not supported here (needs HTTPS)')}</small></div>`;

    /* ---------- مقایسه‌ی کلمه‌ای (LCS) ---------- */
    function diffWords(a, b) {
        const A = a.split(/(\s+)/), B = b.split(/(\s+)/);
        const n = A.length, m = B.length;
        if (n * m > 4e6) return null;
        const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
        for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
        const out = []; let i = 0, j = 0;
        while (i < n && j < m) {
            if (A[i] === B[j]) { out.push(['s', A[i]]); i++; j++; }
            else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push(['d', A[i]]); i++; }
            else { out.push(['a', B[j]]); j++; }
        }
        while (i < n) out.push(['d', A[i++]]); while (j < m) out.push(['a', B[j++]]);
        return out;
    }
    const esc = Utils.esc;

    window.Tools5 = {
        async hashText() {
            const t = $('hashIn').value; if (!t) return Utils.hideResult('resBox');
            const h = await hashAll(new TextEncoder().encode(t));
            Utils.showResult('resBox', rowH('MD5', h.MD5) + rowH('SHA-1', h['SHA-1']) + rowH('SHA-256', h['SHA-256']) + rowH('SHA-512', h['SHA-512']));
        },
        async hashFile(input) {
            const f = input.files[0]; if (!f) return;
            fileName = f.name; fileBytes = new Uint8Array(await f.arrayBuffer());
            const h = await hashAll(fileBytes);
            Utils.showResult('resBox', `<div class="result-sub" style="margin-bottom:8px">📄 ${esc(f.name)} — ${N(f.size / 1048576, 2)} MB</div>` + rowH('MD5', h.MD5) + rowH('SHA-1', h['SHA-1']) + rowH('SHA-256', h['SHA-256']) + rowH('SHA-512', h['SHA-512']));
        },
        diff() {
            const a = $('dfA').value, b = $('dfB').value, out = $('dfOut');
            if (!a && !b) { out.innerHTML = ''; return; }
            const d = diffWords(a, b);
            if (!d) { out.innerHTML = `<div class="result-sub" style="color:#ef4444">${L('متن‌ها خیلی طولانی‌اند؛ کوتاه‌ترش کنید.', 'Texts are too long; shorten them.')}</div>`; return; }
            const added = d.filter(x => x[0] === 'a' && x[1].trim()).length, removed = d.filter(x => x[0] === 'd' && x[1].trim()).length;
            const html = d.map(([t, s]) => t === 's' ? esc(s) : t === 'a' ? `<mark style="background:rgba(16,185,129,.28);border-radius:4px">${esc(s)}</mark>` : `<mark style="background:rgba(239,68,68,.25);text-decoration:line-through;border-radius:4px">${esc(s)}</mark>`).join('');
            out.innerHTML = `<div class="result-card active" style="display:block"><div class="result-row"><span class="result-label">${L('اضافه‌شده', 'Added')}</span><strong style="color:#10b981">${N(added, 0)}</strong></div><div class="result-row"><span class="result-label">${L('حذف‌شده', 'Removed')}</span><strong style="color:#ef4444">${N(removed, 0)}</strong></div><div style="line-height:2;margin-top:12px;direction:auto;white-space:pre-wrap">${html || L('متن‌ها یکسان‌اند ✓', 'Texts are identical ✓')}</div></div>`;
        },
        spd() {
            const v = parseFloat(($('spV').value || '').replace(/[,٬]/g, '')), u = $('spU').value, sz = parseFloat(($('spS').value || '').replace(/[,٬]/g, '')), su = $('spSU').value, out = $('spOut');
            if (!(v > 0)) { out.innerHTML = ''; return; }
            const mbps = u === 'mbps' ? v : u === 'kbps' ? v / 1000 : v * 8;      // هر مگابایت بر ثانیه = ۸ مگابیت
            const MBs = mbps / 8, mbit = mbps;
            let dl = '';
            if (sz > 0) {
                const sizeMb = su === 'GB' ? sz * 1024 * 8 : sz * 8; // بر حسب مگابیت
                const sec = sizeMb / mbit, h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = Math.round(sec % 60);
                dl = `<div class="result-row"><span class="result-label">${L('زمان دانلود تقریبی', 'Approx. download time')}</span><strong>${h ? N(h, 0) + (fa() ? ' ساعت ' : 'h ') : ''}${N(m, 0)}${fa() ? ' دقیقه ' : 'm '}${N(s, 0)}${fa() ? ' ثانیه' : 's'}</strong></div>`;
            }
            out.innerHTML = `<div class="result-card active" style="display:block"><div class="result-value" style="font-size:1.3rem">${N(mbit)} Mbps</div><div class="result-sub">= ${N(MBs)} MB/s (${L('سرعت نظری', 'theoretical')})</div>${dl}<div class="result-sub">${L('سرعت واقعی معمولاً ۷۰ تا ۹۰٪ سرعت اعلام‌شده است.', 'Real speed is usually 70–90% of the advertised speed.')}</div></div>`;
        }
    };

    const ta = (id, ph) => `<textarea id="${id}" class="form-control" rows="5" placeholder="${ph}" style="min-height:120px"></textarea>`;
    const PAGES = {
        hash: () => `<div class="form-group"><label>${L('متن', 'Text')}</label>${ta('hashIn', L('متن را اینجا بنویسید...', 'Type text...')).replace('<textarea', '<textarea oninput="Tools5.hashText()"')}</div><label class="upload-area" style="margin-bottom:12px"><input type="file" onchange="Tools5.hashFile(this)"><span>📄 ${L('یا یک فایل انتخاب کنید', 'Or choose a file')}</span></label><div id="resBox" class="result-card"></div>`,
        textdiff: () => `<div class="form-group"><label>${L('متن اول', 'Text A')}</label>${ta('dfA', '').replace('<textarea', '<textarea oninput="Tools5.diff()"')}</div><div class="form-group"><label>${L('متن دوم', 'Text B')}</label>${ta('dfB', '').replace('<textarea', '<textarea oninput="Tools5.diff()"')}</div><div id="dfOut"></div>`,
        speed: () => `<div class="form-group"><label>${L('سرعت اینترنت', 'Internet speed')}</label><div class="unit-row"><input type="text" inputmode="decimal" id="spV" class="form-control" placeholder="100" oninput="Tools5.spd()"><select id="spU" class="custom-select" onchange="Tools5.spd()"><option value="mbps">Mbps</option><option value="kbps">Kbps</option><option value="mbs">MB/s</option></select></div></div><div class="form-group"><label>${L('حجم فایل (اختیاری)', 'File size (optional)')}</label><div class="unit-row"><input type="text" inputmode="decimal" id="spS" class="form-control" placeholder="1" oninput="Tools5.spd()"><select id="spSU" class="custom-select" onchange="Tools5.spd()"><option value="GB">GB</option><option value="MB">MB</option></select></div></div><div id="spOut"></div>`
    };
    const oh = Tools.html;
    Tools.html = function (id) { return PAGES[id] ? PAGES[id]() : oh.apply(this, arguments); };
    window.__md5 = md5;
})();
