/* ============================================================
   tools.js — محتوای HTML و منطق تمام ابزارها (نسخه نهایی)
   ============================================================ */

const Tools = {
    html(id) {
        const isFa = AppState.lang === 'fa';
        const t = TRANSLATIONS[AppState.lang];

        switch (id) {
            /* ============ وام ============ */
            case 'loan': return `
                <div class="form-group"><label>${isFa ? 'مبلغ وام (تومان)' : 'Loan Amount (Toman)'}</label><input type="number" id="loanAmount" class="form-control" placeholder="100000000" min="0"></div>
                <div class="form-group"><label>${isFa ? 'نرخ بهره سالانه (٪)' : 'Annual Interest Rate (%)'}</label><input type="number" id="loanRate" class="form-control" placeholder="20" min="0" step="0.1"></div>
                <div class="form-group"><label>${isFa ? 'مدت بازپرداخت (ماه)' : 'Term (Months)'}</label><input type="number" id="loanTerm" class="form-control" placeholder="36" min="1"></div>
                <button class="action-btn" onclick="ToolLogic.loan()">${isFa ? 'محاسبه قسط' : 'Calculate'}</button>
                <div id="resBox" class="result-card"><div id="loanContent"></div></div>
                ${Utils.clearButton(() => { ['loanAmount','loanRate','loanTerm'].forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; }); Utils.hideResult('resBox'); })}
            `;

            /* ============ سود بانکی ============ */
            case 'interest': return `
                <div class="form-group"><label>${isFa ? 'مبلغ سپرده (تومان)' : 'Deposit Amount (Toman)'}</label><input type="number" id="intAmount" class="form-control" placeholder="10000000" min="0"></div>
                <div class="form-group"><label>${isFa ? 'نرخ سود سالانه (٪)' : 'Annual Interest (%)'}</label><input type="number" id="intRate" class="form-control" placeholder="18" min="0" step="0.1"></div>
                <div class="form-group"><label>${isFa ? 'مدت (ماه)' : 'Duration (Months)'}</label><input type="number" id="intMonths" class="form-control" placeholder="12" min="1"></div>
                <button class="action-btn" onclick="ToolLogic.interest()">${isFa ? 'محاسبه سود' : 'Calculate'}</button>
                <div id="resBox" class="result-card"><div id="interestContent"></div></div>
                ${Utils.clearButton(() => { ['intAmount','intRate','intMonths'].forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; }); Utils.hideResult('resBox'); })}
            `;

            /* ============ مالیات و تخفیف ============ */
            case 'vat': return `
                <div class="form-group"><label>${isFa ? 'مبلغ اصلی (تومان)' : 'Base Amount (Toman)'}</label><input type="number" id="vatAmount" class="form-control" placeholder="1000000" min="0"></div>
                <div class="form-group"><label>${isFa ? 'درصد مالیات / تخفیف (٪)' : 'Tax / Discount (%)'}</label><input type="number" id="vatRate" class="form-control" placeholder="9" min="0" step="0.1"></div>
                <div class="form-group"><label>${isFa ? 'نوع محاسبه' : 'Calculation Type'}</label><select id="vatMode" class="custom-select"><option value="vat">${isFa ? 'افزودن مالیات' : 'Add Tax'}</option><option value="discount">${isFa ? 'کسر تخفیف' : 'Apply Discount'}</option></select></div>
                <button class="action-btn" onclick="ToolLogic.vat()">${isFa ? 'محاسبه' : 'Calculate'}</button>
                <div id="resBox" class="result-card"><div id="vatContent"></div></div>
                ${Utils.clearButton(() => { const a = document.getElementById('vatAmount'); if (a) a.value = ''; const r = document.getElementById('vatRate'); if (r) r.value = ''; const m = document.getElementById('vatMode'); if (m) m.value = 'vat'; Utils.hideResult('resBox'); })}
            `;

            /* ============ مصرف برق ============ */
            case 'electric': return `
                <div class="form-group"><label>${isFa ? 'توان دستگاه (وات)' : 'Device Power (Watt)'}</label><input type="number" id="elPower" class="form-control" placeholder="1500" min="0"></div>
                <div class="form-group"><label>${isFa ? 'ساعت استفاده در روز' : 'Hours per Day'}</label><input type="number" id="elHours" class="form-control" placeholder="4" min="0" max="24" step="0.1"></div>
                <div class="form-group"><label>${isFa ? 'تعداد روز' : 'Number of Days'}</label><input type="number" id="elDays" class="form-control" placeholder="30" min="1" max="365"></div>
                <div class="form-group"><label>${isFa ? 'قیمت هر کیلووات‌ساعت (تومان)' : 'Price per kWh (Toman)'}</label><input type="number" id="elPrice" class="form-control" placeholder="5000" min="0"></div>
                <button class="action-btn" onclick="ToolLogic.electric()">${isFa ? 'محاسبه هزینه' : 'Calculate Cost'}</button>
                <div id="resBox" class="result-card"><div id="electricContent"></div></div>
                ${Utils.clearButton(() => { ['elPower','elHours','elDays','elPrice'].forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; }); Utils.hideResult('resBox'); })}
            `;

            /* ============ ماشین‌حساب ============ */
            case 'calc': return `
                <div class="calc-display" id="calcDisplay">0</div>
                <div class="calc-grid">
                    <button class="calc-btn fn" onclick="ToolLogic.calcClear()">C</button><button class="calc-btn fn" onclick="ToolLogic.calcBack()">⌫</button><button class="calc-btn op" onclick="ToolLogic.calcOp('%')">%</button><button class="calc-btn op" onclick="ToolLogic.calcOp('/')">÷</button>
                    <button class="calc-btn" onclick="ToolLogic.calcNum('7')">7</button><button class="calc-btn" onclick="ToolLogic.calcNum('8')">8</button><button class="calc-btn" onclick="ToolLogic.calcNum('9')">9</button><button class="calc-btn op" onclick="ToolLogic.calcOp('*')">×</button>
                    <button class="calc-btn" onclick="ToolLogic.calcNum('4')">4</button><button class="calc-btn" onclick="ToolLogic.calcNum('5')">5</button><button class="calc-btn" onclick="ToolLogic.calcNum('6')">6</button><button class="calc-btn op" onclick="ToolLogic.calcOp('-')">−</button>
                    <button class="calc-btn" onclick="ToolLogic.calcNum('1')">1</button><button class="calc-btn" onclick="ToolLogic.calcNum('2')">2</button><button class="calc-btn" onclick="ToolLogic.calcNum('3')">3</button><button class="calc-btn op" onclick="ToolLogic.calcOp('+')">+</button>
                    <button class="calc-btn" onclick="ToolLogic.calcNum('0')" style="grid-column: span 2;">0</button><button class="calc-btn" onclick="ToolLogic.calcNum('.')">.</button><button class="calc-btn eq" onclick="ToolLogic.calcEquals()">=</button>
                </div>
            `;

            /* ============ کالری روزانه ============ */
            case 'tdee': return `
                <div class="grid-2">
                    <div class="form-group"><label>${isFa ? 'وزن (kg)' : 'Weight (kg)'}</label><input type="number" id="tdWeight" class="form-control" placeholder="70" min="1"></div>
                    <div class="form-group"><label>${isFa ? 'قد (cm)' : 'Height (cm)'}</label><input type="number" id="tdHeight" class="form-control" placeholder="175" min="1"></div>
                </div>
                <div class="form-group"><label>${isFa ? 'سن (سال)' : 'Age (Years)'}</label><input type="number" id="tdAge" class="form-control" placeholder="30" min="1"></div>
                <div class="form-group"><label>${isFa ? 'جنسیت' : 'Gender'}</label><select id="tdGender" class="custom-select"><option value="male">${isFa ? 'مرد' : 'Male'}</option><option value="female">${isFa ? 'زن' : 'Female'}</option></select></div>
                <div class="form-group"><label>${isFa ? 'سطح فعالیت' : 'Activity Level'}</label><select id="tdActivity" class="custom-select"><option value="1.2">${isFa ? 'کم‌تحرک' : 'Sedentary'}</option><option value="1.375" selected>${isFa ? 'فعالیت سبک' : 'Light'}</option><option value="1.55">${isFa ? 'فعالیت متوسط' : 'Moderate'}</option><option value="1.725">${isFa ? 'فعالیت زیاد' : 'Active'}</option><option value="1.9">${isFa ? 'فعالیت شدید' : 'Very Active'}</option></select></div>
                <button class="action-btn" onclick="ToolLogic.tdee()">${isFa ? 'محاسبه کالری' : 'Calculate'}</button>
                <div id="resBox" class="result-card"><div id="tdeeContent"></div></div>
                ${Utils.clearButton(() => { ['tdWeight','tdHeight','tdAge'].forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; }); const g = document.getElementById('tdGender'); if (g) g.value = 'male'; const a = document.getElementById('tdActivity'); if (a) a.value = '1.375'; Utils.hideResult('resBox'); })}
            `;

            /* ============ آب مورد نیاز ============ */
            case 'water': return `
                <div class="form-group"><label>${isFa ? 'وزن (kg)' : 'Weight (kg)'}</label><input type="number" id="waterWeight" class="form-control" placeholder="70" min="1"></div>
                <div class="form-group"><label>${isFa ? 'سطح فعالیت' : 'Activity Level'}</label><select id="waterActivity" class="custom-select"><option value="30">${isFa ? 'کم‌تحرک' : 'Low'}</option><option value="35" selected>${isFa ? 'متوسط' : 'Moderate'}</option><option value="40">${isFa ? 'فعال' : 'Active'}</option><option value="45">${isFa ? 'خیلی فعال' : 'Very Active'}</option></select></div>
                <button class="action-btn" onclick="ToolLogic.water()">${isFa ? 'محاسبه آب' : 'Calculate'}</button>
                <div id="resBox" class="result-card"><div id="waterContent"></div></div>
                ${Utils.clearButton(() => { const w = document.getElementById('waterWeight'); if (w) w.value = ''; const a = document.getElementById('waterActivity'); if (a) a.value = '35'; Utils.hideResult('resBox'); })}
            `;

            /* ============ تمرین تنفس ============ */
            case 'breath': return `
                <div style="text-align:center;">
                    <p style="margin-bottom:20px; font-size:0.9rem; color:#aaa;">${isFa ? 'هماهنگ با دایره نفس بکشید.' : 'Breathe with the circle.'}</p>
                    <div class="breath-timer" id="breathTimer">4s</div>
                    <div class="breath-circle" id="breathCircle">${isFa ? 'آماده' : 'Ready'}</div>
                    <button class="action-btn" id="breathStartBtn" onclick="ToolLogic.breathStart()">${isFa ? 'شروع' : 'Start'}</button>
                    <button class="action-btn outline danger" onclick="ToolLogic.breathStop()">${isFa ? 'توقف' : 'Stop'}</button>
                </div>
            `;

            /* ============ فاصله دو تاریخ ============ */
            case 'datediff': return `
                <div style="margin-bottom:15px; display:flex; align-items:center; gap:10px;"><span style="font-size:0.85rem; color:#ccc;">${isFa ? 'تاریخ شروع' : 'Start Date'}</span></div>
                <div class="date-selectors" style="margin-bottom:15px;"><select id="startDay" class="custom-select"></select><select id="startMonth" class="custom-select"></select><select id="startYear" class="custom-select"></select></div>
                <div style="margin-bottom:15px; display:flex; align-items:center;"><span style="font-size:0.85rem; color:#ccc;">${isFa ? 'تاریخ پایان' : 'End Date'}</span></div>
                <div class="date-selectors" style="margin-bottom:20px;"><select id="endDay" class="custom-select"></select><select id="endMonth" class="custom-select"></select><select id="endYear" class="custom-select"></select></div>
                <div style="border-top:1px dashed rgba(255,255,255,0.1); margin:20px 0;"></div>
                <div id="resBox" class="result-card active" style="border:none; background:transparent;"><div id="datediffContent"></div></div>
            `;

            /* ============ روزهای کاری ============ */
            case 'workdays': return `
                <div style="margin-bottom:15px;"><span style="font-size:0.85rem; color:#ccc;">${isFa ? 'تاریخ شروع' : 'Start Date'}</span></div>
                <div class="date-selectors" style="margin-bottom:15px;"><select id="startDay" class="custom-select"></select><select id="startMonth" class="custom-select"></select><select id="startYear" class="custom-select"></select></div>
                <div style="margin-bottom:15px;"><span style="font-size:0.85rem; color:#ccc;">${isFa ? 'تاریخ پایان' : 'End Date'}</span></div>
                <div class="date-selectors" style="margin-bottom:20px;"><select id="endDay" class="custom-select"></select><select id="endMonth" class="custom-select"></select><select id="endYear" class="custom-select"></select></div>
                <div style="border-top:1px dashed rgba(255,255,255,0.1); margin:20px 0;"></div>
                <div id="resBox" class="result-card active" style="border:none; background:transparent;"><div id="workdaysContent"></div></div>
            `;

            /* ============ محاسبه سن ============ */
            case 'age': return `
                <div style="margin-bottom:15px;"><span style="font-size:0.85rem; color:#ccc;">${isFa ? 'تاریخ تولد' : 'Date of Birth'}</span></div>
                <div class="date-selectors" style="margin-bottom:20px;"><select id="startDay" class="custom-select"></select><select id="startMonth" class="custom-select"></select><select id="startYear" class="custom-select"></select></div>
                <div id="resBox" class="result-card active" style="border:none; background:transparent;"><div id="ageContent"></div></div>
            `;

            /* ============ ساعت جهانی ============ */
            case 'worldclock': return `<div id="worldClockList" style="display:flex; flex-direction:column; gap:10px;"></div>`;

            /* ============ شمارش کلمات ============ */
            case 'word': return `
                <div class="form-group"><label>${isFa ? 'متن خود را وارد کنید' : 'Enter your text'}</label><textarea id="wordInput" class="form-control" rows="6" placeholder="${isFa ? 'متن...' : 'Text...'}"></textarea></div>
                <div id="resBox" class="result-card active" style="border:none; background:transparent;"><div id="wordContent"></div></div>
                ${Utils.clearButton(() => { const el = document.getElementById('wordInput'); if (el) el.value = ''; ToolLogic.word(); })}
            `;

            /* ============ تغییر سایز عکس ============ */
            case 'img-resize': return `
                <div class="form-group"><label class="upload-area" for="resizeFile"><div class="upload-icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg></div><div>${t.uploadHint}</div><input type="file" id="resizeFile" accept="image/*" onchange="ToolLogic.imgResizeLoad(this)"></label></div>
                <div class="grid-2">
                    <div class="form-group"><label>${isFa ? 'عرض (px)' : 'Width (px)'}</label><input type="number" id="resizeW" class="form-control" min="1"></div>
                    <div class="form-group"><label>${isFa ? 'ارتفاع (px)' : 'Height (px)'}</label><input type="number" id="resizeH" class="form-control" min="1"></div>
                </div>
                <label style="display:flex; align-items:center; gap:8px; font-size:0.85rem; color:#ccc; margin-bottom:15px;"><input type="checkbox" id="resizeKeepRatio" checked onchange="ToolLogic.imgResizeRatioToggle()" style="width:18px;height:18px;accent-color:var(--accent);"> ${isFa ? 'حفظ نسبت تصویر' : 'Keep aspect ratio'}</label>
                <img id="resizePreview" class="img-preview" style="display:none;">
                <button class="action-btn" onclick="ToolLogic.imgResizeApply()">${isFa ? 'تغییر سایز و دانلود' : 'Resize & Download'}</button>
                <div id="resBox" class="result-card"><div id="imgResizeContent"></div></div>
            `;

            /* ============ فشرده‌ساز عکس ============ */
            case 'img-compress': return `
                <div class="form-group"><label class="upload-area" for="compressFile"><div class="upload-icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg></div><div>${t.uploadHint}</div><input type="file" id="compressFile" accept="image/*" onchange="ToolLogic.imgCompressLoad(this)"></label></div>
                <div class="form-group"><label>${isFa ? 'کیفیت (٪)' : 'Quality (%)'} — <span id="compressVal">70</span>%</label><input type="range" id="compressQuality" min="10" max="100" value="70" step="5" oninput="document.getElementById('compressVal').textContent=this.value" style="width:100%; accent-color:var(--accent);"></div>
                <img id="compressPreview" class="img-preview" style="display:none;">
                <button class="action-btn" onclick="ToolLogic.imgCompressApply()">${isFa ? 'فشرده‌سازی و دانلود' : 'Compress & Download'}</button>
                <div id="resBox" class="result-card"><div id="imgCompressContent"></div></div>
            `;

            /* ============ عکس به PDF ============ */
            case 'img-pdf': return `
                <div class="form-group"><label class="upload-area" for="pdfFiles"><div class="upload-icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div><div>${isFa ? 'یک یا چند عکس انتخاب کنید' : 'Choose one or more images'}</div><input type="file" id="pdfFiles" accept="image/*" multiple onchange="ToolLogic.imgPdfLoad(this)"></label></div>
                <div id="pdfPreviewList" style="margin-bottom:15px;"></div>
                <button class="action-btn" onclick="ToolLogic.imgPdfApply()">${isFa ? 'ساخت PDF و دانلود' : 'Create PDF & Download'}</button>
                <div id="resBox" class="result-card"><div id="imgPdfContent"></div></div>
            `;

            /* ============ تبدیل واحد ============ */
            case 'unit': return `
                <div class="form-group"><label>${isFa ? 'دسته واحد' : 'Unit Category'}</label><select id="unitCat" class="custom-select" onchange="ToolLogic.unitBuild()"><option value="length">${isFa ? 'طول' : 'Length'}</option><option value="mass">${isFa ? 'جرم' : 'Mass'}</option><option value="temp">${isFa ? 'دما' : 'Temperature'}</option><option value="area">${isFa ? 'مساحت' : 'Area'}</option><option value="volume">${isFa ? 'حجم' : 'Volume'}</option><option value="time">${isFa ? 'زمان' : 'Time'}</option></select></div>
                <div class="unit-row"><input type="number" id="unitFrom" class="form-control" placeholder="1" oninput="ToolLogic.unitConvert()"><select id="unitFromSel" class="custom-select" onchange="ToolLogic.unitConvert()"></select></div>
                <div class="unit-row"><input type="number" id="unitTo" class="form-control" placeholder="0" readonly><select id="unitToSel" class="custom-select" onchange="ToolLogic.unitConvert()"></select></div>
                <div id="unitNote" style="font-size:0.8rem; color:#888; text-align:center; margin-top:8px;"></div>
            `;

            /* ============ تولید رمز عبور ============ */
            case 'password': return `
                <div class="form-group">
                    <label>${isFa ? 'طول رمز عبور' : 'Password Length'} — <span id="passLenVal">16</span></label>
                    <input type="range" id="passLength" min="6" max="64" value="16" oninput="document.getElementById('passLenVal').textContent=this.value" style="width:100%; accent-color:var(--accent);">
                </div>
                <div class="form-group" style="display:flex; gap:10px; flex-wrap:wrap;">
                    <label style="display:flex; align-items:center; gap:5px; font-size:0.85rem;"><input type="checkbox" id="passUpper" checked> ${isFa ? 'حروف بزرگ' : 'Uppercase'}</label>
                    <label style="display:flex; align-items:center; gap:5px; font-size:0.85rem;"><input type="checkbox" id="passLower" checked> ${isFa ? 'حروف کوچک' : 'Lowercase'}</label>
                    <label style="display:flex; align-items:center; gap:5px; font-size:0.85rem;"><input type="checkbox" id="passNum" checked> ${isFa ? 'اعداد' : 'Numbers'}</label>
                    <label style="display:flex; align-items:center; gap:5px; font-size:0.85rem;"><input type="checkbox" id="passSym" checked> ${isFa ? 'نمادها' : 'Symbols'}</label>
                </div>
                <button class="action-btn" onclick="ToolLogic.password()">${isFa ? 'تولید رمز' : 'Generate'}</button>
                <div id="resBox" class="result-card"><div id="passContent" style="word-break:break-all; font-family:monospace; font-size:1.2rem; direction:ltr;"></div></div>
            `;

            /* ============ تولید QR Code ============ */
            case 'qrcode': return `
                <div class="form-group"><label>${isFa ? 'متن یا لینک خود را وارد کنید' : 'Enter text or link'}</label><textarea id="qrText" class="form-control" rows="3" placeholder="https://example.com"></textarea></div>
                <button class="action-btn" onclick="ToolLogic.qrcode()">${isFa ? 'ساخت QR Code' : 'Generate QR'}</button>
                <div id="resBox" class="result-card" style="display:flex; flex-direction:column; align-items:center;"><div id="qrContent"></div></div>
            `;

            /* ============ مبدل تاریخ ============ */
            case 'dateconvert': return `
                <div class="form-group"><label>${isFa ? 'نوع تبدیل' : 'Conversion Type'}</label><select id="convertMode" class="custom-select" onchange="ToolLogic.dateconvertInit()"><option value="j2g">${isFa ? 'شمسی به میلادی' : 'Jalali to Gregorian'}</option><option value="g2j">${isFa ? 'میلادی به شمسی' : 'Gregorian to Jalali'}</option></select></div>
                <div id="convertInputs"></div>
                <div id="resBox" class="result-card active" style="border:none; background:transparent;"><div id="convertContent"></div></div>
            `;

            /* ============ شاخص BMI ============ */
            case 'bmi': return `
                <div class="grid-2">
                    <div class="form-group"><label>${isFa ? 'وزن (kg)' : 'Weight (kg)'}</label><input type="number" id="bmiWeight" class="form-control" placeholder="70" min="1"></div>
                    <div class="form-group"><label>${isFa ? 'قد (cm)' : 'Height (cm)'}</label><input type="number" id="bmiHeight" class="form-control" placeholder="175" min="1"></div>
                </div>
                <button class="action-btn" onclick="ToolLogic.bmi()">${isFa ? 'محاسبه BMI' : 'Calculate BMI'}</button>
                <div id="resBox" class="result-card"><div id="bmiContent"></div></div>
                ${Utils.clearButton(() => { ['bmiWeight','bmiHeight'].forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; }); Utils.hideResult('resBox'); })}
            `;

            /* ============ تایمر ============ */
            case 'timer': return `
                <div class="timer-display" id="timerDisplay">00:00</div>
                <div style="display:flex; gap:10px; margin-bottom:20px;">
                    <div class="form-group" style="flex:1;"><label>${isFa ? 'دقیقه' : 'Minute'}</label><input type="number" id="timerMin" class="form-control" value="5" min="0" max="60"></div>
                    <div class="form-group" style="flex:1;"><label>${isFa ? 'ثانیه' : 'Second'}</label><input type="number" id="timerSec" class="form-control" value="0" min="0" max="59"></div>
                </div>
                <div style="display:flex; gap:10px;">
                    <button class="action-btn" onclick="ToolLogic.timerStart()">${isFa ? 'شروع' : 'Start'}</button>
                    <button class="action-btn outline" onclick="ToolLogic.timerPause()">${isFa ? 'توقف' : 'Pause'}</button>
                    <button class="action-btn outline danger" onclick="ToolLogic.timerReset()">${isFa ? 'ریست' : 'Reset'}</button>
                </div>
            `;

            /* ============ گردونه شانس ============ */
            case 'wheel': return `
                <div class="wheel-list-container" id="wheelList"></div>
                <div class="wheel-item-row">
                    <input type="text" id="newWheelName" placeholder="${isFa ? 'اسم جدید...' : 'New name...'}">
                    <input type="color" id="newWheelColor" value="#3b82f6">
                    <button onclick="ToolLogic.wheelAdd()">+</button>
                </div>
                <div class="wheel-container"><div class="wheel-pointer"></div><div class="wheel" id="wheelGraphic"></div></div>
                <button class="action-btn" onclick="ToolLogic.wheelSpin()">${isFa ? 'چرخاندن گردونه' : 'Spin'}</button>
                <div id="resBox" class="result-card"><div class="result-value" id="wheelResult"></div></div>
            `;

            default: return '';
        }
    }
};

