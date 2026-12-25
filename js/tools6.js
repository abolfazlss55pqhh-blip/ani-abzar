/* tools6.js — پنج ابزار جدید: ماشین‌حساب تاریخ، وام مسکن، سود سپرده با نرخ متغیر،
   تبدیل واحد آشپزی، یادآور تولد و مناسبت */
(function () {
    const fa = () => AppState.lang === 'fa';
    const L = (a, b) => fa() ? a : b;
    const $ = id => document.getElementById(id);
    const loc = () => fa() ? 'fa-IR' : 'en-US';
    const num = n => Number(n).toLocaleString(loc(), { maximumFractionDigits: 2 });
    const money = n => Number(n).toLocaleString(loc(), { maximumFractionDigits: 0 });
    const esc = Utils.esc;
    const IC = {
        dateadd: '<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><line x1="12" y1="14" x2="12" y2="20"></line><line x1="9" y1="17" x2="15" y2="17"></line>',
        homeloan: '<path d="M3 10.5L12 3l9 7.5"></path><path d="M5 9.5V21h14V9.5"></path><path d="M9 21v-6h6v6"></path>',
        varinterest: '<path d="M3 3v18h18"></path><path d="M7 15l4-4 3 3 5-6"></path>',
        cooking: '<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6z"></path><path d="M2 10h20"></path><path d="M8 7c0-1.5 1-2 1-3"></path><path d="M12 7c0-1.5 1-2 1-3"></path><path d="M16 7c0-1.5 1-2 1-3"></path>',
        birthday: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>'
    };

    TOOLS.push(
        { id: 'dateadd', cat: 'date', title: 'ماشین‌حساب تاریخ', color: '#0d9488', desc: 'اضافه یا کم کردن روز، ماه و سال به تاریخ شمسی با نمایش میلادی و روز هفته.', icon: IC.dateadd },
        { id: 'homeloan', cat: 'financial', title: 'وام مسکن', color: '#16a34a', desc: 'محاسبه‌ی قسط ماهانه‌ی وام مسکن با پیش‌پرداخت، سود و مدت بازپرداخت.', icon: IC.homeloan },
        { id: 'varinterest', cat: 'financial', title: 'سود سپرده با نرخ متغیر', color: '#0284c7', desc: 'محاسبه‌ی سود مرکب سپرده وقتی نرخ سود در دوره‌های مختلف تغییر می‌کند.', icon: IC.varinterest },
        { id: 'cooking', cat: 'fun', title: 'تبدیل واحد آشپزی', color: '#ea580c', desc: 'تبدیل پیمانه، قاشق، گرم و میلی‌لیتر برای مواد مختلف آشپزی.', icon: IC.cooking },
        { id: 'birthday', cat: 'date', title: 'یادآور تولد و مناسبت', color: '#e11d48', desc: 'مناسبت‌ها و تولدهای مهم را ذخیره کنید و روزهای باقی‌مانده را ببینید.', icon: IC.birthday }
    );
    const favs = Store.getJSON('favorites', []);
    AppState.favorites = Array.isArray(favs) ? favs.filter(id => TOOLS.some(t => t.id === id)) : [];

    Object.assign(TOOLS_EN, {
        dateadd: { title: 'Date Calculator', desc: 'Add or subtract days, months and years to a Persian date; shows Gregorian date and weekday.' },
        homeloan: { title: 'Home Loan Calculator', desc: 'Estimate monthly mortgage payments with down payment, interest and term.' },
        varinterest: { title: 'Variable-Rate Savings', desc: 'Compound interest when the rate changes over different periods.' },
        cooking: { title: 'Cooking Converter', desc: 'Convert cups, spoons, grams and millilitres for different ingredients.' },
        birthday: { title: 'Birthday & Event Reminder', desc: 'Save birthdays and important dates and see the days remaining.' }
    });

    const D = {
        dateadd: ['به یک تاریخ شمسی تعدادی روز، هفته، ماه یا سال اضافه یا از آن کم می‌کند و نتیجه را به شمسی و میلادی همراه با روز هفته نشان می‌دهد.', ['تاریخ پایه را انتخاب کنید.', 'واحد (روز، هفته، ماه، سال) و تعداد را وارد کنید.', 'عملیات افزودن یا کم‌کردن را انتخاب کنید؛ نتیجه همان لحظه به‌روز می‌شود.'], ['پشتیبانی از سال کبیسه', 'نمایش میلادی و روز هفته', 'محاسبه‌ی لحظه‌ای']],
        homeloan: ['قسط ماهانه‌ی وام مسکن را با در نظر گرفتن قیمت ملک، پیش‌پرداخت، نرخ سود و مدت بازپرداخت حساب می‌کند و سود کل و مجموع پرداختی را نشان می‌دهد.', ['قیمت ملک، درصد پیش‌پرداخت، نرخ سود سالانه و مدت (سال) را وارد کنید.', 'نتیجه همان لحظه به‌روز می‌شود.'], ['محاسبه‌ی قسط به روش بانکی', 'سود کل و مجموع بازپرداخت', 'کلید ریال/تومان']],
        varinterest: ['سود مرکب سپرده را وقتی نرخ سود در چند دوره‌ی پیاپی تغییر می‌کند حساب می‌کند؛ سود هر دوره به اصل اضافه می‌شود.', ['مبلغ سپرده را وارد کنید.', 'برای هر دوره نرخ سود و تعداد ماه را بنویسید (دوره‌های خالی نادیده گرفته می‌شوند).', 'موجودی نهایی و سود هر دوره را ببینید.'], ['تا ۳ دوره با نرخ متفاوت', 'سود مرکب ماهانه', 'نمایش سهم سود']],
        cooking: ['پیمانه، قاشق غذاخوری، قاشق چای‌خوری، میلی‌لیتر و گرم را با توجه به چگالی هر ماده به هم تبدیل می‌کند.', ['ماده‌ی غذایی را انتخاب کنید.', 'مقدار و واحد مبدأ و مقصد را مشخص کنید؛ نتیجه همان لحظه می‌آید.'], ['۱۰ ماده‌ی پرکاربرد', 'پیمانه = ۲۴۰ میلی‌لیتر', 'قاشق غذاخوری = ۱۵ میلی‌لیتر']],
        birthday: ['تولدها، سالگردها و مناسبت‌های مهم را ذخیره می‌کند و تعداد روزهای باقی‌مانده تا هر کدام را نشان می‌دهد. اطلاعات فقط در مرورگر خودتان ذخیره می‌شود.', ['عنوان مناسبت و تاریخ شمسی آن را وارد کنید (سال تولد اختیاری است).', 'روی «افزودن» بزنید.', 'لیست را به ترتیب نزدیک‌ترین مناسبت ببینید؛ هر مورد را می‌توانید حذف کنید.'], ['ذخیره‌ی محلی و خصوصی', 'شمارش معکوس روزها', 'محاسبه‌ی سن در سالگرد']]
    };
    const DE = {
        dateadd: ['Adds or subtracts days, weeks, months or years from a Persian date and shows the result in both the Persian and Gregorian calendars with the weekday.', ['Pick the base date.', 'Choose the unit (day, week, month, year) and the amount.', 'Select add or subtract; the result updates instantly.'], ['Leap-year aware', 'Gregorian date & weekday', 'Instant calculation']],
        homeloan: ['Estimates the monthly mortgage payment from the property price, down payment, interest rate and term, and shows total interest and total paid.', ['Enter the property price, down-payment percent, yearly rate and term in years.', 'The result updates instantly.'], ['Bank-style instalment', 'Total interest & total paid', 'Rial/Toman toggle']],
        varinterest: ['Calculates compound deposit interest when the rate changes over several consecutive periods (each period’s interest is added to the principal).', ['Enter the deposit amount.', 'For each period enter the rate and number of months (empty periods are skipped).', 'See the final balance and interest of each period.'], ['Up to 3 different-rate periods', 'Monthly compound interest', 'Interest share bar']],
        cooking: ['Converts cups, tablespoons, teaspoons, millilitres and grams using the density of each ingredient.', ['Pick the ingredient.', 'Choose the amount and the from/to units; the result is instant.'], ['10 common ingredients', 'Cup = 240 ml', 'Tablespoon = 15 ml']],
        birthday: ['Saves birthdays, anniversaries and important dates and shows the days remaining for each one. Data stays only in your browser.', ['Enter a title and its Persian date (birth year optional).', 'Press Add.', 'See the list sorted by the nearest event; delete any item.'], ['Private local storage', 'Day countdown', 'Age on birthdays']]
    };
    window.PLUS_D = Object.assign(window.PLUS_D || {}, D);
    window.PLUS_D_EN = Object.assign(window.PLUS_D_EN || {}, DE);

    const WD_FA = ['دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه', 'یکشنبه'];
    const WD_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const wdName = jdn => (fa() ? WD_FA : WD_EN)[jdn % 7];

    window.Tools6 = {
        /* ---------- ماشین‌حساب تاریخ ---------- */
        dateaddInit() { try { Calendar.populate('da', () => Tools6.dateadd()); Tools6.dateadd(); } catch (e) { console.warn(e); } },
        dateadd() {
            const out = $('daOut'); if (!out) return;
            const b = Calendar.read('da'); if (!b) return;
            let n = Math.abs(parseInt(($('daNum') || {}).value, 10) || 0);
            if (n > 100000) n = 100000;
            const unit = ($('daUnit') || {}).value || 'day', dir = ($('daOp') || {}).value === 'sub' ? -1 : 1;
            let jy, jm, jd;
            if (unit === 'day' || unit === 'week') {
                const r = Calendar.d2j(Calendar.j2d(b.jy, b.jm, b.jd) + dir * n * (unit === 'week' ? 7 : 1));
                jy = r.jy; jm = r.jm; jd = r.jd;
            } else if (unit === 'month') {
                const tm = b.jy * 12 + (b.jm - 1) + dir * n, yy = Math.floor(tm / 12);
                jy = yy; jm = ((tm % 12) + 12) % 12 + 1; jd = Math.min(b.jd, Calendar.daysInMonth(jy, jm));
            } else {
                jy = b.jy + dir * n; jm = b.jm; jd = Math.min(b.jd, Calendar.daysInMonth(jy, jm));
            }
            if (!jy || jy < 1 || jy > 9999) { out.innerHTML = `<div class="result-card active" style="display:block"><div class="result-value" style="font-size:1.1rem">${L('تاریخ خارج از محدوده است', 'Date is out of range')}</div></div>`; return; }
            const jdn = Calendar.j2d(jy, jm, jd), g = Calendar.toGregorian(jy, jm, jd);
            if (!g) { out.innerHTML = ''; return; }
            const jTxt = `${num(jd)} ${Calendar.monthNames()[jm - 1]} ${num(jy)}`;
            const gTxt = `${g.gy}-${String(g.gm).padStart(2, '0')}-${String(g.gd).padStart(2, '0')}`;
            const unitTxt = { day: L('روز', 'days'), week: L('هفته', 'weeks'), month: L('ماه', 'months'), year: L('سال', 'years') }[unit];
            out.innerHTML = `<div class="result-card active" style="display:block"><div class="result-value" style="font-size:1.45rem">${wdName(jdn)} ${jTxt}</div><div class="result-row"><span class="result-label">${L('تاریخ میلادی', 'Gregorian date')}</span><strong>${gTxt}</strong></div><div class="result-row"><span class="result-label">${L('فاصله', 'Offset')}</span><strong>${num(n)} ${unitTxt} ${dir > 0 ? L('بعد', 'later') : L('قبل', 'earlier')}</strong></div><button class="copy-btn" onclick="Utils.copyFrom('daOut', this)">${Utils.t().copy}</button></div>`;
        },

        /* ---------- وام مسکن ---------- */
        homeloan() {
            const out = $('hlOut'); if (!out) return;
            const price = parseFloat(($('hlPrice') || {}).value) || 0;
            const downPct = Math.min(100, Math.max(0, parseFloat(($('hlDown') || {}).value) || 0));
            const rate = Math.max(0, parseFloat(($('hlRate') || {}).value) || 0);
            const years = parseFloat(($('hlYears') || {}).value) || 0;
            if (price <= 0) { out.innerHTML = ''; return; }
            const N = Math.round(years * 12), R = rate / 1200;
            if (N <= 0 || N > 600) { out.innerHTML = `<div class="result-sub">${L('مدت را بین ۱ تا ۵۰ سال وارد کنید.', 'Enter a term between 1 and 50 years.')}</div>`; return; }
            const down = price * downPct / 100, loan = price - down;
            const pay = R ? loan * R / (1 - Math.pow(1 + R, -N)) : loan / N;
            const total = pay * N, interest = total - loan, cur = L('ریال', 'Rial');
            const ip = total > 0 ? Math.round(interest / total * 100) : 0;
            out.innerHTML = `<div class="result-card active" style="display:block"><div class="result-value">${money(pay)} <small style="font-size:.78rem;font-weight:400">${cur} / ${L('ماه', 'month')}</small></div>
                <div class="result-row"><span class="result-label">${L('مبلغ وام', 'Loan amount')}</span><strong>${money(loan)} ${cur}</strong></div>
                <div class="result-row"><span class="result-label">${L('پیش‌پرداخت', 'Down payment')} (${num(downPct)}٪)</span><strong>${money(down)} ${cur}</strong></div>
                <div class="result-row"><span class="result-label">${L('سود کل', 'Total interest')}</span><strong>${money(interest)} ${cur}</strong></div>
                <div class="result-row"><span class="result-label">${L('مجموع بازپرداخت', 'Total repayment')}</span><strong>${money(total)} ${cur}</strong></div>
                <div class="result-row"><span class="result-label">${L('هزینه‌ی کل خرید', 'Total cost of purchase')}</span><strong>${money(down + total)} ${cur}</strong></div>
                <div class="plus-split"><span style="width:${100 - ip}%">${L('اصل', 'Principal')} ${money(100 - ip)}٪</span><span style="width:${ip}%">${L('سود', 'Interest')} ${money(ip)}٪</span></div>
                <div class="result-sub">${L('این محاسبه برآوردی است؛ بانک‌ها ممکن است کارمزد، بیمه یا شرایط متفاوتی داشته باشند.', 'This is an estimate; banks may add fees, insurance or other terms.')}</div>
                <button class="copy-btn" onclick="Utils.copyFrom('hlOut', this)">${Utils.t().copy}</button></div>`;
        },

        /* ---------- سود سپرده با نرخ متغیر ---------- */
        varinterest() {
            const out = $('viOut'); if (!out) return;
            const P = parseFloat(($('viAmount') || {}).value) || 0;
            if (P <= 0) { out.innerHTML = ''; return; }
            let bal = P, rows = '';
            for (let i = 1; i <= 3; i++) {
                const r = parseFloat(($('viR' + i) || {}).value), m = parseFloat(($('viM' + i) || {}).value);
                if (!(r >= 0) || !(m > 0)) continue;
                const b0 = bal; bal = bal * Math.pow(1 + r / 1200, m);
                rows += `<tr><td>${L('دوره', 'Period')} ${num(i)}</td><td>${num(r)}٪</td><td>${num(m)}</td><td>${money(bal - b0)}</td><td>${money(bal)}</td></tr>`;
            }
            if (!rows) { out.innerHTML = `<div class="result-sub">${L('حداقل یک دوره با نرخ سود و تعداد ماه وارد کنید.', 'Enter at least one period with a rate and number of months.')}</div>`; return; }
            const gain = bal - P, pct = gain / P * 100, cur = L('ریال', 'Rial');
            const share = Math.max(0, Math.min(100, Math.round(gain / bal * 100)));
            out.innerHTML = `<div class="result-card active" style="display:block"><div class="result-value">${money(bal)} <small style="font-size:.78rem;font-weight:400">${cur}</small></div>
                <div class="result-row"><span class="result-label">${L('موجودی اولیه', 'Initial deposit')}</span><strong>${money(P)} ${cur}</strong></div>
                <div class="result-row"><span class="result-label">${L('سود کل', 'Total interest')}</span><strong>${money(gain)} ${cur}</strong></div>
                <div class="result-row"><span class="result-label">${L('بازده کل', 'Total return')}</span><strong>${num(pct)}٪</strong></div>
                <div class="plus-split"><span style="width:${100 - share}%">${L('اصل', 'Principal')} ${money(100 - share)}٪</span><span style="width:${share}%">${L('سود', 'Interest')} ${money(share)}٪</span></div>
                <div class="plus-table open"><table><thead><tr><th>${L('دوره', 'Period')}</th><th>${L('نرخ سالانه', 'Yearly rate')}</th><th>${L('ماه', 'Months')}</th><th>${L('سود دوره', 'Period interest')}</th><th>${L('موجودی', 'Balance')}</th></tr></thead><tbody>${rows}</tbody></table></div>
                <div class="result-sub">${L('سود به‌صورت مرکب ماهانه محاسبه شده و مالیات یا کارمزد در نظر گرفته نشده است.', 'Interest is compounded monthly; tax and fees are not included.')}</div>
                <button class="copy-btn" onclick="Utils.copyFrom('viOut', this)">${Utils.t().copy}</button></div>`;
        },

        /* ---------- تبدیل واحد آشپزی ---------- */
        cookData: {
            water: { fa: 'آب', en: 'Water', d: 1 }, milk: { fa: 'شیر', en: 'Milk', d: 1.03 }, flour: { fa: 'آرد', en: 'Flour', d: 0.53 }, sugar: { fa: 'شکر', en: 'Sugar', d: 0.85 },
            rice: { fa: 'برنج', en: 'Rice', d: 0.85 }, oil: { fa: 'روغن مایع', en: 'Oil', d: 0.92 }, butter: { fa: 'کره‌ی ذوب‌شده', en: 'Melted butter', d: 0.91 }, honey: { fa: 'عسل', en: 'Honey', d: 1.42 },
            yogurt: { fa: 'ماست', en: 'Yogurt', d: 1.03 }, salt: { fa: 'نمک', en: 'Salt', d: 1.2 }
        },
        cookUnits: {
            cup: { fa: 'پیمانه', en: 'Cup', ml: 240 }, tbsp: { fa: 'قاشق غذاخوری', en: 'Tablespoon', ml: 15 }, tsp: { fa: 'قاشق چای‌خوری', en: 'Teaspoon', ml: 5 },
            ml: { fa: 'میلی‌لیتر', en: 'Millilitre', ml: 1 }, l: { fa: 'لیتر', en: 'Litre', ml: 1000 }, g: { fa: 'گرم', en: 'Gram', g: 1 }, kg: { fa: 'کیلوگرم', en: 'Kilogram', g: 1000 }
        },
        cookToMl(v, u, d) { const U = Tools6.cookUnits[u]; return U.g != null ? v * U.g / d : v * U.ml; },
        cookFromMl(ml, u, d) { const U = Tools6.cookUnits[u]; return U.g != null ? ml * d / U.g : ml / U.ml; },
        cooking() {
            const out = $('ckOut'); if (!out) return;
            const ing = ($('ckIng') || {}).value || 'water', data = Tools6.cookData[ing] || Tools6.cookData.water, d = data.d;
            const v = parseFloat(($('ckVal') || {}).value);
            const from = ($('ckFrom') || {}).value || 'cup', to = ($('ckTo') || {}).value || 'g', U = Tools6.cookUnits;
            if (!(v >= 0)) { out.innerHTML = ''; return; }
            const res = Tools6.cookFromMl(Tools6.cookToMl(v, from, d), to, d);
            out.innerHTML = `<div class="result-card active" style="display:block"><div class="result-value">${num(res)} <small style="font-size:.78rem;font-weight:400">${L(U[to].fa, U[to].en)}</small></div><div class="result-sub">${num(v)} ${L(U[from].fa, U[from].en)} ${L('از', 'of')} ${L(data.fa, data.en)}</div><div class="result-row"><span class="result-label">${L('۱ پیمانه از این ماده', '1 cup of this ingredient')}</span><strong>${num(240 * d)} ${L('گرم', 'g')}</strong></div><div class="result-row"><span class="result-label">${L('۱ قاشق غذاخوری', '1 tablespoon')}</span><strong>${num(15 * d)} ${L('گرم', 'g')} = ${num(15)} ${L('میلی‌لیتر', 'ml')}</strong></div><div class="result-sub">${L('پیمانه = ۲۴۰ میلی‌لیتر، قاشق غذاخوری = ۱۵ میلی‌لیتر، قاشق چای‌خوری = ۵ میلی‌لیتر. چگالی مواد تقریبی است.', 'Cup = 240 ml, tablespoon = 15 ml, teaspoon = 5 ml. Ingredient densities are approximate.')}</div></div>`;
        },

        /* ---------- یادآور تولد و مناسبت ---------- */
        bdayGet() { const a = Store.getJSON('bdays', []); return Array.isArray(a) ? a.filter(x => x && x.t && x.jm >= 1 && x.jm <= 12 && x.jd >= 1 && x.jd <= 31) : []; },
        bdayBoot() { try { Calendar.populate('bk', null); Tools6.birthdayRender(); } catch (e) { console.warn(e); } },
        bdayAdd() {
            const t = (($('bkTitle') || {}).value || '').trim(), b = Calendar.read('bk'), msg = $('bkMsg');
            const birth = parseInt(($('bkBirth') || {}).value, 10), type = ($('bkType') || {}).value || 'birthday';
            if (!t || !b) { if (msg) msg.textContent = L('عنوان و تاریخ را وارد کنید.', 'Enter a title and a date.'); return; }
            if (birth && (birth < 1200 || birth > b.jy)) { if (msg) msg.textContent = L('سال تولد معتبر نیست.', 'Invalid birth year.'); return; }
            const list = Tools6.bdayGet();
            if (list.length >= 50) { if (msg) msg.textContent = L('حداکثر ۵۰ مورد می‌توانید ذخیره کنید.', 'You can save up to 50 items.'); return; }
            list.push({ id: Date.now() + '' + Math.floor(Math.random() * 1000), t: t.slice(0, 60), jm: b.jm, jd: b.jd, y: birth || 0, k: type });
            Store.set('bdays', JSON.stringify(list));
            if ($('bkTitle')) $('bkTitle').value = ''; if ($('bkBirth')) $('bkBirth').value = '';
            if (msg) msg.textContent = '';
            Tools6.birthdayRender();
        },
        bdayDel(id) { Store.set('bdays', JSON.stringify(Tools6.bdayGet().filter(x => x.id !== id))); Tools6.birthdayRender(); },
        birthdayRender() {
            const box = $('bkList'); if (!box) return;
            const list = Tools6.bdayGet(), tj = Calendar.todayJalali(), today = Calendar.j2d(tj.jy, tj.jm, tj.jd);
            const items = list.map(x => {
                const mk = y => Calendar.j2d(y, x.jm, Math.min(x.jd, Calendar.daysInMonth(y, x.jm)));
                let next = mk(tj.jy), ny = tj.jy; if (next < today) { next = mk(tj.jy + 1); ny = tj.jy + 1; }
                return Object.assign({}, x, { days: next - today, ny });
            }).sort((a, b) => a.days - b.days);
            const TYPE = fa() ? { birthday: 'تولد', anniversary: 'سالگرد', event: 'مناسبت' } : { birthday: 'Birthday', anniversary: 'Anniversary', event: 'Event' };
            box.innerHTML = items.length ? items.map(x => {
                const when = x.days === 0 ? L('امروز 🎉', 'Today 🎉') : x.days === 1 ? L('فردا', 'Tomorrow') : `${num(x.days)} ${L('روز دیگر', 'days to go')}`;
                const age = x.k === 'birthday' && x.y ? `<small> · ${L(num(x.ny - x.y) + ' سالگی', 'turns ' + num(x.ny - x.y))}</small>` : '';
                return `<div class="bk-item${x.days === 0 ? ' today' : ''}"><div class="bk-main"><b>${esc(x.t)}</b><small>${num(x.jd)} ${Calendar.monthNames()[x.jm - 1]} · ${TYPE[x.k] || TYPE.event}${age}</small></div><div class="bk-days"><strong>${when}</strong></div><button class="copy-btn bk-del" onclick="Tools6.bdayDel('${x.id}')" aria-label="${L('حذف', 'Delete')}" title="${L('حذف', 'Delete')}">✕</button></div>`;
            }).join('') : `<div class="result-sub" style="text-align:center;padding:14px 0">${L('هنوز مناسبه‌ای ذخیره نشده است.', 'No events saved yet.')}</div>`;
        }
    };

    const PAGES = {
        dateadd: () => {
            setTimeout(() => { try { Tools6.dateaddInit(); } catch (e) { console.warn(e); } }, 0);
            return `<div class="form-group"><label>${L('تاریخ پایه', 'Base date')}</label><div class="date-selectors"><select id="daDay" class="custom-select" aria-label="${L('روز', 'Day')}"></select><select id="daMonth" class="custom-select" aria-label="${L('ماه', 'Month')}"></select><select id="daYear" class="custom-select" aria-label="${L('سال', 'Year')}"></select></div></div>
                <div class="grid-2"><div class="form-group"><label>${L('واحد', 'Unit')}</label><select id="daUnit" class="custom-select" onchange="Tools6.dateadd()"><option value="day">${L('روز', 'Day')}</option><option value="week">${L('هفته', 'Week')}</option><option value="month">${L('ماه', 'Month')}</option><option value="year">${L('سال', 'Year')}</option></select></div><div class="form-group"><label>${L('تعداد', 'Amount')}</label><input type="number" id="daNum" class="form-control" value="10" min="0" max="100000" inputmode="numeric" oninput="Tools6.dateadd()"></div></div>
                <div class="form-group"><label>${L('عملیات', 'Operation')}</label><select id="daOp" class="custom-select" onchange="Tools6.dateadd()"><option value="add">${L('افزودن به تاریخ (+)', 'Add to date (+)')}</option><option value="sub">${L('کم کردن از تاریخ (−)', 'Subtract from date (−)')}</option></select></div>
                <div id="daOut"></div>`;
        },
        homeloan: () => `<div class="form-group"><label>${L('قیمت ملک (ریال)', 'Property price (Rial)')}</label><input type="number" id="hlPrice" class="form-control" placeholder="5000000000" min="0" inputmode="numeric" oninput="Tools6.homeloan()"></div>
            <div class="grid-2"><div class="form-group"><label>${L('پیش‌پرداخت (٪)', 'Down payment (%)')}</label><input type="number" id="hlDown" class="form-control" value="30" min="0" max="100" step="1" inputmode="decimal" oninput="Tools6.homeloan()"></div><div class="form-group"><label>${L('نرخ سود سالانه (٪)', 'Annual rate (%)')}</label><input type="number" id="hlRate" class="form-control" value="18" min="0" step="0.1" inputmode="decimal" oninput="Tools6.homeloan()"></div></div>
            <div class="form-group"><label>${L('مدت بازپرداخت (سال)', 'Term (years)')}</label><input type="number" id="hlYears" class="form-control" value="10" min="1" max="50" inputmode="numeric" oninput="Tools6.homeloan()"></div>
            <div id="hlOut"></div>
            ${Utils.clearButton(() => { ['hlPrice', 'hlDown', 'hlRate', 'hlYears'].forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; }); const o = document.getElementById('hlOut'); if (o) o.innerHTML = ''; })}`,
        varinterest: () => `<div class="form-group"><label>${L('مبلغ سپرده (ریال)', 'Deposit amount (Rial)')}</label><input type="number" id="viAmount" class="form-control" placeholder="100000000" min="0" inputmode="numeric" oninput="Tools6.varinterest()"></div>
            ${[1, 2, 3].map(i => `<div class="form-group"><label>${L('دوره‌ی ' + num(i), 'Period ' + num(i))}</label><div class="unit-row" style="margin-bottom:0"><input type="number" id="viR${i}" class="form-control" placeholder="${L('نرخ سود سالانه (٪)', 'Yearly rate (%)')}" min="0" step="0.1" inputmode="decimal" aria-label="${L('نرخ سود سالانه دوره ' + num(i), 'Yearly rate period ' + i)}" oninput="Tools6.varinterest()"><input type="number" id="viM${i}" class="form-control" placeholder="${L('مدت (ماه)', 'Months')}" min="0" max="600" inputmode="numeric" aria-label="${L('مدت دوره ' + num(i), 'Months period ' + i)}" oninput="Tools6.varinterest()"></div></div>`).join('')}
            <div id="viOut"></div>`,
        cooking: () => {
            setTimeout(() => { try { Tools6.cooking(); } catch (e) { console.warn(e); } }, 0);
            const ing = Object.keys(Tools6.cookData), un = Object.keys(Tools6.cookUnits);
            return `<div class="form-group"><label>${L('ماده‌ی غذایی', 'Ingredient')}</label><select id="ckIng" class="custom-select" onchange="Tools6.cooking()">${ing.map(k => `<option value="${k}">${L(Tools6.cookData[k].fa, Tools6.cookData[k].en)}</option>`).join('')}</select></div>
                <div class="form-group"><label>${L('مقدار', 'Amount')}</label><div class="unit-row" style="margin-bottom:0"><input type="number" inputmode="decimal" id="ckVal" class="form-control" placeholder="1" value="1" min="0" step="any" oninput="Tools6.cooking()"><select id="ckFrom" class="custom-select" aria-label="${L('واحد مبدأ', 'From unit')}" onchange="Tools6.cooking()">${un.map(k => `<option value="${k}"${k === 'cup' ? ' selected' : ''}>${L(Tools6.cookUnits[k].fa, Tools6.cookUnits[k].en)}</option>`).join('')}</select></div></div>
                <div class="form-group"><label>${L('به', 'To')}</label><select id="ckTo" class="custom-select" onchange="Tools6.cooking()">${un.map(k => `<option value="${k}"${k === 'g' ? ' selected' : ''}>${L(Tools6.cookUnits[k].fa, Tools6.cookUnits[k].en)}</option>`).join('')}</select></div>
                <div id="ckOut"></div>`;
        },
        birthday: () => {
            setTimeout(() => { try { Tools6.bdayBoot(); } catch (e) { console.warn(e); } }, 0);
            return `<div class="form-group"><label>${L('عنوان مناسبت', 'Event title')}</label><input type="text" id="bkTitle" class="form-control" maxlength="60" placeholder="${L('مثلاً تولد مامان', 'e.g. Mom’s birthday')}" autocomplete="off" onkeydown="if(event.key==='Enter'){event.preventDefault();Tools6.bdayAdd()}"></div>
                <div class="form-group"><label>${L('تاریخ', 'Date')}</label><div class="date-selectors"><select id="bkDay" class="custom-select" aria-label="${L('روز', 'Day')}"></select><select id="bkMonth" class="custom-select" aria-label="${L('ماه', 'Month')}"></select><select id="bkYear" class="custom-select" aria-label="${L('سال', 'Year')}"></select></div></div>
                <div class="grid-2"><div class="form-group"><label>${L('نوع', 'Type')}</label><select id="bkType" class="custom-select"><option value="birthday">${L('تولد', 'Birthday')}</option><option value="anniversary">${L('سالگرد', 'Anniversary')}</option><option value="event">${L('مناسبت', 'Event')}</option></select></div><div class="form-group"><label>${L('سال تولد (اختیاری)', 'Birth year (optional)')}</label><input type="number" id="bkBirth" class="form-control" placeholder="${L('مثلاً ۱۳۷۰', 'e.g. 1991')}" min="1200" max="1500" inputmode="numeric"></div></div>
                <button class="action-btn" onclick="Tools6.bdayAdd()">${L('افزودن', 'Add')}</button>
                <div id="bkMsg" class="result-sub" style="color:#ef4444"></div>
                <div id="bkList" class="bk-list"></div>`;
        }
    };
    const oh = Tools.html;
    Tools.html = function (id) { return PAGES[id] ? PAGES[id]() : oh.apply(this, arguments); };
})();
