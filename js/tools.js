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
                <div class="form-group"><label>${isFa ? 'مبلغ وام (ریال)' : 'Loan Amount (Rial)'}</label><input type="number" id="loanAmount" class="form-control" placeholder="100000000" min="0"></div>
                <div class="form-group"><label>${isFa ? 'نرخ بهره سالانه (٪)' : 'Annual Interest Rate (%)'}</label><input type="number" id="loanRate" class="form-control" placeholder="20" min="0" step="0.1"></div>
                <div class="form-group"><label>${isFa ? 'مدت بازپرداخت (ماه)' : 'Term (Months)'}</label><input type="number" id="loanTerm" class="form-control" placeholder="36" min="1"></div>
                <button class="action-btn" onclick="ToolLogic.loan()">${isFa ? 'محاسبه قسط' : 'Calculate'}</button>
                <div id="resBox" class="result-card"><div id="loanContent"></div></div>
                ${Utils.clearButton(() => { ['loanAmount','loanRate','loanTerm'].forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; }); Utils.hideResult('resBox'); })}
            `;

            /* ============ سود بانکی ============ */
            case 'interest': return `
                <div class="form-group"><label>${isFa ? 'مبلغ سپرده (ریال)' : 'Deposit Amount (Rial)'}</label><input type="number" id="intAmount" class="form-control" placeholder="10000000" min="0"></div>
                <div class="form-group"><label>${isFa ? 'نرخ سود سالانه (٪)' : 'Annual Interest (%)'}</label><input type="number" id="intRate" class="form-control" placeholder="18" min="0" step="0.1"></div>
                <div class="form-group"><label>${isFa ? 'مدت (ماه)' : 'Duration (Months)'}</label><input type="number" id="intMonths" class="form-control" placeholder="12" min="1"></div>
                <button class="action-btn" onclick="ToolLogic.interest()">${isFa ? 'محاسبه سود' : 'Calculate'}</button>
                <div id="resBox" class="result-card"><div id="interestContent"></div></div>
                ${Utils.clearButton(() => { ['intAmount','intRate','intMonths'].forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; }); Utils.hideResult('resBox'); })}
            `;

            /* ============ مالیات و تخفیف ============ */
            case 'vat': return `
                <div class="form-group"><label>${isFa ? 'مبلغ اصلی (ریال)' : 'Base Amount (Rial)'}</label><input type="number" id="vatAmount" class="form-control" placeholder="1000000" min="0"></div>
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
                <div class="form-group"><label>${isFa ? 'قیمت هر کیلووات‌ساعت (ریال)' : 'Price per kWh (Rial)'}</label><input type="number" id="elPrice" class="form-control" placeholder="5000" min="0"></div>
                <button class="action-btn" onclick="ToolLogic.electric()">${isFa ? 'محاسبه هزینه' : 'Calculate Cost'}</button>
                <div id="resBox" class="result-card"><div id="electricContent"></div></div>
                ${Utils.clearButton(() => { ['elPower','elHours','elDays','elPrice'].forEach(i => { const e = document.getElementById(i); if (e) e.value = ''; }); Utils.hideResult('resBox'); })}
            `;

            /* ============ ماشین‌حساب مهندسی ============ */
            case 'calc': return `
                <div class="calc-display" id="calcDisplay" aria-live="polite">0</div>
                <div class="calc-bar"><button class="calc-modebtn" id="calcMode" onclick="ToolLogic.calcToggleAngle()" title="${isFa ? 'تغییر درجه / رادیان' : 'Toggle DEG / RAD'}">DEG</button><span id="calcSub" class="calc-sub"></span></div>
                <div class="calc-grid sci">
                    <button class="calc-btn fn" onclick="ToolLogic.calcClear()" aria-label="Clear">C</button><button class="calc-btn fn" onclick="ToolLogic.calcBack()" aria-label="Backspace">⌫</button><button class="calc-btn op" onclick="ToolLogic.calcOpen('(')">(</button><button class="calc-btn op" onclick="ToolLogic.calcOpen(')')">)</button><button class="calc-btn op" onclick="ToolLogic.calcOp('/')">÷</button>
                    <button class="calc-btn fn sm" onclick="ToolLogic.calcFn('sin(')">sin</button><button class="calc-btn fn sm" onclick="ToolLogic.calcFn('cos(')">cos</button><button class="calc-btn fn sm" onclick="ToolLogic.calcFn('tan(')">tan</button><button class="calc-btn fn sm" onclick="ToolLogic.calcFn('ln(')">ln</button><button class="calc-btn fn sm" onclick="ToolLogic.calcFn('log(')">log</button>
                    <button class="calc-btn op sm" onclick="ToolLogic.calcOp('^')" title="${isFa ? 'توان' : 'Power'}">xʸ</button><button class="calc-btn op sm" onclick="ToolLogic.calcSq()" title="${isFa ? 'مجذور' : 'Square'}">x²</button><button class="calc-btn op sm" onclick="ToolLogic.calcFn('sqrt(')" title="${isFa ? 'جذر' : 'Square root'}">√</button><button class="calc-btn op sm" onclick="ToolLogic.calcConst('pi')" title="π">π</button><button class="calc-btn op sm" onclick="ToolLogic.calcConst('e')" title="e">e</button>
                    <button class="calc-btn" onclick="ToolLogic.calcNum('7')">7</button><button class="calc-btn" onclick="ToolLogic.calcNum('8')">8</button><button class="calc-btn" onclick="ToolLogic.calcNum('9')">9</button><button class="calc-btn op sm" onclick="ToolLogic.calcOp('%')" title="${isFa ? 'درصد' : 'Percent'}">%</button><button class="calc-btn op" onclick="ToolLogic.calcOp('*')">×</button>
                    <button class="calc-btn" onclick="ToolLogic.calcNum('4')">4</button><button class="calc-btn" onclick="ToolLogic.calcNum('5')">5</button><button class="calc-btn" onclick="ToolLogic.calcNum('6')">6</button><button class="calc-btn op sm" onclick="ToolLogic.calcInv()" title="${isFa ? 'یک تقسیم بر عدد' : 'Reciprocal'}">1/x</button><button class="calc-btn op" onclick="ToolLogic.calcOp('-')">−</button>
                    <button class="calc-btn" onclick="ToolLogic.calcNum('1')">1</button><button class="calc-btn" onclick="ToolLogic.calcNum('2')">2</button><button class="calc-btn" onclick="ToolLogic.calcNum('3')">3</button><button class="calc-btn op sm" onclick="ToolLogic.calcOp('!')" title="${isFa ? 'فاکتوریل' : 'Factorial'}">n!</button><button class="calc-btn op" onclick="ToolLogic.calcOp('+')">+</button>
                    <button class="calc-btn op sm" onclick="ToolLogic.calcNeg()" title="${isFa ? 'تغییر علامت' : 'Plus / minus'}">±</button><button class="calc-btn" onclick="ToolLogic.calcNum('0')">0</button><button class="calc-btn" onclick="ToolLogic.calcNum('.')">.</button><button class="calc-btn op sm" onclick="ToolLogic.calcAns()" title="Ans">Ans</button><button class="calc-btn eq" onclick="ToolLogic.calcEquals()">=</button>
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

            /* ============ تولید QR Code (متن / وای‌فای / کارت ویزیت) ============ */
            case 'qrcode': return `
                <div class="form-group"><label>${isFa ? 'نوع QR' : 'QR type'}</label><select id="qrMode" class="custom-select" onchange="ToolLogic.qrMode()"><option value="text">${isFa ? 'متن یا لینک' : 'Text or link'}</option><option value="wifi">${isFa ? 'اتصال به وای‌فای' : 'Wi-Fi network'}</option><option value="vcard">${isFa ? 'کارت ویزیت' : 'Contact card (vCard)'}</option></select></div>
                <div id="qrFields"></div>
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
                    <div class="form-group" style="flex:1;"><label>${isFa ? 'دقیقه' : 'Minute'}</label><input type="number" id="timerMin" class="form-control" value="5" min="0" max="999" oninput="ToolLogic.timerUpdateDisplay()"></div>
                    <div class="form-group" style="flex:1;"><label>${isFa ? 'ثانیه' : 'Second'}</label><input type="number" id="timerSec" class="form-control" value="0" min="0" max="59" oninput="ToolLogic.timerUpdateDisplay()"></div>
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
            Utils.showResult('resBox', `<div class="result-value">${Utils.fmt(monthly)} ${isFa ? 'ریال' : 'Rial'}</div><div class="result-sub">${isFa ? 'قسط ماهانه' : 'Monthly Payment'}</div><div class="result-row"><span class="result-label">${isFa ? 'مبلغ کل بازپرداخت' : 'Total Payment'}</span><strong>${Utils.fmt(total)} ${isFa ? 'ریال' : 'Rial'}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'سود کل' : 'Total Interest'}</span><strong>${Utils.fmt(total - amount)} ${isFa ? 'ریال' : 'Rial'}</strong></div><button class="copy-btn" onclick="Utils.copyFrom('resBox', this)">${Utils.t().copy}</button>`);
        } catch (e) { console.error(e); }
    },
    interest() {
        try {
            const isFa = AppState.lang === 'fa';
            const amount = Utils.num('intAmount'); const rate = Utils.num('intRate'); const months = Utils.num('intMonths');
            if (!amount || amount <= 0 || isNaN(rate) || rate < 0 || !months || months <= 0) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
            const profit = amount * (rate / 100) * (months / 12);
            Utils.showResult('resBox', `<div class="result-value">${Utils.fmt(profit)} ${isFa ? 'ریال' : 'Rial'}</div><div class="result-sub">${isFa ? 'سود دریافتی' : 'Profit'}</div><div class="result-row"><span class="result-label">${isFa ? 'موجودی نهایی' : 'Final Balance'}</span><strong>${Utils.fmt(amount + profit)} ${isFa ? 'ریال' : 'Rial'}</strong></div><button class="copy-btn" onclick="Utils.copyFrom('resBox', this)">${Utils.t().copy}</button>`);
        } catch (e) { console.error(e); }
    },
    vat() {
        try {
            const isFa = AppState.lang === 'fa';
            const amount = Utils.num('vatAmount'); const rate = Utils.num('vatRate'); const mode = document.getElementById('vatMode').value;
            if (!amount || amount <= 0 || isNaN(rate) || rate < 0) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
            const diff = amount * (rate / 100); const final = mode === 'vat' ? amount + diff : amount - diff;
            Utils.showResult('resBox', `<div class="result-value">${Utils.fmt(final)} ${isFa ? 'ریال' : 'Rial'}</div><div class="result-sub">${isFa ? 'مبلغ نهایی' : 'Final Amount'}</div><div class="result-row"><span class="result-label">${mode === 'vat' ? (isFa ? 'مالیات' : 'Tax') : (isFa ? 'تخفیف' : 'Discount')}</span><strong>${Utils.fmt(diff)} ${isFa ? 'ریال' : 'Rial'}</strong></div><button class="copy-btn" onclick="Utils.copyFrom('resBox', this)">${Utils.t().copy}</button>`);
        } catch (e) { console.error(e); }
    },
    electric() {
        try {
            const isFa = AppState.lang === 'fa';
            const p = Utils.num('elPower'); const h = Utils.num('elHours'); const d = Utils.num('elDays'); const price = Utils.num('elPrice');
            if ([p, h, d, price].some(v => isNaN(v) || v < 0) || p <= 0 || h <= 0 || d <= 0) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
            const kwh = (p * h * d) / 1000; const cost = kwh * price;
            Utils.showResult('resBox', `<div class="result-value">${Utils.fmt(cost)} ${isFa ? 'ریال' : 'Rial'}</div><div class="result-sub">${isFa ? 'هزینه مصرف' : 'Total Cost'}</div><div class="result-row"><span class="result-label">${isFa ? 'مصرف (kWh)' : 'Consumption (kWh)'}</span><strong>${Utils.fmt(kwh)}</strong></div><button class="copy-btn" onclick="Utils.copyFrom('resBox', this)">${Utils.t().copy}</button>`);
        } catch (e) { console.error(e); }
    },
    calcState: { expr: '0', justEvaluated: false, lastExpr: '', lastAns: '0' },
    calcAngle: Store.get('calcAngle', 'deg') === 'rad' ? 'rad' : 'deg',
    calcLastNumber(expr) { const m = expr.match(/[\d.]+$/); return m ? m[0] : ''; },
    calcEndsValue(expr) { return /(?:\d|\))$/.test(expr) || /pi$/.test(expr) || /e$/.test(expr); },
    calcNum(n) {
        const s = ToolLogic.calcState;
        if (s.justEvaluated || s.expr === 'Error') { s.expr = '0'; s.justEvaluated = false; s.lastExpr = ''; }
        if (n === '.') {
            if (ToolLogic.calcLastNumber(s.expr).includes('.')) return;
            const last = s.expr.slice(-1);
            if (/[\d]/.test(last)) s.expr += '.';
            else if (['+', '-', '*', '/', '^', '('].includes(last)) s.expr += '0.';
            else return;
            ToolLogic.calcRender(); return;
        }
        if (s.expr === '0') s.expr = n; else s.expr += n;
        ToolLogic.calcRender();
    },
    calcOp(op) {
        const s = ToolLogic.calcState;
        if (s.expr === 'Error') s.expr = '0';
        s.justEvaluated = false;
        if (op === '%' || op === '!') {                 // درصد و فاکتوریل فقط بعد از یک مقدار
            if (!ToolLogic.calcEndsValue(s.expr)) return;
            s.expr += op; ToolLogic.calcRender(); return;
        }
        const last = s.expr.slice(-1);
        if (['+', '-', '*', '/', '^'].includes(last)) {
            if (!(last === '^' && op === '-')) s.expr = s.expr.slice(0, -1);   // جایگزینی عملگر قبلی (بعد از ^ منفی مجاز است: 2^-3)
        } else if (last === '.') s.expr = s.expr.slice(0, -1);
        else if (last === '(' && op !== '-') return;
        s.expr += op;
        ToolLogic.calcRender();
    },
    calcOpen(p) {
        const s = ToolLogic.calcState;
        if (s.expr === 'Error') s.expr = '0';
        if (p === '(') {
            if (s.justEvaluated || s.expr === '0') { s.expr = '('; s.justEvaluated = false; s.lastExpr = ''; }
            else s.expr += '(';
        } else {
            const o = (s.expr.match(/\(/g) || []).length, c = (s.expr.match(/\)/g) || []).length;
            if (o > c && ToolLogic.calcEndsValue(s.expr)) s.expr += ')';
        }
        ToolLogic.calcRender();
    },
    calcFn(name) {                                      // sin( cos( tan( ln( log( sqrt(
        const s = ToolLogic.calcState;
        if (s.expr === 'Error') s.expr = '0';
        if (s.justEvaluated) { s.expr = name + s.lastAns + ')'; s.justEvaluated = false; s.lastExpr = ''; }
        else if (s.expr === '0') s.expr = name;
        else s.expr += name;
        ToolLogic.calcRender();
    },
    calcConst(c) {
        const s = ToolLogic.calcState;
        if (s.expr === 'Error') s.expr = '0';
        if (s.justEvaluated || s.expr === '0') { s.expr = c; s.justEvaluated = false; s.lastExpr = ''; }
        else s.expr += c;
        ToolLogic.calcRender();
    },
    calcAns() {
        const s = ToolLogic.calcState; if (s.expr === 'Error') s.expr = '0';
        if (s.justEvaluated || s.expr === '0') { s.expr = s.lastAns; s.justEvaluated = false; s.lastExpr = ''; }
        else s.expr += s.lastAns;
        ToolLogic.calcRender();
    },
    calcSq() { const s = ToolLogic.calcState; if (ToolLogic.calcEndsValue(s.expr)) { s.justEvaluated = false; s.expr += '^2'; ToolLogic.calcRender(); } },
    calcInv() { const s = ToolLogic.calcState; if (ToolLogic.calcEndsValue(s.expr)) { s.justEvaluated = false; s.expr += '^-1'; ToolLogic.calcRender(); } },
    calcNeg() {
        const s = ToolLogic.calcState;
        if (s.expr === 'Error' || s.expr === '0') return;
        let m;
        if ((m = s.expr.match(/\(-(\d+\.?\d*)\)$/))) s.expr = s.expr.slice(0, m.index) + m[1];
        else if ((m = s.expr.match(/(\d+\.?\d*)$/))) s.expr = s.expr.slice(0, m.index) + '(-' + m[1] + ')';
        else return;
        s.justEvaluated = false; ToolLogic.calcRender();
    },
    calcToggleAngle() { ToolLogic.calcAngle = ToolLogic.calcAngle === 'rad' ? 'deg' : 'rad'; Store.set('calcAngle', ToolLogic.calcAngle); ToolLogic.calcRender(); },
    calcClear() { const s = ToolLogic.calcState; s.expr = '0'; s.justEvaluated = false; s.lastExpr = ''; ToolLogic.calcRender(); },
    calcBack() {
        const s = ToolLogic.calcState;
        if (s.justEvaluated || s.expr === 'Error') { s.expr = '0'; s.justEvaluated = false; }
        else {
            const m = s.expr.match(/(asin|acos|atan|sin|cos|tan|ln|log|sqrt|abs|cbrt|exp)\($/);
            if (m) s.expr = s.expr.slice(0, -m[0].length);
            else s.expr = s.expr.length > 1 ? s.expr.slice(0, -1) : '0';
            if (!s.expr) s.expr = '0';
        }
        ToolLogic.calcRender();
    },
    // ارزیابی امن عبارت مهندسی (بدون eval / Function):
    // عملگرها + - * / ^ ! % ، پرانتز، توابع sin cos tan asin acos atan ln log sqrt cbrt abs exp ، ثابت‌های pi و e
    // درصد هوشمند: 200+10% = 220 ، 50*10% = 5 ، 50% = 0.5
    calcEval(src) {
        const s = String(src).replace(/\s+/g, '');
        const tokens = s.match(/\d+\.?\d*|\.\d+|[a-z]+|[+\-*/^%!(),]/g) || [];
        if (tokens.join('') !== s) throw new Error('bad');
        const rad = ToolLogic.calcAngle === 'rad', D2R = Math.PI / 180, R2D = 180 / Math.PI;
        const FN = {
            sin: x => Math.sin(rad ? x : x * D2R), cos: x => Math.cos(rad ? x : x * D2R), tan: x => Math.tan(rad ? x : x * D2R),
            asin: x => rad ? Math.asin(x) : Math.asin(x) * R2D, acos: x => rad ? Math.acos(x) : Math.acos(x) * R2D, atan: x => rad ? Math.atan(x) : Math.atan(x) * R2D,
            ln: Math.log, log: Math.log10, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, exp: Math.exp
        };
        const CONST = { pi: Math.PI, e: Math.E };
        let pos = 0;
        const peek = () => tokens[pos], next = () => tokens[pos++];
        const startsAtom = t => t !== undefined && (/^[\d.]/.test(t) || /^[a-z]+$/.test(t) || t === '(');
        const fact = n => { if (!Number.isInteger(n) || n < 0 || n > 170) throw new Error('fact'); let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
        const atom = () => {
            const t = next();
            if (t === undefined) throw new Error('bad');
            if (/^[\d.]/.test(t)) { const v = parseFloat(t); if (isNaN(v)) throw new Error('bad'); return { v, pct: false }; }
            if (t === '(') { const r = expr(); if (next() !== ')') throw new Error('bad'); return { v: r.v, pct: false }; }
            if (/^[a-z]+$/.test(t)) {
                if (t in CONST) return { v: CONST[t], pct: false };
                if (typeof FN[t] === 'function' && peek() === '(') { next(); const r = expr(); if (next() !== ')') throw new Error('bad'); const v = FN[t](r.v); if (isNaN(v)) throw new Error('nan'); return { v, pct: false }; }
            }
            throw new Error('bad');
        };
        const postfix = () => {
            const a = atom(); let v = a.v, pct = a.pct;
            for (;;) {
                const t = peek();
                if (t === '!') { next(); v = fact(v); pct = false; }
                else if (t === '%') { next(); v /= 100; pct = true; }
                else break;
            }
            return { v, pct };
        };
        const power = () => {
            const b = postfix();
            if (peek() === '^') { next(); const e = factor(); return { v: Math.pow(b.v, e.v), pct: false }; }
            return b;
        };
        const factor = () => {
            if (peek() === '-') { next(); const r = factor(); return { v: -r.v, pct: r.pct }; }
            if (peek() === '+') { next(); return factor(); }
            return power();
        };
        const term = () => {
            const f = factor(); let v = f.v, pct = f.pct;
            for (;;) {
                const t = peek();
                if (t === '*' || t === '/') { next(); const r = factor(); v = t === '*' ? v * r.v : v / r.v; pct = false; }
                else if (startsAtom(t)) { const r = power(); v = v * r.v; pct = false; }   // ضرب ضمنی: 2π ، 3(4+1) ، 2sin(30)
                else break;
            }
            return { v, pct };
        };
        const expr = () => {
            let acc = term().v;
            while (peek() === '+' || peek() === '-') {
                const op = next(), r = term();
                const amt = r.pct ? acc * r.v : r.v;
                acc = op === '+' ? acc + amt : acc - amt;
            }
            return { v: acc, pct: false };
        };
        const res = expr().v;
        if (pos < tokens.length) throw new Error('bad');
        if (!isFinite(res)) throw new Error('inf');
        return res;
    },
    calcEquals() {
        const s = ToolLogic.calcState;
        try {
            let expr = s.expr.replace(/[+\-*/^.]+$/, '');
            const o = (expr.match(/\(/g) || []).length, c = (expr.match(/\)/g) || []).length;
            for (let i = c; i < o; i++) expr += ')';      // بستن خودکار پرانتزهای باز
            if (!expr) expr = '0';
            const result = ToolLogic.calcEval(expr);
            s.lastExpr = ToolLogic.calcDisp(expr) + ' =';
            s.expr = String(Math.round(result * 1e10) / 1e10);
            s.lastAns = s.expr;
            s.justEvaluated = true;
        } catch (e) { s.expr = 'Error'; s.lastExpr = ''; s.justEvaluated = true; }
        ToolLogic.calcRender();
    },
    calcDisp(expr) { return String(expr).replace(/pi/g, 'π').replace(/sqrt\(/g, '√(').replace(/\*/g, '×').replace(/\//g, '÷'); },
    calcRender() {
        const s = ToolLogic.calcState;
        const el = document.getElementById('calcDisplay'); if (el) el.textContent = s.expr === 'Error' ? 'Error' : ToolLogic.calcDisp(s.expr);
        const sub = document.getElementById('calcSub'); if (sub) sub.textContent = s.lastExpr || '';
        const md = document.getElementById('calcMode'); if (md) md.textContent = ToolLogic.calcAngle === 'rad' ? 'RAD' : 'DEG';
    },
    calcKeyHandler(e) {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (AppState.currentToolId !== 'calc') return;
        const k = e.key;
        if (/^[0-9.]$/.test(k)) ToolLogic.calcNum(k);
        else if (['+', '-', '*', '/', '^', '%'].includes(k)) ToolLogic.calcOp(k);
        else if (k === '(' || k === ')') ToolLogic.calcOpen(k);
        else if (k === '!') ToolLogic.calcOp('!');
        else if (k === 'Enter' || k === '=') { e.preventDefault(); ToolLogic.calcEquals(); }
        else if (k === 'Backspace') ToolLogic.calcBack();
        else if (k === 'Escape' || k === 'Delete') ToolLogic.calcClear();
        else return;
    },
    calcKeyOn() { document.removeEventListener('keydown', ToolLogic.calcKeyHandler); document.addEventListener('keydown', ToolLogic.calcKeyHandler); },
    calcKeyOff() { document.removeEventListener('keydown', ToolLogic.calcKeyHandler); },

    tdee() {
        try {
            const isFa = AppState.lang === 'fa';
            const w = Utils.num('tdWeight'); const h = Utils.num('tdHeight'); const a = Utils.num('tdAge'); const g = document.getElementById('tdGender').value; const act = parseFloat(document.getElementById('tdActivity').value);
            if ([w, h, a].some(v => isNaN(v) || v <= 0)) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().emptyResult}</div>`);
            const bmr = 10 * w + 6.25 * h - 5 * a + (g === 'male' ? 5 : -161);
            const tdee = bmr * act;
            Utils.showResult('resBox', `<div class="result-value">${Utils.fmt(tdee)} kcal</div><div class="result-sub">${isFa ? 'کالری نگهداری وزن' : 'Maintenance Calories'}</div><div class="result-row"><span class="result-label">${isFa ? 'کاهش وزن' : 'Weight Loss'}</span><strong>${Utils.fmt(tdee - 500)}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'افزایش وزن' : 'Weight Gain'}</span><strong>${Utils.fmt(tdee + 500)}</strong></div><button class="copy-btn" onclick="Utils.copyFrom('resBox', this)">${Utils.t().copy}</button>`);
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
        Utils.showResult('resBox', `<div class="result-value" style="color:${color}">${bmi.toFixed(1)}</div><div class="result-sub" style="color:${color}">${status}</div><div class="result-row"><span class="result-label">${isFa ? 'وزن' : 'Weight'}</span><strong>${w} kg</strong></div><div class="result-row"><span class="result-label">${isFa ? 'قد' : 'Height'}</span><strong>${h} cm</strong></div><button class="copy-btn" onclick="Utils.copyFrom('resBox', this)">${Utils.t().copy}</button>`);
    },

    breathState: { step: 0, countdown: 4, cycleTO: null, cdInterval: null, running: false },
    breathStart() { if (ToolLogic.breathState.running) return; ToolLogic.breathState.running = true; ToolLogic.breathCycle(); },
    breathStop() { ToolLogic.breathState.running = false; clearTimeout(ToolLogic.breathState.cycleTO); clearInterval(ToolLogic.breathState.cdInterval); const c = document.getElementById('breathCircle'); const tm = document.getElementById('breathTimer'); if (c) { c.style.transform = 'scale(1)'; c.style.background = 'var(--accent-glow)'; c.textContent = AppState.lang === 'fa' ? 'آماده' : 'Ready'; c.style.color = ''; } if (tm) tm.textContent = '4s'; ToolLogic.breathState.step = 0; },
    breathCycle() { const st = ToolLogic.breathState; if (!st.running) return; const circle = document.getElementById('breathCircle'); const timerText = document.getElementById('breathTimer'); if (!circle || !timerText) { ToolLogic.breathStop(); return; } const isFa = AppState.lang === 'fa'; const texts = isFa ? ['دم', 'نگه‌داشتن', 'بازدم', 'نگه‌داشتن'] : ['Inhale', 'Hold', 'Exhale', 'Hold']; st.countdown = 4; timerText.textContent = st.countdown + 's'; clearInterval(st.cdInterval); st.cdInterval = setInterval(() => { st.countdown--; if (st.countdown >= 0) timerText.textContent = st.countdown + 's'; }, 1000); if (st.step === 0) { circle.style.transform = 'scale(1.2)'; circle.style.background = 'var(--accent)'; circle.style.color = '#fff'; circle.textContent = texts[0]; } else if (st.step === 1) { circle.textContent = texts[1]; } else if (st.step === 2) { circle.style.transform = 'scale(1)'; circle.style.background = 'var(--accent-glow)'; circle.style.color = 'var(--text-color)'; circle.textContent = texts[2]; } else { circle.textContent = texts[3]; } st.step = (st.step + 1) % 4; st.cycleTO = setTimeout(ToolLogic.breathCycle, 4000); },

    datediffInit() { try { Calendar.populate('start', () => ToolLogic.datediff()); Calendar.populate('end', () => ToolLogic.datediff()); ToolLogic.datediff(); } catch (e) { console.error(e); } },
    datediff() { const isFa = AppState.lang === 'fa'; try { const content = document.getElementById('datediffContent'); if (!content) return; const s = Calendar.read('start'); const e = Calendar.read('end'); if (!s || !e) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ را انتخاب کنید' : 'Select a date'}</div>`; const r = Calendar.diff(s, e); if (!r) return content.innerHTML = `<div class="result-value">${isFa ? 'تقویم در دسترس نیست' : 'Calendar unavailable'}</div>`; content.innerHTML = `<div class="result-value" style="font-size:2rem;">${r.years} ${isFa ? 'سال و' : 'y'} ${r.months} ${isFa ? 'ماه و' : 'm'} ${r.days} ${isFa ? 'روز' : 'd'}</div><div style="font-size:1rem; color:#aaa; margin:10px 0;">${Utils.fmt(r.totalDays)} ${isFa ? 'روز' : 'days'}</div><button class="copy-btn" onclick="Utils.copyFrom('datediffContent', this)">${Utils.t().copy}</button>`; } catch (err) { console.error(err); } },

    workdaysInit() { try { Calendar.populate('start', () => ToolLogic.workdays()); Calendar.populate('end', () => ToolLogic.workdays()); ToolLogic.workdays(); } catch (e) { console.error(e); } },
    workdays() { const isFa = AppState.lang === 'fa'; try { const content = document.getElementById('workdaysContent'); if (!content) return; const s = Calendar.read('start'); const e = Calendar.read('end'); if (!s || !e) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ را انتخاب کنید' : 'Select a date'}</div>`; let cur = Calendar.toDate(s); const end = Calendar.toDate(e); if (!cur || !end) return content.innerHTML = `<div class="result-value">${isFa ? 'تقویم در دسترس نیست' : 'Calendar unavailable'}</div>`; if (end < cur) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ پایان باید بعد از شروع باشد' : 'End date must be after start'}</div>`; let business = 0, holidays = 0, total = 0; while (cur <= end) { const day = cur.getDay(); total++; if (day === 5) holidays++; else business++; cur = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + 1); } content.innerHTML = `<div class="result-value">${business} ${isFa ? 'روز کاری' : 'business days'}</div><div class="result-row"><span class="result-label">${isFa ? 'کل روزها' : 'Total days'}</span><strong>${total}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'جمعه‌ها' : 'Fridays'}</span><strong>${holidays}</strong></div><button class="copy-btn" onclick="Utils.copyFrom('workdaysContent', this)">${Utils.t().copy}</button>`; } catch (err) { console.error(err); } },

    ageInit() { try { Calendar.populate('start', () => ToolLogic.age()); const y = document.getElementById('startYear'); if (y) { y.value = Calendar.todayJalali().jy - 25; Calendar.updateDays('start'); } ToolLogic.age(); } catch (e) { console.error(e); } },
    age() { const isFa = AppState.lang === 'fa'; try { const content = document.getElementById('ageContent'); if (!content) return; const b = Calendar.read('start'); if (!b) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ تولد را انتخاب کنید' : 'Select birth date'}</div>`; const todayJ = Calendar.todayJalali(); if (b.jy > todayJ.jy || (b.jy === todayJ.jy && (b.jm > todayJ.jm || (b.jm === todayJ.jm && b.jd > todayJ.jd)))) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ تولد در آینده است' : 'Birth date is in the future'}</div>`; const r = Calendar.diff(b, todayJ); if (!r) return content.innerHTML = `<div class="result-value">${isFa ? 'تقویم در دسترس نیست' : 'Calendar unavailable'}</div>`; content.innerHTML = `<div class="result-value">${r.years} ${isFa ? 'سال' : 'years'}</div><div class="result-row"><span class="result-label">${isFa ? 'به ماه' : 'In months'}</span><strong>${r.years * 12 + r.months}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'به روز' : 'In days'}</span><strong>${Utils.fmt(r.totalDays)}</strong></div><button class="copy-btn" onclick="Utils.copyFrom('ageContent', this)">${Utils.t().copy}</button>`; } catch (err) { console.error(err); } },

    worldClockInterval: null,
    worldClockStart() {
        const cities = [{ name: 'تهران', en: 'Tehran', tz: 'Asia/Tehran', code: 'IR' },{ name: 'لندن', en: 'London', tz: 'Europe/London', code: 'UK' },{ name: 'نیویورک', en: 'New York', tz: 'America/New_York', code: 'US' },{ name: 'توکیو', en: 'Tokyo', tz: 'Asia/Tokyo', code: 'JP' },{ name: 'دبی', en: 'Dubai', tz: 'Asia/Dubai', code: 'AE' }];
        const isFa = AppState.lang === 'fa';
        if (ToolLogic.worldClockInterval) clearInterval(ToolLogic.worldClockInterval);
        const update = () => {
            const list = document.getElementById('worldClockList'); if (!list) { clearInterval(ToolLogic.worldClockInterval); return; }
            const now = new Date(); const tehranParts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now);
            list.innerHTML = cities.map(c => {
                const time = new Intl.DateTimeFormat('en-GB', { timeZone: c.tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now);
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
    imgResizeApply() {
        const isFa = AppState.lang === 'fa';
        const img = ToolLogic.imgResizeState.img;
        if (!img) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'ابتدا عکس را انتخاب کنید' : 'Select an image first'}</div>`);
        const w = parseInt(document.getElementById('resizeW').value), h = parseInt(document.getElementById('resizeH').value);
        if (!w || !h || w <= 0 || h <= 0) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'ابعاد معتبر وارد کنید' : 'Enter valid dimensions'}</div>`);
        if (w > 10000 || h > 10000 || w * h > 100000000) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'ابعاد بیش از حد بزرگ است' : 'Dimensions too large'}</div>`);
        const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d'); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob(blob => {
            if (!blob) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().errGeneric}</div>`);
            const url = ToolLogic.objectUrl(blob);
            Utils.showResult('resBox', `<div class="result-value">${w} × ${h} px</div><a href="${url}" download="resized-image.png" class="action-btn">${isFa ? 'دانلود عکس' : 'Download Image'}</a>`);
        }, 'image/png');
    },

    // آدرس موقت فایل (بهتر از data URL برای عکس‌های بزرگ؛ آدرس قبلی آزاد می‌شود)
    _objUrl: null,
    objectUrl(blob) {
        if (ToolLogic._objUrl) URL.revokeObjectURL(ToolLogic._objUrl);
        ToolLogic._objUrl = URL.createObjectURL(blob);
        return ToolLogic._objUrl;
    },

    imgCompressState: { img: null, originalSize: 0 },
    imgCompressLoad(input) { const file = input.files[0]; if (!file) return; ToolLogic.imgCompressState.originalSize = file.size; const reader = new FileReader(); reader.onload = (e) => { const img = new Image(); img.onload = () => { ToolLogic.imgCompressState.img = img; const preview = document.getElementById('compressPreview'); preview.src = e.target.result; preview.style.display = 'block'; }; img.src = e.target.result; }; reader.readAsDataURL(file); },
    imgCompressApply() {
        const isFa = AppState.lang === 'fa';
        const img = ToolLogic.imgCompressState.img;
        if (!img) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'ابتدا عکس را انتخاب کنید' : 'Select an image first'}</div>`);
        const quality = parseInt(document.getElementById('compressQuality').value) / 100;
        const originalSize = ToolLogic.imgCompressState.originalSize || 0;
        const canvas = document.createElement('canvas'); canvas.width = img.width; canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);   // عکس‌های شفاف (PNG) سیاه نشوند
        ctx.drawImage(img, 0, 0);
        const formatSize = (bytes) => { if (!bytes) return '0 B'; const k = 1024, sizes = ['B', 'KB', 'MB', 'GB']; const i = Math.min(sizes.length - 1, Math.floor(Math.log(bytes) / Math.log(k))); return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]; };
        canvas.toBlob(blob => {
            if (!blob) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().errGeneric}</div>`);
            const url = ToolLogic.objectUrl(blob);
            const saved = originalSize > 0 ? Math.round((1 - blob.size / originalSize) * 100) : 0;
            const head = saved > 0
                ? `${Utils.fmt(saved)}٪ ${isFa ? 'کاهش حجم' : 'smaller'}`
                : (isFa ? 'حجم کاهش نیافت؛ کیفیت را کمتر کنید' : 'No size reduction; lower the quality');
            Utils.showResult('resBox', `<div class="result-value">${head}</div><div class="result-row"><span class="result-label">${isFa ? 'حجم قبلی' : 'Original Size'}</span><strong>${formatSize(originalSize)}</strong></div><div class="result-row"><span class="result-label">${isFa ? 'حجم جدید' : 'New Size'}</span><strong>${formatSize(blob.size)}</strong></div><a href="${url}" download="compressed-image.jpg" class="action-btn">${isFa ? 'دانلود عکس' : 'Download Image'}</a>`);
        }, 'image/jpeg', quality);
    },

    imgPdfState: { images: [] },
    imgPdfLoad(input) {
        const files = Array.from(input.files).filter(f => f.type.startsWith('image/'));
        const st = ToolLogic.imgPdfState;
        const list = document.getElementById('pdfPreviewList');
        st.images = new Array(files.length).fill(null);   // ترتیب انتخاب کاربر حفظ می‌شود
        list.innerHTML = '';
        files.forEach((file, i) => {
            const url = URL.createObjectURL(file);
            const thumb = document.createElement('img');
            thumb.style.cssText = 'width:60px;height:60px;object-fit:cover;border-radius:8px;margin:2px;';
            thumb.alt = String(i + 1);
            list.appendChild(thumb);
            const img = new Image();
            img.onload = () => { st.images[i] = img; thumb.src = url; };
            img.onerror = () => { thumb.remove(); };
            img.src = url;
        });
    },
    // ساخت PDF بدون هیچ کتابخانه‌ی خارجی (هر عکس یک صفحه A4)
    imgPdfBuild(images) {
        const enc = new TextEncoder(), chunks = [], offs = [];
        let len = 0;
        const push = x => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; };
        const W = 595.28, H = 841.89, n = images.length;
        const pages = images.map(img => {
            const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
            const c = document.createElement('canvas'); c.width = w; c.height = h;
            const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0);
            const bin = atob(c.toDataURL('image/jpeg', 0.92).split(',')[1]);
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            return { bytes, w, h };
        });
        push(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a])); // %PDF-1.4 + بایت‌های باینری
        const obj = (id, body) => { offs[id] = len; push(`${id} 0 obj\n${body}\nendobj\n`); };
        obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
        obj(2, `<< /Type /Pages /Kids [${pages.map((_, i) => (3 + i * 3) + ' 0 R').join(' ')}] /Count ${n} >>`);
        pages.forEach((im, i) => {
            const pid = 3 + i * 3, cid = pid + 1, iid = pid + 2;
            const sc = Math.min(W / im.w, H / im.h), dw = im.w * sc, dh = im.h * sc, x = (W - dw) / 2, y = (H - dh) / 2;
            obj(pid, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${iid} 0 R >> >> /Contents ${cid} 0 R >>`);
            const content = `q ${dw.toFixed(2)} 0 0 ${dh.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm /Im0 Do Q`;
            obj(cid, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
            offs[iid] = len;
            push(`${iid} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`);
            push(im.bytes);
            push('\nendstream\nendobj\n');
        });
        const total = 3 + n * 3, xrefPos = len;
        let xref = `xref\n0 ${total}\n0000000000 65535 f \n`;
        for (let id = 1; id < total; id++) xref += String(offs[id]).padStart(10, '0') + ' 00000 n \n';
        push(xref + `trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);
        return new Blob(chunks, { type: 'application/pdf' });
    },
    imgPdfApply() {
        const isFa = AppState.lang === 'fa';
        const images = ToolLogic.imgPdfState.images.filter(Boolean);
        if (!images.length) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'ابتدا عکس‌ها را انتخاب کنید' : 'Select images first'}</div>`);
        try {
            const blob = ToolLogic.imgPdfBuild(images);
            const url = ToolLogic.objectUrl(blob);
            Utils.showResult('resBox', `<div class="result-value">${isFa ? 'PDF با موفقیت ساخته شد' : 'PDF created successfully'}</div><div class="result-sub">${Utils.fmt(images.length)} ${isFa ? 'صفحه' : 'page(s)'}</div><a href="${url}" download="images.pdf" class="action-btn">${isFa ? 'دانلود PDF' : 'Download PDF'}</a>`);
        } catch (e) {
            console.error(e);
            Utils.showResult('resBox', `<div class="result-value">${Utils.t().errGeneric}</div>`);
        }
    },

    // رها کردن (drag & drop) فایل روی کادر آپلود
    bindDrop() {
        const area = document.querySelector('.upload-area');
        const input = area && area.querySelector('input[type="file"]');
        if (!area || !input) return;
        ['dragenter', 'dragover'].forEach(ev => area.addEventListener(ev, e => { e.preventDefault(); area.classList.add('dragover'); }));
        ['dragleave', 'drop'].forEach(ev => area.addEventListener(ev, e => { e.preventDefault(); area.classList.remove('dragover'); }));
        area.addEventListener('drop', e => {
            const all = Array.from((e.dataTransfer && e.dataTransfer.files) || []).filter(f => f.type.startsWith('image/'));
            if (!all.length) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().errFile}</div>`);
            try {
                const dt = new DataTransfer();
                (input.multiple ? all : all.slice(0, 1)).forEach(f => dt.items.add(f));
                input.files = dt.files;
                input.dispatchEvent(new Event('change'));
            } catch (err) { console.error(err); }
        });
    },

    // پاک‌سازی وضعیت ابزارها هنگام باز شدن یک ابزار (جلوگیری از ماندن عکس/داده‌ی قبلی)
    resetState() {
        ToolLogic.imgResizeState = { img: null, ratio: 1 };
        ToolLogic.imgCompressState = { img: null, originalSize: 0 };
        ToolLogic.imgPdfState = { images: [] };
        ToolLogic.wheelSpinning = false;
        ToolLogic.lastPass = '';
    },

    unitData: {
        length: { name: 'طول', units: { 'm': 1, 'km': 1000, 'cm': 0.01, 'mm': 0.001, 'inch': 0.0254, 'ft': 0.3048, 'yd': 0.9144, 'mile': 1609.344 } },
        mass: { name: 'جرم', units: { 'kg': 1, 'g': 0.001, 'mg': 0.000001, 'ton': 1000, 'lb': 0.45359237, 'oz': 0.028349523125 } },
        temp: { name: 'دما', units: { 'C': 1, 'F': 1, 'K': 1 } },
        area: { name: 'مساحت', units: { 'm2': 1, 'km2': 1000000, 'cm2': 0.0001, 'ha': 10000, 'acre': 4046.8564224, 'ft2': 0.09290304 } },
        volume: { name: 'حجم', units: { 'L': 1, 'mL': 0.001, 'm3': 1000, 'gal': 3.785411784, 'cup': 0.2365882365 } },
        time: { name: 'زمان', units: { 's': 1, 'min': 60, 'h': 3600, 'day': 86400, 'week': 604800 } }
    },
    unitBuild() { const cat = document.getElementById('unitCat').value; const data = ToolLogic.unitData[cat]; const fromSel = document.getElementById('unitFromSel'); const toSel = document.getElementById('unitToSel'); const options = Object.keys(data.units).map(u => `<option value="${u}">${u}</option>`).join(''); fromSel.innerHTML = options; toSel.innerHTML = options; if (Object.keys(data.units).length > 1) { toSel.selectedIndex = 1; } ToolLogic.unitConvert(); },
    unitConvert() { const cat = document.getElementById('unitCat').value; const data = ToolLogic.unitData[cat]; const val = parseFloat(document.getElementById('unitFrom').value); const from = document.getElementById('unitFromSel').value; const to = document.getElementById('unitToSel').value; const out = document.getElementById('unitTo'); const note = document.getElementById('unitNote'); if (isNaN(val)) { out.value = ''; return; } let result; if (cat === 'temp') { let c; if (from === 'C') c = val; else if (from === 'F') c = (val - 32) * 5/9; else c = val - 273.15; if (to === 'C') result = c; else if (to === 'F') result = c * 9/5 + 32; else result = c + 273.15; } else { const base = val * data.units[from]; result = base / data.units[to]; } out.value = Number(result.toPrecision(10)); if (note) note.textContent = `${val} ${from} = ${out.value} ${to}`; },

    // عدد تصادفی امن (crypto) بدون سوگیری
    randInt(n) {
        if (window.crypto && crypto.getRandomValues) {
            const max = Math.floor(0x100000000 / n) * n, a = new Uint32Array(1);
            do { crypto.getRandomValues(a); } while (a[0] >= max);
            return a[0] % n;
        }
        return Math.floor(Math.random() * n);
    },
    lastPass: '',
    password() {
        const isFa = AppState.lang === 'fa';
        const len = parseInt(document.getElementById('passLength').value);
        const sets = [];
        if (document.getElementById('passUpper').checked) sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
        if (document.getElementById('passLower').checked) sets.push('abcdefghijklmnopqrstuvwxyz');
        if (document.getElementById('passNum').checked) sets.push('0123456789');
        if (document.getElementById('passSym').checked) sets.push('!@#$%^&*()_+-=[]{}|;:,.<>?');
        if (!sets.length) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'حداقل یک گزینه را انتخاب کنید' : 'Select at least one option'}</div>`);
        const all = sets.join('');
        const chars = Array.from({ length: len }, () => all[ToolLogic.randInt(all.length)]);
        // از هر دسته‌ی انتخاب‌شده حداقل یک کاراکتر در رمز باشد
        const positions = chars.map((_, i) => i);
        for (let i = positions.length - 1; i > 0; i--) { const j = ToolLogic.randInt(i + 1); [positions[i], positions[j]] = [positions[j], positions[i]]; }
        sets.forEach((set, k) => { if (k < len) chars[positions[k]] = set[ToolLogic.randInt(set.length)]; });
        const pass = chars.join('');
        ToolLogic.lastPass = pass;
        Utils.showResult('resBox', `<div class="result-value" style="word-break:break-all; font-family:monospace; direction:ltr; font-size:1.2rem;">${Utils.esc(pass)}</div><button class="copy-btn" onclick="Utils.copy(ToolLogic.lastPass, this)">${Utils.t().copy}</button>`);
    },

    /* ---------- QR: لود تنبل (فقط وقتی این ابزار باز می‌شود) + حالت‌های متن/وای‌فای/کارت ویزیت ---------- */
    qrReady: null,
    loadQR() {
        if (typeof qrcode !== 'undefined') return Promise.resolve(true);
        if (!ToolLogic.qrReady) {
            ToolLogic.qrReady = new Promise(resolve => {
                const s = document.createElement('script');
                s.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js';
                s.async = true;
                s.onload = () => resolve(typeof qrcode !== 'undefined');
                s.onerror = () => { ToolLogic.qrReady = null; resolve(false); };
                document.head.appendChild(s);
            });
        }
        return ToolLogic.qrReady;
    },
    qrEsc(s) { return String(s).replace(/([\\;,:"])/g, '\\$1'); },
    qrMode() {
        const isFa = AppState.lang === 'fa';
        const box = document.getElementById('qrFields'); if (!box) return;
        const mode = (document.getElementById('qrMode') || {}).value || 'text';
        const fg = (label, html) => `<div class="form-group"><label>${label}</label>${html}</div>`;
        const inp = (id, ph, type) => `<input type="${type || 'text'}" id="${id}" class="form-control" placeholder="${ph}" autocomplete="off">`;
        if (mode === 'wifi') {
            box.innerHTML = fg(isFa ? 'نام شبکه (SSID)' : 'Network name (SSID)', inp('qrSsid', 'MyWiFi')) +
                fg(isFa ? 'رمز عبور' : 'Password', inp('qrPass', '••••••••')) +
                fg(isFa ? 'نوع امنیت' : 'Security', `<select id="qrEnc" class="custom-select"><option value="WPA">WPA/WPA2/WPA3</option><option value="WEP">WEP</option><option value="nopass">${isFa ? 'بدون رمز' : 'None (open)'}</option></select>`) +
                `<label style="display:flex;align-items:center;gap:8px;font-size:.85rem;margin-bottom:16px;opacity:.85"><input type="checkbox" id="qrHidden" style="width:18px;height:18px;accent-color:var(--accent)"> ${isFa ? 'شبکه مخفی است' : 'Hidden network'}</label>`;
        } else if (mode === 'vcard') {
            box.innerHTML = fg(isFa ? 'نام و نام خانوادگی *' : 'Full name *', inp('qrVName', isFa ? 'علی رضایی' : 'Ali Rezaei')) +
                `<div class="grid-2">${fg(isFa ? 'موبایل' : 'Phone', inp('qrVPhone', '09120000000', 'tel'))}${fg(isFa ? 'ایمیل' : 'Email', inp('qrVEmail', 'name@example.com', 'email'))}</div>` +
                `<div class="grid-2">${fg(isFa ? 'شرکت / سازمان' : 'Company', inp('qrVOrg', ''))}${fg(isFa ? 'سمت' : 'Job title', inp('qrVTitle', ''))}</div>` +
                fg(isFa ? 'وب‌سایت' : 'Website', inp('qrVUrl', 'https://example.com', 'url'));
        } else {
            box.innerHTML = fg(isFa ? 'متن یا لینک خود را وارد کنید' : 'Enter text or link', `<textarea id="qrText" class="form-control" rows="3" placeholder="https://example.com"></textarea>`);
        }
    },
    qrPayload() {
        const v = id => ((document.getElementById(id) || {}).value || '').trim();
        const mode = (document.getElementById('qrMode') || {}).value || 'text';
        if (mode === 'wifi') {
            const ssid = v('qrSsid'); if (!ssid) return '';
            const enc = (document.getElementById('qrEnc') || {}).value || 'WPA';
            const hidden = (document.getElementById('qrHidden') || {}).checked ? 'H:true;' : '';
            return `WIFI:T:${enc};S:${ToolLogic.qrEsc(ssid)};${enc === 'nopass' ? '' : `P:${ToolLogic.qrEsc(v('qrPass'))};`}${hidden};`;
        }
        if (mode === 'vcard') {
            const name = v('qrVName'); if (!name) return '';
            const parts = name.split(/\s+/), last = parts.length > 1 ? parts.pop() : '', first = parts.join(' ');
            const L = ['BEGIN:VCARD', 'VERSION:3.0', `N:${last};${first};;;`, `FN:${name}`];
            if (v('qrVOrg')) L.push('ORG:' + v('qrVOrg'));
            if (v('qrVTitle')) L.push('TITLE:' + v('qrVTitle'));
            if (v('qrVPhone')) L.push('TEL;TYPE=CELL:' + v('qrVPhone'));
            if (v('qrVEmail')) L.push('EMAIL:' + v('qrVEmail'));
            if (v('qrVUrl')) L.push('URL:' + v('qrVUrl'));
            L.push('END:VCARD');
            return L.join('\n');
        }
        return v('qrText');
    },
    async qrcode() {
        const isFa = AppState.lang === 'fa';
        const text = ToolLogic.qrPayload();
        if (!text) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'اطلاعات لازم را وارد کنید' : 'Please fill the required fields'}</div>`);
        if (typeof qrcode === 'undefined') {
            Utils.showResult('resBox', `<div class="result-sub">${isFa ? 'در حال آماده‌سازی کتابخانه QR…' : 'Loading the QR library…'}</div>`);
            const ok = await ToolLogic.loadQR();
            if (AppState.currentToolId !== 'qrcode') return;
            if (!ok) return Utils.showResult('resBox', `<div class="result-value">${isFa ? 'کتابخانه QR لود نشد (اینترنت را بررسی کنید)' : 'QR library not loaded (check your connection)'}</div>`);
        }
        try {
            const qr = qrcode(0, 'M');
            // تبدیل به بایت‌های UTF-8 تا متن فارسی درست اسکن شود
            const utf8 = Array.from(new TextEncoder().encode(text), b => String.fromCharCode(b)).join('');
            qr.addData(utf8, 'Byte');
            qr.make();
            const imgTag = qr.createImgTag(6, 8);
            Utils.showResult('resBox', `<div id="qrImageContainer" style="background:#fff; padding:10px; border-radius:10px; display:inline-block;">${imgTag}</div><br><button class="copy-btn" onclick="ToolLogic.qrcodeDownload()" style="margin-top:15px;">${isFa ? 'دانلود QR' : 'Download QR'}</button>`);
        } catch (e) {
            console.error(e);
            Utils.showResult('resBox', `<div class="result-value">${isFa ? 'متن برای QR بیش از حد طولانی است' : 'Text is too long for a QR code'}</div>`);
        }
    },
    qrcodeDownload() {
        const img = document.querySelector('#qrImageContainer img');
        if (!img) return;
        const c = document.createElement('canvas');
        c.width = img.naturalWidth || img.width; c.height = img.naturalHeight || img.height;
        const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = false; ctx.drawImage(img, 0, 0);
        c.toBlob(blob => {
            if (!blob) return;
            const a = document.createElement('a');
            a.download = 'qrcode.png'; a.href = ToolLogic.objectUrl(blob);
            document.body.appendChild(a); a.click(); a.remove();
        }, 'image/png');
    },

    dateconvertInit() { const isFa = AppState.lang === 'fa'; const mode = document.getElementById('convertMode').value; const container = document.getElementById('convertInputs'); const content = document.getElementById('convertContent'); if (mode === 'j2g') { container.innerHTML = `<div class="date-selectors" style="margin-bottom:15px;"><select id="jcDay" class="custom-select"></select><select id="jcMonth" class="custom-select"></select><select id="jcYear" class="custom-select"></select></div><button class="action-btn" onclick="ToolLogic.dateconvertJ2G()">${isFa ? 'تبدیل به میلادی' : 'Convert'}</button>`; Calendar.populate('jc', () => ToolLogic.dateconvertJ2G()); ToolLogic.dateconvertJ2G(); } else { container.innerHTML = `<div class="grid-2" style="margin-bottom:15px;"><div class="form-group"><label>${isFa ? 'روز' : 'Day'}</label><input type="number" id="gcDay" class="form-control" min="1" max="31"></div><div class="form-group"><label>${isFa ? 'ماه' : 'Month'}</label><input type="number" id="gcMonth" class="form-control" min="1" max="12"></div><div class="form-group"><label>${isFa ? 'سال' : 'Year'}</label><input type="number" id="gcYear" class="form-control" min="1900" max="2100"></div></div><button class="action-btn" onclick="ToolLogic.dateconvertG2J()">${isFa ? 'تبدیل به شمسی' : 'Convert'}</button>`; content.innerHTML = ''; } },
    dateconvertJ2G() { const isFa = AppState.lang === 'fa'; const content = document.getElementById('convertContent'); if (!content) return; const j = Calendar.read('jc'); if (!j) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ را انتخاب کنید' : 'Select a date'}</div>`; const g = Calendar.toGregorian(j.jy, j.jm, j.jd); if (!g) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ معتبر نیست' : 'Invalid date'}</div>`; content.innerHTML = `<div class="result-value" style="direction:ltr;">${g.gy}-${String(g.gm).padStart(2,'0')}-${String(g.gd).padStart(2,'0')}</div><div class="result-sub">${isFa ? 'تاریخ میلادی' : 'Gregorian Date'}</div><button class="copy-btn" onclick="Utils.copyFrom('convertContent', this)">${Utils.t().copy}</button>`; },
    dateconvertG2J() { const isFa = AppState.lang === 'fa'; const content = document.getElementById('convertContent'); if (!content) return; const d = parseInt(document.getElementById('gcDay').value); const m = parseInt(document.getElementById('gcMonth').value); const y = parseInt(document.getElementById('gcYear').value); if (!d || !m || !y || d > 31 || m > 12) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ معتبر وارد کنید' : 'Enter a valid date'}</div>`; const j = Calendar.toJalaali(y, m, d); if (!j) return content.innerHTML = `<div class="result-value">${isFa ? 'تاریخ معتبر نیست' : 'Invalid date'}</div>`; content.innerHTML = `<div class="result-value">${j.jd} ${Calendar.monthNames()[j.jm - 1]} ${j.jy}</div><div class="result-sub">${isFa ? 'تاریخ شمسی' : 'Jalali Date'}</div><button class="copy-btn" onclick="Utils.copyFrom('convertContent', this)">${Utils.t().copy}</button>`; },

    timerState: { interval: null, remaining: 0, running: false, paused: false, done: false, endAt: 0, ctx: null },
    timerStart() {
        const st = ToolLogic.timerState;
        if (st.running) return;
        if (!st.paused || st.remaining <= 0) {          // شروع تازه؛ در غیر این صورت ادامه‌ی تایمر متوقف‌شده
            const min = Math.max(0, parseInt(document.getElementById('timerMin').value) || 0);
            const sec = Math.max(0, parseInt(document.getElementById('timerSec').value) || 0);
            st.remaining = min * 60 + sec;
            if (st.remaining <= 0) return;
        }
        try {   // صدا باید داخل کلیک کاربر آماده شود تا در موبایل پخش شود
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC && !st.ctx) st.ctx = new AC();
            if (st.ctx && st.ctx.resume) st.ctx.resume();
        } catch (e) {}
        st.paused = false; st.done = false; st.running = true;
        st.endAt = Date.now() + st.remaining * 1000;
        clearInterval(st.interval);
        st.interval = setInterval(() => {
            st.remaining = Math.max(0, Math.ceil((st.endAt - Date.now()) / 1000));
            ToolLogic.timerUpdateDisplay();
            if (st.remaining <= 0) { clearInterval(st.interval); st.running = false; st.paused = false; st.done = true; ToolLogic.timerDone(); }
        }, 250);
        ToolLogic.timerUpdateDisplay();
    },
    timerPause() {
        const st = ToolLogic.timerState;
        if (!st.running) return;
        st.running = false; st.paused = true; clearInterval(st.interval);
        ToolLogic.timerUpdateDisplay();
    },
    timerReset() {
        const st = ToolLogic.timerState;
        clearInterval(st.interval);
        st.running = false; st.paused = false; st.done = false; st.remaining = 0;
        document.getElementById('timerMin').value = 5; document.getElementById('timerSec').value = 0;
        ToolLogic.timerUpdateDisplay();
    },
    timerDone() {
        ToolLogic.timerUpdateDisplay();
        const st = ToolLogic.timerState;
        try { if (navigator.vibrate) navigator.vibrate([300, 150, 300]); } catch (e) {}
        try {
            if (st.ctx) [0, 0.3, 0.6].forEach(t => {
                const o = st.ctx.createOscillator(), g = st.ctx.createGain();
                o.frequency.value = 880; o.connect(g); g.connect(st.ctx.destination);
                g.gain.setValueAtTime(0.2, st.ctx.currentTime + t);
                g.gain.exponentialRampToValueAtTime(0.001, st.ctx.currentTime + t + 0.25);
                o.start(st.ctx.currentTime + t); o.stop(st.ctx.currentTime + t + 0.27);
            });
        } catch (e) {}
    },
    timerUpdateDisplay() {
        const display = document.getElementById('timerDisplay'); if (!display) return;
        const st = ToolLogic.timerState;
        let total;
        if (st.running || st.paused || st.done) total = st.remaining;
        else {
            const mi = document.getElementById('timerMin'), se = document.getElementById('timerSec');
            total = Math.max(0, parseInt(mi && mi.value) || 0) * 60 + Math.max(0, parseInt(se && se.value) || 0);
        }
        const m = Math.floor(total / 60), s = total % 60;
        display.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        display.classList.toggle('timer-done', !!st.done);
    },

    wheelItems: [],
    wheelSpinning: false,
    wheelRender() {
        const list = document.getElementById('wheelList'); const wheel = document.getElementById('wheelGraphic');
        if (!list || !wheel) return;
        const isFa = AppState.lang === 'fa';
        list.innerHTML = ToolLogic.wheelItems.map((item, i) => `<div class="wheel-item-row"><input type="text" value="${Utils.esc(item.name)}" onchange="ToolLogic.wheelUpdate(${i}, this.value)"><input type="color" value="${item.color}" onchange="ToolLogic.wheelColor(${i}, this.value)"><button onclick="ToolLogic.wheelRemove(${i})" aria-label="${isFa ? 'حذف' : 'Remove'}">×</button></div>`).join('');
        if (ToolLogic.wheelItems.length === 0) {
            list.innerHTML = `<div style="text-align:center; color:#888; font-size:0.8rem; padding:10px;">${Utils.t().noWinner}</div>`;
            wheel.style.background = 'rgba(255,255,255,0.05)';
            return;
        }
        const step = 100 / ToolLogic.wheelItems.length;
        wheel.style.background = `conic-gradient(${ToolLogic.wheelItems.map((item, i) => `${item.color} ${i * step}% ${(i + 1) * step}%`).join(', ')})`;
    },
    wheelAdd() {
        const nameEl = document.getElementById('newWheelName');
        const name = nameEl.value.trim(); const color = document.getElementById('newWheelColor').value;
        if (!name || ToolLogic.wheelItems.length >= 30) return;
        ToolLogic.wheelItems.push({ name, color });
        nameEl.value = '';
        ToolLogic.wheelRender();
    },
    wheelRemove(i) { ToolLogic.wheelItems.splice(i, 1); ToolLogic.wheelRender(); },
    wheelUpdate(i, val) { if (ToolLogic.wheelItems[i]) ToolLogic.wheelItems[i].name = val.trim() || ToolLogic.wheelItems[i].name; },
    wheelColor(i, val) { ToolLogic.wheelItems[i].color = val; ToolLogic.wheelRender(); },
    wheelSpin() {
        const isFa = AppState.lang === 'fa';
        if (ToolLogic.wheelSpinning) return;
        const items = ToolLogic.wheelItems;
        if (items.length < 2) return Utils.showResult('resBox', `<div class="result-value">${Utils.t().noWinner}</div>`);
        const wheel = document.getElementById('wheelGraphic');
        const n = items.length, step = 360 / n;
        const winIndex = ToolLogic.randInt(n);
        const winner = items[winIndex];
        // اشاره‌گر بالای گردونه است؛ وسط قطعه‌ی برنده را زیر آن می‌آوریم (با کمی انحراف تصادفی داخل قطعه)
        const jitter = (Math.random() - 0.5) * step * 0.7;
        const deg = 360 * 5 + 360 - ((winIndex + 0.5) * step + jitter);
        ToolLogic.wheelSpinning = true;
        Utils.hideResult('resBox');
        wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
        wheel.style.transform = `rotate(${deg}deg)`;
        setTimeout(() => {
            ToolLogic.wheelSpinning = false;
            const w = document.getElementById('wheelGraphic'); if (!w) return;
            Utils.showResult('resBox', `<div class="result-value" style="color:${winner.color}">${Utils.esc(winner.name)}</div><div class="result-sub">${isFa ? 'برنده شد!' : 'is the winner!'}</div>`);
            w.style.transition = 'none';
            w.style.transform = `rotate(${deg % 360}deg)`;
        }, 4000);
    }
};