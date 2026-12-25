/* plus.js — قابلیت‌های جدید: توضیحات کامل ابزارها، جدول اقساط، سود مرکب، پیش‌تنظیم تایمر،
   انیمیشن شمارش عدد، حفظ ورودی‌ها، اشتراک‌گذاری، «اخیراً استفاده‌شده»، دکمه‌ی نصب */
(function () {
    const $ = id => document.getElementById(id);
    const fa = () => AppState.lang === 'fa';
    const fmt = n => Utils.fmt(Math.round(n));
    const rl = n => fmt(n) + (fa() ? ' ریال' : ' Rial');
    const ico = t => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t.icon}</svg>`;
    const mark = (key, root, make) => { if (root.querySelector(`[data-plus="${key}"]`)) return null; const el = make(); if (el) el.setAttribute('data-plus', key); return el; };

    /* ---------- ۱) توضیحات کامل ابزارها ---------- */
    const D = Object.assign(window.PLUS_D || {}, {
        loan: ['قسط ماهانه‌ی وام را با روش اقساط مساوی (بانکی) حساب می‌کند و جدول بازپرداخت ماه‌به‌ماه را نشان می‌دهد.', ['مبلغ وام، نرخ سود سالانه و مدت را (به ماه) وارد کنید.', 'روی «محاسبه قسط» بزنید.', 'جدول را باز کنید تا سهم اصل و سود هر ماه را ببینید.'], ['قسط و مجموع سود', 'جدول اقساط کامل', 'نمودار سهم اصل و سود']],
        interest: ['سود سپرده را به دو روش ساده و مرکب (ماهانه) حساب می‌کند تا فرق آن‌ها را ببینید.', ['مبلغ، نرخ سود سالانه و مدت را وارد کنید.', '«محاسبه سود» برای سود ساده و «محاسبه سود مرکب» برای سود روی سود.'], ['مقایسه ساده و مرکب', 'مبلغ نهایی سپرده', 'حفظ آخرین ورودی‌ها']],
        vat: ['مالیات بر ارزش افزوده و تخفیف را روی یک مبلغ حساب می‌کند.', ['مبلغ و درصد را وارد کنید.', 'نوع محاسبه را انتخاب کنید و نتیجه را بگیرید.'], ['چند حالت محاسبه', 'کپی و اشتراک نتیجه', 'حفظ آخرین ورودی‌ها']],
        electric: ['مصرف انرژی و هزینه‌ی تقریبی وسایل برقی را برآورد می‌کند.', ['مشخصات خواسته‌شده را وارد کنید.', 'محاسبه را بزنید.'], ['برآورد مصرف و هزینه', 'مناسب مقایسه‌ی وسایل', 'اشتراک نتیجه']],
        calc: ['ماشین‌حساب مهندسی با پرانتز، توان، جذر، فاکتوریل، توابع مثلثاتی و لگاریتمی، ثابت‌های π و e، حافظه‌ی Ans و درصد هوشمند (۲۰۰+۱۰٪ می‌شود ۲۲۰).', ['با دکمه‌ها یا کیبورد عدد و عبارت را وارد کنید؛ پرانتزها خودکار بسته می‌شوند.', 'با دکمه‌ی DEG/RAD زاویه را بین درجه و رادیان عوض کنید.', 'Enter نتیجه، Backspace حذف، Esc پاک‌کردن.'], ['توابع sin/cos/tan/ln/log/√', 'توان، فاکتوریل، π و e', 'محاسبه‌ی امن بدون eval']],
        tdee: ['کالری روزانه‌ی موردنیاز بدن را با فرمول Mifflin-St Jeor و میزان فعالیت برآورد می‌کند.', ['جنسیت، سن، قد، وزن و سطح فعالیت را وارد کنید.', 'کالری نگهداری و اهداف کاهش یا افزایش وزن را ببینید.'], ['فرمول استاندارد', 'هدف کاهش/افزایش وزن', 'جایگزین مشاوره‌ی پزشک نیست']],
        water: ['مقدار آب موردنیاز روزانه را بر اساس وزن و فعالیت برآورد می‌کند.', ['وزن و میزان فعالیت را وارد کنید.', 'مقدار پیشنهادی را ببینید.'], ['حفظ ورودی‌ها', 'اشتراک نتیجه', 'محاسبه‌ی فوری']],
        breath: ['تمرین تنفس هدایت‌شده با دایره‌ی متحرک برای آرام‌شدن.', ['شروع را بزنید.', 'با بزرگ و کوچک‌شدن دایره دم و بازدم کنید.'], ['راهنمای تصویری', 'کاهش استرس', 'قابل توقف در هر لحظه']],
        bmi: ['شاخص توده‌ی بدنی را حساب و وضعیت وزن را دسته‌بندی می‌کند، همراه با بازه‌ی وزن سالم برای قد شما.', ['وزن (کیلوگرم) و قد (سانتی‌متر) را وارد کنید.', 'نتیجه و بازه‌ی وزن ایده‌آل را ببینید.'], ['دسته‌بندی وضعیت', 'بازه‌ی وزن ایده‌آل', 'تعداد کیلوی اختلاف']],
        datediff: ['فاصله‌ی دقیق دو تاریخ شمسی را به سال، ماه، روز و مجموع روز حساب می‌کند.', ['تاریخ شروع و پایان را انتخاب کنید.', 'نتیجه خودکار نمایش داده می‌شود.'], ['محاسبه‌ی دقیق با سال کبیسه', 'مجموع روزها', 'کپی نتیجه']],
        workdays: ['روزهای کاری بین دو تاریخ را (بدون جمعه‌ها) می‌شمارد.', ['تاریخ شروع و پایان را انتخاب کنید.', 'تعداد روزهای کاری و تعطیل را ببینید.'], ['مناسب پروژه و مرخصی', 'سال کبیسه', 'اشتراک نتیجه']],
        age: ['سن دقیق را به سال، ماه و روز حساب می‌کند و روز هفته‌ی تولد و شمارش معکوس تا تولد بعدی را هم نشان می‌دهد.', ['تاریخ تولد شمسی را انتخاب کنید.', 'سن و اطلاعات تولد را ببینید.'], ['سن دقیق', 'روز هفته‌ی تولد', 'تولد بعدی']],
        worldclock: ['ساعت زنده‌ی شهرهای مهم جهان و اختلاف ساعت آن‌ها با تهران.', ['صفحه را باز کنید؛ ساعت‌ها هر ثانیه به‌روز می‌شوند.'], ['ساعت تابستانی خودکار', 'اختلاف با تهران', 'به‌روزرسانی زنده']],
        dateconvert: ['تبدیل دوطرفه‌ی تاریخ شمسی و میلادی با بررسی اعتبار تاریخ و سال کبیسه.', ['جهت تبدیل را انتخاب کنید.', 'تاریخ را وارد کنید و تبدیل را بزنید.'], ['دقیق و تست‌شده', 'اعتبارسنجی تاریخ', 'دو جهت']],
        word: ['تعداد کلمات و کاراکترهای متن را به‌صورت لحظه‌ای می‌شمارد.', ['متن را بنویسید یا Paste کنید.', 'آمار فوراً به‌روز می‌شود.'], ['شمارش لحظه‌ای', 'مناسب مقاله و پیامک', 'متن جایی ارسال نمی‌شود']],
        'img-resize': ['ابعاد عکس را با حفظ نسبت تصویر تغییر می‌دهد؛ همه چیز داخل مرورگر.', ['عکس را انتخاب یا بکشید و رها کنید.', 'عرض یا ارتفاع را بنویسید.', 'روی اعمال بزنید و دانلود کنید.'], ['حفظ نسبت', 'کشیدن و رها کردن', 'بدون آپلود']],
        'img-compress': ['حجم عکس را با تنظیم کیفیت کم می‌کند و حجم قبل و بعد را نشان می‌دهد.', ['عکس را انتخاب کنید.', 'کیفیت را تنظیم و فشرده کنید.'], ['نمایش درصد کاهش', 'پس‌زمینه‌ی سفید برای PNG شفاف', 'بدون آپلود']],
        'img-pdf': ['چند عکس را به‌ترتیب انتخاب، در یک PDF با صفحات A4 جمع می‌کند.', ['عکس‌ها را انتخاب کنید.', 'روی ساخت PDF بزنید و دانلود کنید.'], ['حفظ ترتیب', 'قرارگیری وسط صفحه', 'بدون کتابخانه‌ی خارجی']],
        unit: ['تبدیل واحد در ۱۰ دسته: طول، جرم، دما، حجم، مساحت، سرعت، داده، زمان، فشار و انرژی.', ['دسته و واحدها را انتخاب کنید.', 'عدد را بنویسید؛ نتیجه فوری است.', 'با ⇄ جای واحدها را عوض کنید.'], ['۱۰ دسته', 'دکمه‌ی جابه‌جایی', 'دقت بالا']],
        password: ['رمز تصادفی امن با تولیدکننده‌ی رمزنگاری مرورگر می‌سازد و قدرت آن را نشان می‌دهد.', ['طول و نوع کاراکترها را انتخاب کنید.', 'رمز را بسازید و کپی کنید.'], ['نمایش قدرت رمز', 'حداقل یک کاراکتر از هر دسته', 'بدون ذخیره یا ارسال']],
        qrcode: ['از متن، لینک، اطلاعات وای‌فای یا کارت ویزیت (vCard) کد QR می‌سازد؛ با اسکن، گوشی مستقیم به وای‌فای وصل می‌شود یا مخاطب را ذخیره می‌کند.', ['نوع QR (متن، وای‌فای یا کارت ویزیت) را انتخاب کنید.', 'اطلاعات لازم را وارد کنید.', 'QR را بسازید و PNG را دانلود کنید.'], ['متن، وای‌فای و کارت ویزیت', 'پشتیبانی فارسی', 'دانلود PNG']],
        timer: ['تایمر شمارش معکوس با توقف و ادامه، هشدار صوتی و ویبره.', ['زمان را وارد یا یکی از پیش‌تنظیم‌ها را بزنید.', 'شروع، توقف یا بازنشانی.'], ['پیش‌تنظیم سریع', 'توقف و ادامه', 'صدا و ویبره']],
        wheel: ['بین گزینه‌ها عادلانه و تصادفی انتخاب می‌کند؛ تا ۳۰ گزینه با رنگ دلخواه.', ['گزینه‌ها را اضافه یا ویرایش کنید.', 'گردونه را بچرخانید.'], ['انتخاب تصادفی امن', 'رنگ دلخواه', 'انیمیشن چرخش']]
    });
    function details(id) {
        const box = $('dynamicDesc'); if (!box) return;
        const en = AppState.lang !== 'fa', d = (en ? window.PLUS_D_EN || {} : D)[id]; if (!d) return;
        if (box.querySelector('.plus-details[data-lang="' + AppState.lang + '"]')) return;
        const T = en ? ['About this tool', 'How to use', 'Features', '🔒 All processing happens in your browser.', 'FAQ'] : ['درباره این ابزار', 'نحوه استفاده', 'قابلیت‌ها', '🔒 همه‌ی پردازش‌ها داخل مرورگر شما انجام می‌شود.', 'پرسش‌های متداول'];
        const f = ((en ? window.FAQ_EN : window.FAQ_FA) || {})[id] || [];
        const self = TOOLS.find(t => t.id === id);
        let rel = self ? TOOLS.filter(t => t.id !== id && t.cat === self.cat).slice(0, 4) : [];
        if (rel.length < 4) ['calc', 'age', 'loan', 'qrcode', 'password', 'calendar'].forEach(rid => { const t = TOOLS.find(x => x.id === rid); if (rel.length < 4 && rid !== id && t && !rel.some(r => r.id === rid)) rel.push(t); });
        const relHtml = rel.length ? `<div class="plus-related"><h5>${en ? 'Related tools' : 'ابزارهای مرتبط'}</h5><div class="plus-related-grid">${rel.map(t => `<button type="button" onclick="Router.openTool('${t.id}','${t.color}')">${ico(t)}<span>${Utils.getTool(t.id).title}</span></button>`).join('')}</div></div>` : '';
        box.innerHTML = `<div class="plus-details" data-lang="${AppState.lang}"><h4>${T[0]}</h4><p>${d[0]}</p><h5>${T[1]}</h5><ol>${d[1].map(x => `<li>${x}</li>`).join('')}</ol><h5>${T[2]}</h5><div class="plus-chips">${d[2].map(x => `<span>${x}</span>`).join('')}</div>${f.length ? `<h5>${T[4]}</h5>${f.map(q => `<details class="plus-faq"><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}` : ''}<small>${T[3]}</small>${relHtml}</div>`;
    }

    /* ---------- ۲) قابلیت‌های اضافه‌ی ابزارها ---------- */
    Object.assign(ToolLogic.unitData, {
        speed: { name: 'سرعت', units: { 'm/s': 1, 'km/h': 1000 / 3600, 'mph': 0.44704, 'knot': 1852 / 3600, 'ft/s': 0.3048 } },
        data: { name: 'داده', units: { 'B': 1, 'KB': 1024, 'MB': 1048576, 'GB': 1073741824, 'TB': 1099511627776, 'bit': 0.125 } },
        time: { name: 'زمان', units: { 's': 1, 'min': 60, 'h': 3600, 'day': 86400, 'week': 604800, 'month': 2629800, 'year': 31557600 } },
        pressure: { name: 'فشار', units: { 'Pa': 1, 'kPa': 1000, 'bar': 100000, 'atm': 101325, 'psi': 6894.757293, 'mmHg': 133.322387 } },
        energy: { name: 'انرژی', units: { 'J': 1, 'kJ': 1000, 'cal': 4.184, 'kcal': 4184, 'Wh': 3600, 'kWh': 3600000 } }
    });
    const extraCats = { speed: ['سرعت', 'Speed'], data: ['داده', 'Data'], time: ['زمان', 'Time'], pressure: ['فشار', 'Pressure'], energy: ['انرژی', 'Energy'] };

    function inject(id, root) {
        if (id === 'unit') {
            const sel = $('unitCat');
            if (sel && !sel.querySelector('option[value="speed"]')) Object.keys(extraCats).forEach(k => sel.insertAdjacentHTML('beforeend', `<option value="${k}">${extraCats[k][fa() ? 0 : 1]}</option>`));
            const to = $('unitToSel');
            const b = to && mark('swap', root, () => { const x = document.createElement('button'); x.className = 'copy-btn'; x.textContent = '⇄ ' + (fa() ? 'جابه‌جایی واحدها' : 'Swap'); x.onclick = () => { const f = $('unitFromSel'), t = $('unitToSel'), a = f.value; f.value = t.value; t.value = a; ToolLogic.unitConvert(); }; return x; });
            if (b) { const host = to.closest('.form-group') || to.parentElement; host.insertAdjacentElement('afterend', b); }
        }
        if (id === 'timer') {
            const d = $('timerDisplay');
            const presets = fa() ? [[1, 'یک دقیقه'], [5, '۵ دقیقه'], [10, '۱۰ دقیقه'], [25, 'پومودورو ۲۵']] : [[1, '1 min'], [5, '5 min'], [10, '10 min'], [25, 'Pomodoro 25']];
            const c = d && mark('presets', root, () => { const w = document.createElement('div'); w.className = 'plus-chips plus-presets'; presets.forEach(([m, l]) => { const s = document.createElement('button'); s.className = 'copy-btn'; s.textContent = l; s.onclick = () => { ToolLogic.timerReset(); $('timerMin').value = m; $('timerSec').value = 0; ToolLogic.timerUpdateDisplay(); }; w.appendChild(s); }); return w; });
            if (c) d.insertAdjacentElement('afterend', c);
        }
        if (id === 'interest') {
            const b = root.querySelector('.action-btn');
            const x = b && mark('compound', root, () => { const y = document.createElement('button'); y.className = 'action-btn outline'; y.style.marginTop = '10px'; y.textContent = fa() ? 'محاسبه سود مرکب (ماهانه)' : 'Compound Interest (monthly)'; y.onclick = compound; return y; });
            if (x) b.insertAdjacentElement('afterend', x);
        }
    }
    function compound() {
        const P = Utils.num('intAmount'), r = Utils.num('intRate'), m = Utils.num('intMonths');
        if (!P || P <= 0 || isNaN(r) || r < 0 || !m || m <= 0) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
        const fv = P * Math.pow(1 + r / 1200, m), simple = P * r / 1200 * m, comp = fv - P;
        Utils.showResult('resBox', `<div class="result-value">${fmt(comp)}</div><div class="result-sub">${fa() ? 'سود مرکب (ریال)' : 'Compound interest (Rial)'}</div><div class="result-row"><span class="result-label">${fa() ? 'مبلغ نهایی' : 'Final amount'}</span><strong>${rl(fv)}</strong></div><div class="result-row"><span class="result-label">${fa() ? 'سود ساده' : 'Simple interest'}</span><strong>${rl(simple)}</strong></div><div class="result-row"><span class="result-label">${fa() ? 'مزیت مرکب' : 'Compound advantage'}</span><strong>${rl(comp - simple)}</strong></div>`);
    }

    function extras(id, card) {
        const add = (key, html) => { if (card.querySelector(`[data-plus="${key}"]`)) return; const d = document.createElement('div'); d.className = 'plus-extra'; d.setAttribute('data-plus', key); d.innerHTML = html; card.appendChild(d); };
        try {
            if (id === 'loan') {
                const A = Utils.num('loanAmount'), R = Utils.num('loanRate') / 1200, N = Math.round(Utils.num('loanTerm'));
                if (!A || !N || N > 600 || isNaN(R)) return;
                const pay = R ? A * R / (1 - Math.pow(1 + R, -N)) : A / N;
                let bal = A, rows = '', ti = 0;
                for (let i = 1; i <= N; i++) { const it = bal * R, pr = pay - it; bal = Math.max(0, bal - pr); ti += it; rows += `<tr class="${i > 6 ? 'plus-more' : ''}"><td>${Utils.fmt(i)}</td><td>${fmt(pay)}</td><td>${fmt(pr)}</td><td>${fmt(it)}</td><td>${fmt(bal)}</td></tr>`; }
                const ip = Math.round(ti / (A + ti) * 100);
                add('loanplus', `<div class="result-sub">${fa() ? 'مبالغ جدول به ریال است' : 'Table amounts are in Rial'}</div><div class="plus-split"><span style="width:${100 - ip}%">${fa() ? 'اصل' : 'Principal'} ${Utils.fmt(100 - ip)}٪</span><span style="width:${ip}%">${fa() ? 'سود' : 'Interest'} ${Utils.fmt(ip)}٪</span></div><div class="plus-table"><table><thead><tr><th>${fa() ? 'ماه' : '#'}</th><th>${fa() ? 'قسط' : 'Payment'}</th><th>${fa() ? 'اصل' : 'Principal'}</th><th>${fa() ? 'سود' : 'Interest'}</th><th>${fa() ? 'مانده' : 'Balance'}</th></tr></thead><tbody>${rows}</tbody></table></div>${N > 6 ? `<button class="copy-btn" onclick="this.previousElementSibling.classList.toggle('open');this.textContent=this.previousElementSibling.classList.contains('open')?'${fa() ? 'نمایش کمتر' : 'Less'}':'${fa() ? 'نمایش همه‌ی اقساط' : 'Show all'}'">${fa() ? 'نمایش همه‌ی اقساط' : 'Show all'}</button>` : ''}`);
            }
            if (id === 'bmi') {
                const w = Utils.num('bmiWeight'), h = Utils.num('bmiHeight') / 100;
                if (!w || !h) return;
                const lo = 18.5 * h * h, hi = 24.9 * h * h, dlt = w > hi ? `${fa() ? 'حدود' : '≈'} ${Utils.fmt((w - hi).toFixed(1))} ${fa() ? 'کیلو بالاتر از بازه' : 'kg above range'}` : w < lo ? `${fa() ? 'حدود' : '≈'} ${Utils.fmt((lo - w).toFixed(1))} ${fa() ? 'کیلو کمتر از بازه' : 'kg below range'}` : (fa() ? 'در بازه‌ی سالم هستید ✓' : 'Within healthy range ✓');
                add('bmiplus', `<div class="result-row"><span class="result-label">${fa() ? 'بازه‌ی وزن سالم' : 'Healthy range'}</span><strong>${Utils.fmt(lo.toFixed(1))} – ${Utils.fmt(hi.toFixed(1))} kg</strong></div><div class="result-row"><span class="result-label">${fa() ? 'وضعیت' : 'Status'}</span><strong>${dlt}</strong></div>`);
            }
            if (id === 'password' && ToolLogic.lastPass) {
                const p = ToolLogic.lastPass, pool = (/[a-z]/.test(p) ? 26 : 0) + (/[A-Z]/.test(p) ? 26 : 0) + (/\d/.test(p) ? 10 : 0) + (/[^A-Za-z0-9]/.test(p) ? 32 : 0), bits = Math.round(p.length * Math.log2(pool || 1));
                const LV = fa() ? ['ضعیف', 'متوسط', 'قوی', 'عالی'] : ['Weak', 'Medium', 'Strong', 'Excellent'];
                const lv = bits < 40 ? [LV[0], '#ef4444'] : bits < 60 ? [LV[1], '#f59e0b'] : bits < 80 ? [LV[2], '#10b981'] : [LV[3], '#06b6d4'];
                add('strength', `<div class="plus-meter"><i style="width:${Math.min(100, bits / 1.28)}%;background:${lv[1]}"></i></div><div class="result-sub" style="color:${lv[1]}">${lv[0]} — ${Utils.fmt(bits)} bit</div>`);
            }
            if (id === 'age') {
                const jy = parseInt(($('startYear') || {}).value), jm = parseInt(($('startMonth') || {}).value), jd = parseInt(($('startDay') || {}).value);
                if (!jy || !jm || !jd) return;
                const t = Calendar.todayJalali(), tj = Calendar.j2d(t.jy, t.jm, t.jd), mk = y => Calendar.j2d(y, jm, Math.min(jd, Calendar.daysInMonth(y, jm)));
                let nb = mk(t.jy); if (nb < tj) nb = mk(t.jy + 1);
                const wd = (fa() ? ['دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه', 'یکشنبه'] : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])[Calendar.j2d(jy, jm, jd) % 7];
                const nxt = nb === tj ? fa() ? 'امروز 🎉' : 'Today 🎉' : Utils.fmt(nb - tj) + (fa() ? ' روز دیگر' : ' days to go');
                add('ageplus', `<div class="result-row"><span class="result-label">${fa() ? 'روز هفته‌ی تولد' : 'Birth weekday'}</span><strong>${wd}</strong></div><div class="result-row"><span class="result-label">${fa() ? 'تولد بعدی' : 'Next birthday'}</span><strong>${nxt}</strong></div>`);
            }
        } catch (e) { console.warn(e); }
    }

    /* ---------- ۳) شمارش عدد، اشتراک‌گذاری ---------- */
    const COUNT = ['loan', 'interest', 'vat', 'electric', 'tdee', 'water', 'bmi', 'age', 'datediff', 'workdays', 'word'];
    const D2E = s => s.replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776);
    function countUp(el) {
        if (el.dataset.cu) return; el.dataset.cu = 1;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let n; (n = w.nextNode());) {
            const m = n.nodeValue.match(/[0-9۰-۹][0-9۰-۹,٬]*(\.[0-9۰-۹]+)?/); if (!m) continue;
            const raw = m[0], v = parseFloat(D2E(raw).replace(/[,٬]/g, '')); if (!isFinite(v) || Math.abs(v) > 1e15) continue;
            const dec = (D2E(raw).split('.')[1] || '').length, grp = /[,٬]/.test(raw), per = /[۰-۹]/.test(raw), full = n.nodeValue, t0 = performance.now();
            const step = t => { const k = Math.min(1, (t - t0) / 800), e = 1 - Math.pow(1 - k, 3), s = (v * e).toLocaleString(per ? 'fa-IR' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: grp }); n.nodeValue = k < 1 ? full.replace(raw, s) : full; if (k < 1) requestAnimationFrame(step); };
            requestAnimationFrame(step); break;
        }
    }
    const textOf = el => { const c = el.cloneNode(true); c.querySelectorAll('button,.plus-extra').forEach(x => x.remove()); const b = document.createElement('div'); b.style.cssText = 'position:fixed;left:-9999px;width:400px'; b.appendChild(c); document.body.appendChild(b); const t = c.innerText.replace(/\n{2,}/g, '\n').trim(); b.remove(); return t; };
    window.Plus = { share(btn) { const card = btn.closest('.result-card'), tool = TOOLS.find(t => t.id === AppState.currentToolId); const text = (tool ? tool.title + '\n' : '') + textOf(card), url = /^https?:/.test(location.href) ? location.href.split('#')[0] + '#' + AppState.currentToolId : ''; if (navigator.share) navigator.share({ title: tool ? tool.title : 'آنی ابزار', text, url: url || undefined }).catch(() => {}); else Utils.copy(text + (url ? '\n' + url : ''), btn); } };
    const NOSHARE = ['password', 'qrcode', 'img-resize', 'img-compress', 'img-pdf', 'wheel', 'timer', 'breath', 'worldclock', 'calc', 'word'];
    const origCopyFrom = Utils.copyFrom;
    Utils.copyFrom = (id, btn) => { const el = $(id), ex = el ? [...el.querySelectorAll('.plus-extra')] : []; ex.forEach(x => x.style.display = 'none'); try { origCopyFrom(id, btn); } finally { ex.forEach(x => x.style.display = ''); } };

    /* ---------- ۴) حفظ آخرین ورودی‌ها ---------- */
    const KEEP = ['loan', 'interest', 'vat', 'electric', 'tdee', 'water', 'bmi', 'password'];
    const skey = id => 'inp:' + id;
    document.addEventListener('input', save, true); document.addEventListener('change', save, true);
    function save(e) {
        const id = AppState.currentToolId, t = e.target;
        if (!id || !KEEP.includes(id) || !t.id || !t.closest || !t.closest('#dynamicContent')) return;
        const o = Store.getJSON(skey(id), {}); o[t.id] = t.type === 'checkbox' ? t.checked : t.value; Store.set(skey(id), JSON.stringify(o));
    }
    function restore(id, root) {
        const first = root.firstElementChild;
        if (!KEEP.includes(id) || !first || first.dataset.restored) return;
        first.dataset.restored = '1';   // هر بار که ابزار دوباره رندر شود، المان اول جدید است
        const o = Store.getJSON(skey(id), {});
        Object.keys(o).forEach(k => { const el = $(k); if (!el || !root.contains(el) || el.type === 'file') return; if (el.type === 'checkbox') el.checked = !!o[k]; else el.value = o[k]; el.dispatchEvent(new Event('input', { bubbles: true })); });
    }

    /* ---------- ۵) ناظر اصلی ---------- */
    function enhance() {
        const id = AppState.currentToolId, root = $('dynamicContent'); if (!id || !root) return;
        details(id); inject(id, root); restore(id, root);
        const v = root.querySelector('.result-value'); if (!v) return;
        const card = v.closest('.result-card') || v.parentElement;
        if (COUNT.includes(id)) root.querySelectorAll('.result-value').forEach(countUp);
        extras(id, card);
        if (!NOSHARE.includes(id) && card.classList.contains('result-card') && !card.querySelector('.plus-share')) { const b = document.createElement('button'); b.className = 'copy-btn plus-share'; b.textContent = fa() ? 'اشتراک‌گذاری' : 'Share'; b.onclick = () => Plus.share(b); card.appendChild(b); }
    }
    let pend = false;
    const kick = () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; enhance(); }); };
    ['dynamicContent', 'dynamicDesc'].forEach(i => { const e = $(i); if (e) new MutationObserver(kick).observe(e, { childList: true, subtree: true }); });

    /* ---------- ۶) اخیراً استفاده‌شده ---------- */
    const rec = () => Store.getJSON('recents', []).filter(i => TOOLS.some(t => t.id === i)).slice(0, 6);
    function renderRecent() {
        const home = $('page-home'), anchor = $('favoritesSection') || $('toolsGrid'); if (!home || !anchor) return;
        let box = $('plusRecent'); const list = rec();
        if (!box) { box = document.createElement('div'); box.id = 'plusRecent'; box.className = 'plus-recent'; anchor.parentNode.insertBefore(box, anchor); }
        box.style.display = list.length ? '' : 'none';
        box.innerHTML = `<h3>${fa() ? 'اخیراً استفاده‌شده' : 'Recently used'}</h3><div>${list.map(i => { const t = TOOLS.find(x => x.id === i), en = TOOLS_EN[i]; return `<button onclick="Router.openTool('${i}','${t.color}')">${ico(t)}<span>${AppState.lang === 'en' && en ? en.title : t.title}</span></button>`; }).join('')}</div>`;
    }
    const oOpen = Router.openTool, oNav = Router.navigateTo, oLang = Router.setLanguage;
    Router.openTool = function (id, color, push) { oOpen.apply(this, arguments); if (AppState.currentToolId === id) Store.set('recents', JSON.stringify([id, ...rec().filter(x => x !== id)].slice(0, 6))); };
    Router.navigateTo = function (p) { oNav.apply(this, arguments); if (p === 'home') renderRecent(); };
    Router.setLanguage = function () { oLang.apply(this, arguments); renderRecent(); };
    renderRecent();

    /* ---------- ۷) دکمه‌ی نصب ---------- */
    let prompt = null;
    window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; if ($('plusInstall')) return; const b = document.createElement('button'); b.id = 'plusInstall'; b.textContent = fa() ? '📲 نصب برنامه' : '📲 Install app'; b.onclick = () => { prompt.prompt(); prompt.userChoice.finally(() => b.remove()); }; document.body.appendChild(b); });
    window.addEventListener('appinstalled', () => { const b = $('plusInstall'); if (b) b.remove(); });
    kick();
})();