const ToolLogic = {
    loan() {
        try {
            const isFa = AppState.lang === 'fa';
            const amount = Utils.num('loanAmount'); const rate = Utils.num('loanRate'); const term = Utils.num('loanTerm');
            if (!amount || amount <= 0 || isNaN(rate) || rate < 0 || !term || term <= 0) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
            const monthlyRate = (rate / 100) / 12;
            let monthly = monthlyRate === 0 ? amount / term : amount * monthlyRate * Math.pow(1 + monthlyRate, term) / (Math.pow(1 + monthlyRate, term) - 1);
            const total = monthly * term;
            Utils.showResult('resBox', `<div class="result-value">${Utils.fmt(monthly)} ${isFa ? 'تومان' : 'Toman'}</div><div class="result-sub">${isFa ? 'قسط ماهانه' : 'Monthly Payment'}</div><div class="result-row"><span class="result-label">${isFa ? 'مبلغ کل بازپرداخت' : 'Total Payment'}</span><strong>${Utils.fmt(total)}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'سود کل' : 'Total Interest'}</span><strong>${Utils.fmt(total - amount)}</strong></div><button class="copy-btn" onclick="Utils.copy(document.getElementById('resBox').innerText, this)">${Utils.t().copy}</button>`);
        } catch (e) { console.error(e); }
    },
    interest() {
        try {
            const isFa = AppState.lang === 'fa';
            const amount = Utils.num('intAmount'); const rate = Utils.num('intRate'); const months = Utils.num('intMonths');
            if (!amount || amount <= 0 || isNaN(rate) || rate < 0 || !months || months <= 0) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
            const profit = amount * (rate / 100) * (months / 12);
            Utils.showResult('resBox', `<div class="result-value">${Utils.fmt(profit)} ${isFa ? 'تومان' : 'Toman'}</div><div class="result-sub">${isFa ? 'سود دریافتی' : 'Profit'}</div><div class="result-row"><span class="result-label">${isFa ? 'موجودی نهایی' : 'Final Balance'}</span><strong>${Utils.fmt(amount + profit)}</strong></div><button class="copy-btn" onclick="Utils.copy(document.getElementById('resBox').innerText, this)">${Utils.t().copy}</button>`);
        } catch (e) { console.error(e); }
    },
    vat() {
        try {
            const isFa = AppState.lang === 'fa';
            const amount = Utils.num('vatAmount'); const rate = Utils.num('vatRate'); const mode = document.getElementById('vatMode').value;
            if (!amount || amount <= 0 || isNaN(rate) || rate < 0) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
            const diff = amount * (rate / 100); const final = mode === 'vat' ? amount + diff : amount - diff;
            Utils.showResult('resBox', `<div class="result-value">${Utils.fmt(final)} ${isFa ? 'تومان' : 'Toman'}</div><div class="result-sub">${isFa ? 'مبلغ نهایی' : 'Final Amount'}</div><div class="result-row"><span class="result-label">${mode === 'vat' ? (isFa ? 'مالیات' : 'Tax') : (isFa ? 'تخفیف' : 'Discount')}</span><strong>${Utils.fmt(diff)}</strong></div><button class="copy-btn" onclick="Utils.copy(document.getElementById('resBox').innerText, this)">${Utils.t().copy}</button>`);
        } catch (e) { console.error(e); }
    },
    electric() {
        try {
            const isFa = AppState.lang === 'fa';
            const p = Utils.num('elPower'); const h = Utils.num('elHours'); const d = Utils.num('elDays'); const price = Utils.num('elPrice');
            if ([p, h, d, price].some(v => isNaN(v) || v < 0) || p <= 0 || h <= 0 || d <= 0) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
            const kwh = (p * h * d) / 1000; const cost = kwh * price;
            Utils.showResult('resBox', `<div class="result-value">${Utils.fmt(cost)} ${isFa ? 'تومان' : 'Toman'}</div><div class="result-sub">${isFa ? 'هزینه مصرف' : 'Total Cost'}</div><div class="result-row"><span class="result-label">${isFa ? 'مصرف (kWh)' : 'Consumption (kWh)'}</span><strong>${Utils.fmt(kwh)}</strong></div><button class="copy-btn" onclick="Utils.copy(document.getElementById('resBox').innerText, this)">${Utils.t().copy}</button>`);
        } catch (e) { console.error(e); }
    },
    calcState: { expr: '0', justEvaluated: false },
    calcNum(n) { const s = ToolLogic.calcState; if (s.justEvaluated) { s.expr = '0'; s.justEvaluated = false; } if (s.expr === '0' && n !== '.') s.expr = n; else s.expr += n; ToolLogic.calcRender(); },
    calcOp(op) { const s = ToolLogic.calcState; s.justEvaluated = false; if (['+', '-', '*', '/', '%'].includes(s.expr.slice(-1))) s.expr = s.expr.slice(0, -1); s.expr += op; ToolLogic.calcRender(); },
    calcClear() { ToolLogic.calcState.expr = '0'; ToolLogic.calcState.justEvaluated = false; ToolLogic.calcRender(); },
    calcBack() { const s = ToolLogic.calcState; if (s.justEvaluated) { s.expr = '0'; s.justEvaluated = false; } else s.expr = s.expr.length > 1 ? s.expr.slice(0, -1) : '0'; ToolLogic.calcRender(); },
    calcEquals() { const s = ToolLogic.calcState; try { const expr = s.expr.replace(/%/g, '/100'); if (!/^[0-9+\-*/.() ]+$/.test(expr)) throw new Error('bad'); const result = Function('"use strict";return (' + expr + ')')(); if (!isFinite(result)) throw new Error('inf'); s.expr = String(Math.round(result * 1e10) / 1e10); s.justEvaluated = true; ToolLogic.calcRender(); } catch (e) { s.expr = 'Error'; s.justEvaluated = true; ToolLogic.calcRender(); } },
    calcRender() { const el = document.getElementById('calcDisplay'); if (el) el.textContent = ToolLogic.calcState.expr; },

    tdee() {
        try {
            const isFa = AppState.lang === 'fa';
            const w = Utils.num('tdWeight'); const h = Utils.num('tdHeight'); const a = Utils.num('tdAge'); const g = document.getElementById('tdGender').value; const act = parseFloat(document.getElementById('tdActivity').value);
            if ([w, h, a].some(v => isNaN(v) || v <= 0)) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
            const bmr = 10 * w + 6.25 * h - 5 * a + (g === 'male' ? 5 : -161);
            const tdee = bmr * act;
            Utils.showResult('resBox', `<div class="result-value">${Utils.fmt(tdee)} kcal</div><div class="result-sub">${isFa ? 'کالری نگهداری وزن' : 'Maintenance Calories'}</div><div class="result-row"><span class="result-label">${isFa ? 'کاهش وزن' : 'Weight Loss'}</span><strong>${Utils.fmt(tdee - 500)}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'افزایش وزن' : 'Weight Gain'}</span><strong>${Utils.fmt(tdee + 500)}</strong></div><button class="copy-btn" onclick="Utils.copy(document.getElementById('resBox').innerText, this)">${Utils.t().copy}</button>`);
        } catch (e) { console.error(e); }
    },
    water() {
        try {
            const isFa = AppState.lang === 'fa';
            const w = Utils.num('waterWeight'); const factor = parseFloat(document.getElementById('waterActivity').value);
            if (isNaN(w) || w <= 0) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
            const ml = w * factor;
            Utils.showResult('resBox', `<div class="result-value">${Utils.fmt(ml / 1000)} ${isFa ? 'لیتر' : 'Liters'}</div><div class="result-sub">${isFa ? 'آب مورد نیاز روزانه' : 'Daily Water Intake'}</div><div class="result-row"><span class="result-label">${isFa ? 'تعداد لیوان (۲۵۰ml)' : 'Glasses (250ml)'}</span><strong>${Math.round(ml / 250)}</strong></div>`);
        } catch (e) { console.error(e); }
    },
    bmi() {
        const isFa = AppState.lang === 'fa';
        const w = Utils.num('bmiWeight'); const h = Utils.num('bmiHeight');
        if (!w || w <= 0 || !h || h <= 0) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
        const bmi = w / Math.pow(h / 100, 2);
        let status, color;
        if (bmi < 18.5) { status = isFa ? 'کمبود وزن' : 'Underweight'; color = '#0ea5e9'; }
        else if (bmi < 25) { status = isFa ? 'وزن نرمال' : 'Normal weight'; color = '#10b981'; }
        else if (bmi < 30) { status = isFa ? 'اضافه وزن' : 'Overweight'; color = '#f59e0b'; }
        else { status = isFa ? 'چاقی' : 'Obese'; color = '#ef4444'; }
        Utils.showResult('resBox', `<div class="result-value" style="color:${color}">${bmi.toFixed(1)}</div><div class="result-sub" style="color:${color}">${status}</div><div class="result-row"><span class="result-label">${isFa ? 'وزن' : 'Weight'}</span><strong>${w} kg</strong></div><div class="result-row"><span class="result-label">${isFa ? 'قد' : 'Height'}</span><strong>${h} cm</strong></div><button class="copy-btn" onclick="Utils.copy(document.getElementById('resBox').innerText, this)">${Utils.t().copy}</button>`);
    },

    breathState: { step: 0, countdown: 4, cycleTO: null, cdInterval: null, running: false },
    breathStart() { if (ToolLogic.breathState.running) return; ToolLogic.breathState.running = true; ToolLogic.breathCycle(); },
    breathStop() { ToolLogic.breathState.running = false; clearTimeout(ToolLogic.breathState.cycleTO); clearInterval(ToolLogic.breathState.cdInterval); const c = document.getElementById('breathCircle'); const tm = document.getElementById('breathTimer'); if (c) { c.style.transform = 'scale(1)'; c.style.background = 'var(--accent-glow)'; c.textContent = AppState.lang === 'fa' ? 'آماده' : 'Ready'; c.style.color = ''; } if (tm) tm.textContent = '4s'; ToolLogic.breathState.step = 0; },
    breathCycle() { const st = ToolLogic.breathState; if (!st.running) return; const circle = document.getElementById('breathCircle'); const timerText = document.getElementById('breathTimer'); if (!circle || !timerText) { ToolLogic.breathStop(); return; } const isFa = AppState.lang === 'fa'; const texts = isFa ? ['دم', 'نگه‌داشتن', 'بازدم', 'نگه‌داشتن'] : ['Inhale', 'Hold', 'Exhale', 'Hold']; st.countdown = 4; timerText.textContent = st.countdown + 's'; clearInterval(st.cdInterval); st.cdInterval = setInterval(() => { st.countdown--; if (st.countdown >= 0) timerText.textContent = st.countdown + 's'; }, 1000); if (st.step === 0) { circle.style.transform = 'scale(1.2)'; circle.style.background = 'var(--accent)'; circle.style.color = '#fff'; circle.textContent = texts[0]; } else if (st.step === 1) { circle.textContent = texts[1]; } else if (st.step === 2) { circle.style.transform = 'scale(1)'; circle.style.background = 'var(--accent-glow)'; circle.style.color = 'var(--text-color)'; circle.textContent = texts[2]; } else { circle.textContent = texts[3]; } st.step = (st.step + 1) % 4; st.cycleTO = setTimeout(ToolLogic.breathCycle, 4000); },

    datediffInit() { try { Calendar.populate('start', () => ToolLogic.datediff()); Calendar.populate('end', () => ToolLogic.datediff()); ToolLogic.datediff(); } catch (e) { console.error(e); } },
    datediff() { const isFa = AppState.lang === 'fa'; try { const content = document.getElementById('datediffContent'); if (!content) return; const s = Calendar.read('start'); const e = Calendar.read('end'); if (!s || !e) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ را انتخاب کنید' : 'Select a date'}</div>`; const r = Calendar.diff(s, e); if (!r) return content.innerHTML = `<div class="result-value">${isFa ? 'تقویم در دسترس نیست' : 'Calendar unavailable'}</div>`; content.innerHTML = `<div class="result-value" style="font-size:2rem;">${r.years} ${isFa ? 'سال و' : 'y'} ${r.months} ${isFa ? 'ماه و' : 'm'} ${r.days} ${isFa ? 'روز' : 'd'}</div><div style="font-size:1rem; color:#aaa; margin:10px 0;">${Utils.fmt(r.totalDays)} ${isFa ? 'روز' : 'days'}</div><button class="copy-btn" onclick="Utils.copy(document.getElementById('datediffContent').innerText, this)">${Utils.t().copy}</button>`; } catch (err) { console.error(err); } },

    workdaysInit() { try { Calendar.populate('start', () => ToolLogic.workdays()); Calendar.populate('end', () => ToolLogic.workdays()); ToolLogic.workdays(); } catch (e) { console.error(e); } },
    workdays() { const isFa = AppState.lang === 'fa'; try { const content = document.getElementById('workdaysContent'); if (!content) return; const s = Calendar.read('start'); const e = Calendar.read('end'); if (!s || !e) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ را انتخاب کنید' : 'Select a date'}</div>`; let cur = Calendar.toDate(s); const end = Calendar.toDate(e); if (!cur || !end) return content.innerHTML = `<div class="result-value">${isFa ? 'تقویم در دسترس نیست' : 'Calendar unavailable'}</div>`; if (end < cur) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ پایان باید بعد از شروع باشد' : 'End date must be after start'}</div>`; let business = 0, holidays = 0, total = 0; while (cur <= end) { const day = cur.getDay(); total++; if (day === 5) holidays++; else business++; cur = new Date(cur.getTime() + 86400000); } content.innerHTML = `<div class="result-value">${business} ${isFa ? 'روز کاری' : 'business days'}</div><div class="result-row"><span class="result-label">${isFa ? 'کل روزها' : 'Total days'}</span><strong>${total}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'جمعه‌ها' : 'Fridays'}</span><strong>${holidays}</strong></div><button class="copy-btn" onclick="Utils.copy(document.getElementById('workdaysContent').innerText, this)">${Utils.t().copy}</button>`; } catch (err) { console.error(err); } },

    ageInit() { try { Calendar.populate('start', () => ToolLogic.age()); ToolLogic.age(); } catch (e) { console.error(e); } },
    age() { const isFa = AppState.lang === 'fa'; try { const content = document.getElementById('ageContent'); if (!content) return; const b = Calendar.read('start'); if (!b) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ تولد را انتخاب کنید' : 'Select birth date'}</div>`; const todayJ = Calendar.todayJalali(); const r = Calendar.diff(b, todayJ); if (!r) return content.innerHTML = `<div class="result-value">${isFa ? 'تقویم در دسترس نیست' : 'Calendar unavailable'}</div>`; content.innerHTML = `<div class="result-value">${r.years} ${isFa ? 'سال' : 'years'}</div><div class="result-row"><span class="result-label">${isFa ? 'به ماه' : 'In months'}</span><strong>${r.years * 12 + r.months}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'به روز' : 'In days'}</span><strong>${Utils.fmt(r.totalDays)}</strong></div><button class="copy-btn" onclick="Utils.copy(document.getElementById('ageContent').innerText, this)">${Utils.t().copy}</button>`; } catch (err) { console.error(err); } },

    worldClockInterval: null,
    worldClockStart() {
        const cities = [{ name: 'تهران', en: 'Tehran', tz: 'Asia/Tehran', code: 'IR' },{ name: 'لندن', en: 'London', tz: 'Europe/London', code: 'UK' },{ name: 'نیویورک', en: 'New York', tz: 'America/New_York', code: 'US' },{ name: 'توکیو', en: 'Tokyo', tz: 'Asia/Tokyo', code: 'JP' },{ name: 'دبی', en: 'Dubai', tz: 'Asia/Dubai', code: 'AE' }];
        const isFa = AppState.lang === 'fa';
        if (ToolLogic.worldClockInterval) clearInterval(ToolLogic.worldClockInterval);
        const update = () => {
            const list = document.getElementById('worldClockList'); if (!list) { clearInterval(ToolLogic.worldClockInterval); return; }
            const now = new Date(); const tehranParts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
            list.innerHTML = cities.map(c => {
                const time = new Intl.DateTimeFormat('en-GB', { timeZone: c.tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
                let diffTxt; if (c.tz === 'Asia/Tehran') diffTxt = isFa ? 'هم‌اکنون' : 'Same time'; else { const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; }; let d = toMin(time) - toMin(tehranParts); if (d < -720) d += 1440; if (d > 720) d -= 1440; const absH = Math.round(Math.abs(d) / 6) / 10; diffTxt = isFa ? `${absH} ساعت ${d > 0 ? 'جلوتر' : 'عقب‌تر'}` : `${absH}h ${d > 0 ? 'ahead' : 'behind'}`; }
                return `<div class="world-clock-card"><div style="display:flex; align-items:center; gap:10px;"><div class="country-badge">${c.code}</div><div style="text-align:right;"><div style="font-weight:700;">${isFa ? c.name : c.en}</div><div style="font-size:0.75rem; color:#888;">${diffTxt}</div></div></div><div style="font-size:1.2rem; font-weight:700; color:var(--accent);" dir="ltr">${time}</div></div>`;
            }).join('');
        };
        update(); ToolLogic.worldClockInterval = setInterval(update, 1000);
    },

    word() { const isFa = AppState.lang === 'fa'; const input = document.getElementById('wordInput'); const content = document.getElementById('wordContent'); if (!input || !content) return; const text = input.value.trim(); const chars = text.length; const charsNoSpace = text.replace(/\s/g, '').length; const words = text ? text.split(/\s+/).filter(w => w.length > 0).length : 0; const lines = text ? text.split(/\n/).length : 0; content.innerHTML = `<div class="result-row"><span class="result-label">${isFa ? 'کلمات' : 'Words'}</span><strong>${Utils.fmt(words)}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'کاراکترها (با فاصله)' : 'Characters'}</span><strong>${Utils.fmt(chars)}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'کاراکترها (بدون فاصله)' : 'No Spaces'}</span><strong>${Utils.fmt(charsNoSpace)}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'خطوط' : 'Lines'}</span><strong>${Utils.fmt(lines)}</strong></div>`; },

    imgResizeState: { img: null, ratio: 1 },
    imgResizeLoad(input) { const file = input.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = (e) => { const img = new Image(); img.onload = () => { ToolLogic.imgResizeState.img = img; ToolLogic.imgResizeState.ratio = img.width / img.height; document.getElementById('resizeW').value = img.width; document.getElementById('resizeH').value = img.height; const preview = document.getElementById('resizePreview'); preview.src = e.target.result; preview.style.display = 'block'; const wInput = document.getElementById('resizeW'); const hInput = document.getElementById('resizeH'); const keepRatio = document.getElementById('resizeKeepRatio'); wInput.oninput = () => { if (keepRatio.checked && wInput.value) hInput.value = Math.round(wInput.value / ToolLogic.imgResizeState.ratio); }; hInput.oninput = () => { if (keepRatio.checked && hInput.value) wInput.value = Math.round(hInput.value * ToolLogic.imgResizeState.ratio); }; }; img.src = e.target.result; }; reader.readAsDataURL(file); },
    imgResizeRatioToggle() { const keep = document.getElementById('resizeKeepRatio').checked; const wInput = document.getElementById('resizeW'); const hInput = document.getElementById('resizeH'); if (keep && ToolLogic.imgResizeState.img) { if (wInput.value) hInput.value = Math.round(wInput.value / ToolLogic.imgResizeState.ratio); } },
    imgResizeApply() { const isFa = AppState.lang === 'fa'; const img = ToolLogic.imgResizeState.img; if (!img) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'ابتدا عکس را انتخاب کنید' : 'Select an image first'}</div>`); const w = parseInt(document.getElementById('resizeW').value); const h = parseInt(document.getElementById('resizeH').value); if (!w || !h || w <= 0 || h <= 0) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'ابعاد معتبر وارد کنید' : 'Enter valid dimensions'}</div>`); const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h; const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0, w, h); const dataUrl = canvas.toDataURL('image/png'); Utils.showResult('resBox', `<div class="result-value">${w} × ${h} px</div><a href="${dataUrl}" download="resized-image.png" class="action-btn" style="display:block; text-align:center; text-decoration:none; margin-top:15px;">${isFa ? 'دانلود عکس' : 'Download Image'}</a>`); },

    imgCompressState: { img: null, originalSize: 0 },
    imgCompressLoad(input) { const file = input.files[0]; if (!file) return; ToolLogic.imgCompressState.originalSize = file.size; const reader = new FileReader(); reader.onload = (e) => { const img = new Image(); img.onload = () => { ToolLogic.imgCompressState.img = img; const preview = document.getElementById('compressPreview'); preview.src = e.target.result; preview.style.display = 'block'; }; img.src = e.target.result; }; reader.readAsDataURL(file); },
    imgCompressApply() { const isFa = AppState.lang === 'fa'; const img = ToolLogic.imgCompressState.img; if (!img) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'ابتدا عکس را انتخاب کنید' : 'Select an image first'}</div>`); const quality = parseInt(document.getElementById('compressQuality').value) / 100; const originalSize = ToolLogic.imgCompressState.originalSize || 0; const canvas = document.createElement('canvas'); canvas.width = img.width; canvas.height = img.height; const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0); const dataUrl = canvas.toDataURL('image/jpeg', quality); const base64Length = dataUrl.split(',')[1].length; const newSize = Math.round((base64Length * 3) / 4); const formatSize = (bytes) => { if (bytes === 0) return '0 B'; const k = 1024; const sizes = ['B', 'KB', 'MB']; const i = Math.floor(Math.log(bytes) / Math.log(k)); return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]; }; const savedPercent = originalSize > 0 ? Math.round((1 - newSize / originalSize) * 100) : 0; Utils.showResult('resBox', `<div class="result-value">${savedPercent}% ${isFa ? 'کاهش حجم' : 'size reduction'}</div><div class="result-row"><span class="result-label">${isFa ? 'حجم قبلی' : 'Original Size'}</span><strong>${formatSize(originalSize)}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'حجم جدید' : 'New Size'}</span><strong>${formatSize(newSize)}</strong></div><a href="${dataUrl}" download="compressed-image.jpg" class="action-btn" style="display:block; text-align:center; text-decoration:none; margin-top:15px;">${isFa ? 'دانلود عکس' : 'Download Image'}</a>`); },

    imgPdfState: { images: [] },
    imgPdfLoad(input) { const files = Array.from(input.files); if (!files.length) return; ToolLogic.imgPdfState.images = []; const list = document.getElementById('pdfPreviewList'); list.innerHTML = ''; files.forEach((file, index) => { const reader = new FileReader(); reader.onload = (e) => { const img = new Image(); img.onload = () => { ToolLogic.imgPdfState.images.push(img); const thumb = document.createElement('img'); thumb.src = e.target.result; thumb.style.width = '60px'; thumb.style.height = '60px'; thumb.style.objectFit = 'cover'; thumb.style.borderRadius = '8px'; thumb.style.margin = '2px'; list.appendChild(thumb); }; img.src = e.target.result; }; reader.readAsDataURL(file); }); },
    imgPdfApply() { const isFa = AppState.lang === 'fa'; const images = ToolLogic.imgPdfState.images; if (!images.length) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'ابتدا عکس‌ها را انتخاب کنید' : 'Select images first'}</div>`); if (typeof window.jspdf === 'undefined') return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'کتابخانه PDF لود نشده است' : 'PDF library not loaded'}</div>`); const { jsPDF } = window.jspdf; const pdf = new jsPDF(); images.forEach((img, i) => { if (i > 0) pdf.addPage(); const pageWidth = pdf.internal.pageSize.getWidth(); const pageHeight = pdf.internal.pageSize.getHeight(); const ratio = Math.min(pageWidth / img.width, pageHeight / img.height); const w = img.width * ratio; const h = img.height * ratio; const x = (pageWidth - w) / 2; const y = (pageHeight - h) / 2; const canvas = document.createElement('canvas'); canvas.width = img.width; canvas.height = img.height; canvas.getContext('2d').drawImage(img, 0, 0); const dataUrl = canvas.toDataURL('image/jpeg', 0.9); pdf.addImage(dataUrl, 'JPEG', x, y, w, h); }); pdf.save('images.pdf'); Utils.showResult('resBox', `<div class="result-value">${isFa ? 'PDF با موفقیت ساخته شد' : 'PDF created successfully'}</div>`); },

    unitData: {
        length: { name: 'طول', units: { 'm': 1, 'km': 1000, 'cm': 0.01, 'mm': 0.001, 'inch': 0.0254, 'ft': 0.3048, 'yd': 0.9144, 'mile': 1609.34 } },
        mass: { name: 'جرم', units: { 'kg': 1, 'g': 0.001, 'mg': 0.000001, 'ton': 1000, 'lb': 0.453592, 'oz': 0.0283495 } },
        temp: { name: 'دما', units: { 'C': 1, 'F': 1, 'K': 1 } },
        area: { name: 'مساحت', units: { 'm2': 1, 'km2': 1000000, 'cm2': 0.0001, 'ha': 10000, 'acre': 4046.86, 'ft2': 0.092903 } },
        volume: { name: 'حجم', units: { 'L': 1, 'mL': 0.001, 'm3': 1000, 'gal': 3.78541, 'cup': 0.236588 } },
        time: { name: 'زمان', units: { 's': 1, 'min': 60, 'h': 3600, 'day': 86400, 'week': 604800 } }
    },
    unitBuild() { const cat = document.getElementById('unitCat').value; const data = ToolLogic.unitData[cat]; const fromSel = document.getElementById('unitFromSel'); const toSel = document.getElementById('unitToSel'); const options = Object.keys(data.units).map(u => `<option value="${u}">${u}</option>`).join(''); fromSel.innerHTML = options; toSel.innerHTML = options; if (Object.keys(data.units).length > 1) { toSel.selectedIndex = 1; } ToolLogic.unitConvert(); },
    unitConvert() { const cat = document.getElementById('unitCat').value; const data = ToolLogic.unitData[cat]; const val = parseFloat(document.getElementById('unitFrom').value); const from = document.getElementById('unitFromSel').value; const to = document.getElementById('unitToSel').value; const out = document.getElementById('unitTo'); const note = document.getElementById('unitNote'); if (isNaN(val)) { out.value = ''; return; } let result; if (cat === 'temp') { let c; if (from === 'C') c = val; else if (from === 'F') c = (val - 32) * 5/9; else c = val - 273.15; if (to === 'C') result = c; else if (to === 'F') result = c * 9/5 + 32; else result = c + 273.15; } else { const base = val * data.units[from]; result = base / data.units[to]; } out.value = Math.round(result * 1e6) / 1e6; if (note) note.textContent = `${val} ${from} = ${out.value} ${to}`; },

    password() { const isFa = AppState.lang === 'fa'; const len = parseInt(document.getElementById('passLength').value); const upper = document.getElementById('passUpper').checked; const lower = document.getElementById('passLower').checked; const num = document.getElementById('passNum').checked; const sym = document.getElementById('passSym').checked; let chars = ''; if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; if (lower) chars += 'abcdefghijklmnopqrstuvwxyz'; if (num) chars += '0123456789'; if (sym) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?'; if (!chars) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'حداقل یک گزینه را انتخاب کنید' : 'Select at least one option'}</div>`); let pass = ''; for (let i = 0; i < len; i++) { pass += chars.charAt(Math.floor(Math.random() * chars.length)); } Utils.showResult('resBox', `<div class="result-value" style="word-break:break-all; font-family:monospace; direction:ltr; font-size:1.2rem;">${pass}</div><button class="copy-btn" onclick="Utils.copy('${pass}', this)">${Utils.t().copy}</button>`); },

    qrcode() { const isFa = AppState.lang === 'fa'; const text = document.getElementById('qrText').value.trim(); if (!text) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'متن را وارد کنید' : 'Enter text'}</div>`); if (typeof qrcode === 'undefined') return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'کتابخانه QR لود نشده است' : 'QR library not loaded'}</div>`); const qr = qrcode(0, 'M'); qr.addData(text); qr.make(); const imgTag = qr.createImgTag(6, 8); Utils.showResult('resBox', `<div id="qrImageContainer" style="background:#fff; padding:10px; border-radius:10px; display:inline-block;">${imgTag}</div><br><button class="copy-btn" onclick="ToolLogic.qrcodeDownload()" style="margin-top:15px;">${isFa ? 'دانلود QR' : 'Download QR'}</button>`); },
    qrcodeDownload() { const img = document.querySelector('#qrImageContainer img'); if (!img) return; const link = document.createElement('a'); link.download = 'qrcode.png'; link.href = img.src; link.click(); },

    dateconvertInit() { const isFa = AppState.lang === 'fa'; const mode = document.getElementById('convertMode').value; const container = document.getElementById('convertInputs'); const content = document.getElementById('convertContent'); if (mode === 'j2g') { container.innerHTML = `<div class="date-selectors" style="margin-bottom:15px;"><select id="jcDay" class="custom-select"></select><select id="jcMonth" class="custom-select"></select><select id="jcYear" class="custom-select"></select></div><button class="action-btn" onclick="ToolLogic.dateconvertJ2G()">${isFa ? 'تبدیل به میلادی' : 'Convert'}</button>`; Calendar.populate('jc', () => ToolLogic.dateconvertJ2G()); ToolLogic.dateconvertJ2G(); } else { container.innerHTML = `<div class="grid-2" style="margin-bottom:15px;"><div class="form-group"><label>${isFa ? 'روز' : 'Day'}</label><input type="number" id="gcDay" class="form-control" min="1" max="31"></div><div class="form-group"><label>${isFa ? 'ماه' : 'Month'}</label><input type="number" id="gcMonth" class="form-control" min="1" max="12"></div><div class="form-group"><label>${isFa ? 'سال' : 'Year'}</label><input type="number" id="gcYear" class="form-control" min="1900" max="2100"></div></div><button class="action-btn" onclick="ToolLogic.dateconvertG2J()">${isFa ? 'تبدیل به شمسی' : 'Convert'}</button>`; content.innerHTML = ''; } },
    dateconvertJ2G() { const isFa = AppState.lang === 'fa'; const content = document.getElementById('convertContent'); if (!content) return; const j = Calendar.read('jc'); if (!j) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ را انتخاب کنید' : 'Select a date'}</div>`; const g = Calendar.toGregorian(j.jy, j.jm, j.jd); if (!g) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ معتبر نیست' : 'Invalid date'}</div>`; content.innerHTML = `<div class="result-value" style="direction:ltr;">${g.gy}-${String(g.gm).padStart(2,'0')}-${String(g.gd).padStart(2,'0')}</div><div class="result-sub">${isFa ? 'تاریخ میلادی' : 'Gregorian Date'}</div><button class="copy-btn" onclick="Utils.copy(document.getElementById('convertContent').innerText, this)">${Utils.t().copy}</button>`; },
    dateconvertG2J() { const isFa = AppState.lang === 'fa'; const content = document.getElementById('convertContent'); if (!content) return; const d = parseInt(document.getElementById('gcDay').value); const m = parseInt(document.getElementById('gcMonth').value); const y = parseInt(document.getElementById('gcYear').value); if (!d || !m || !y || d > 31 || m > 12) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ معتبر وارد کنید' : 'Enter a valid date'}</div>`; const j = Calendar.toJalaali(y, m, d); if (!j) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ معتبر نیست' : 'Invalid date'}</div>`; content.innerHTML = `<div class="result-value">${j.jd} ${Calendar.monthsFa[j.jm - 1]} ${j.jy}</div><div class="result-sub">${isFa ? 'تاریخ شمسی' : 'Jalali Date'}</div><button class="copy-btn" onclick="Utils.copy(document.getElementById('convertContent').innerText, this)">${Utils.t().copy}</button>`; },

    timerState: { interval: null, remaining: 0, running: false },
    timerStart() { if (ToolLogic.timerState.running) return; const min = parseInt(document.getElementById('timerMin').value) || 0; const sec = parseInt(document.getElementById('timerSec').value) || 0; ToolLogic.timerState.remaining = min * 60 + sec; if (ToolLogic.timerState.remaining <= 0) return; ToolLogic.timerState.running = true; ToolLogic.timerState.interval = setInterval(() => { ToolLogic.timerState.remaining--; ToolLogic.timerUpdateDisplay(); if (ToolLogic.timerState.remaining <= 0) { ToolLogic.timerPause(); alert(AppState.lang === 'fa' ? 'زمان تمام شد!' : 'Time is up!'); } }, 1000); ToolLogic.timerUpdateDisplay(); },
    timerPause() { ToolLogic.timerState.running = false; clearInterval(ToolLogic.timerState.interval); },
    timerReset() { ToolLogic.timerPause(); ToolLogic.timerState.remaining = 0; document.getElementById('timerMin').value = 5; document.getElementById('timerSec').value = 0; ToolLogic.timerUpdateDisplay(); },
    timerUpdateDisplay() { const display = document.getElementById('timerDisplay'); if (!display) return; const m = Math.floor(ToolLogic.timerState.remaining / 60); const s = ToolLogic.timerState.remaining % 60; display.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; },

    wheelItems: [],
    wheelRender() { const list = document.getElementById('wheelList'); const wheel = document.getElementById('wheelGraphic'); if (!list || !wheel) return; const isFa = AppState.lang === 'fa'; list.innerHTML = ToolLogic.wheelItems.map((item, i) => `<div class="wheel-item-row"><input type="text" value="${item.name}" onchange="ToolLogic.wheelUpdate(${i}, this.value)"><input type="color" value="${item.color}" onchange="ToolLogic.wheelColor(${i}, this.value)"><button onclick="ToolLogic.wheelRemove(${i})">×</button></div>`).join(''); if (ToolLogic.wheelItems.length === 0) { list.innerHTML = `<div style="text-align:center; color:#888; font-size:0.8rem; padding:10px;">${isFa ? 'شرکت‌کننده‌ای وجود ندارد' : 'No participants'}</div>`; wheel.style.background = 'rgba(255,255,255,0.05)'; return; } let gradient = []; let step = 100 / ToolLogic.wheelItems.length; ToolLogic.wheelItems.forEach((item, i) => { gradient.push(`${item.color} ${i * step}% ${(i + 1) * step}%`); }); wheel.style.background = `conic-gradient(${gradient.join(', ')})`; },
    wheelAdd() { const name = document.getElementById('newWheelName').value.trim(); const color = document.getElementById('newWheelColor').value; if (!name) return; ToolLogic.wheelItems.push({ name, color }); document.getElementById('newWheelName').value = ''; ToolLogic.wheelRender(); },
    wheelRemove(i) { ToolLogic.wheelItems.splice(i, 1); ToolLogic.wheelRender(); },
    wheelUpdate(i, val) { ToolLogic.wheelItems[i].name = val; },
    wheelColor(i, val) { ToolLogic.wheelItems[i].color = val; ToolLogic.wheelRender(); },
    wheelSpin() { const isFa = AppState.lang === 'fa'; if (ToolLogic.wheelItems.length < 2) { return Utils.showResult('resBox', `<div class="result-value">${Utils.t().noWinner}</div>`); } const wheel = document.getElementById('wheelGraphic'); const winIndex = Math.floor(Math.random() * ToolLogic.wheelItems.length); const deg = 360 * 5 + (360 - (winIndex * (360 / ToolLogic.wheelItems.length)) + 90); wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)'; wheel.style.transform = `rotate(${deg}deg)`; setTimeout(() => { Utils.showResult('resBox', `<div class="result-value" style="color:${ToolLogic.wheelItems[winIndex].color}">${ToolLogic.wheelItems[winIndex].name}</div><div class="result-sub">${isFa ? 'برنده شد!' : 'is the winner!'}</div>`); wheel.style.transition = 'none'; wheel.style.transform = `rotate(${deg % 360}deg)`; }, 4000); }
};