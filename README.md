# آنی ابزار (Ani Abzar)

جعبه‌ابزار آنلاین و رایگان با ۴۲ ابزار کاربردی برای زندگی روزمره — کاملاً سمت کاربر (Client-side) و بدون نیاز به ثبت‌نام یا سرور. همه‌ی محاسبات، تبدیل‌ها و پردازش تصاویر و PDF ها داخل مرورگر شما انجام می‌شود و هیچ داده‌ای به هیچ سروری ارسال نمی‌گردد.

**سایت زنده:** https://abolfazlss55pqhh-blip.github.io/ani-abzar/

## امکانات

- **۴۲ ابزار** در ۵ دسته‌بندی: مالی، سلامت، تاریخ و زمان، متن/تصویر/PDF، سرگرمی
- **دوزبانه** فارسی و انگلیسی (راست‌چین / چپ‌چین) با دکمه‌ی تغییر زبان
- **تم روشن و تاریک**
- **PWA و آفلاین**: با Service Worker، همه‌ی دارایی‌ها و صفحات ابزارها کش می‌شوند و بدون اینترنت هم کار می‌کند
- جستجوی فارسی نرمال‌شده، محبوب‌ها، «اخیراً استفاده‌شده»، کپی و اشتراک‌گذاری نتیجه، حفظ ورودی‌ها
- صفحه‌ی توضیحات و FAQ برای هر ابزار
- سئو: صفحه‌ی فرود مجزا برای هر ابزار (`t/*.html`)، صفحه‌ی دسته‌بندی (`c/*.html`)، `sitemap.xml`، `robots.txt`، داده‌ی ساخت‌یافته (JSON-LD) و صفحه‌ی ۴۰۴

## فهرست ابزارها

### مالی (۹)
- [ماشین‌حساب مهندسی آنلاین](t/calc.html)
- [مصرف برق](t/electric.html)
- [محاسبه معدل](t/gpa.html)
- [محاسبه قسط وام مسکن](t/homeloan.html)
- [سود بانکی](t/interest.html)
- [محاسبه وام](t/loan.html)
- [ماشین‌حساب درصد](t/percent.html)
- [سود سپرده با نرخ متغیر](t/varinterest.html)
- [مالیات و تخفیف](t/vat.html)

### سلامت (۴)
- [شاخص BMI](t/bmi.html)
- [تمرین تنفس](t/breath.html)
- [کالری روزانه](t/tdee.html)
- [آب مورد نیاز](t/water.html)

### تاریخ و زمان (۸)
- [محاسبه سن](t/age.html)
- [یادآور تولد و مناسبت](t/birthday.html)
- [تقویم شمسی و مناسبت‌ها](t/calendar.html)
- [ماشین‌حساب تاریخ شمسی](t/dateadd.html)
- [مبدل تاریخ](t/dateconvert.html)
- [فاصله دو تاریخ](t/datediff.html)
- [روزهای کاری](t/workdays.html)
- [ساعت جهانی](t/worldclock.html)

### متن، تصویر و PDF (۱۷)
- [ابزار رنگ](t/color.html)
- [کدگذاری Base64 و URL](t/encode.html)
- [تولید هش (MD5 / SHA)](t/hash.html)
- [اعتبارسنج کد ملی، کارت و شبا](t/idcheck.html)
- [فشرده‌ساز عکس](t/img-compress.html)
- [عکس به PDF](t/img-pdf.html)
- [تغییر سایز عکس](t/img-resize.html)
- [فرمت‌کننده JSON](t/json.html)
- [عدد به حروف](t/numwords.html)
- [تولید رمز عبور](t/password.html)
- [ادغام و تقسیم PDF](t/pdf.html)
- [ساخت QR Code آنلاین (وای‌فای و کارت ویزیت)](t/qrcode.html)
- [مقایسه‌ی دو متن](t/textdiff.html)
- [ویرایش‌گر متن فارسی](t/textfix.html)
- [متن به گفتار](t/tts.html)
- [تبدیل واحد](t/unit.html)
- [شمارش کلمات](t/word.html)

### سرگرمی (۴)
- [تبدیل واحد آشپزی](t/cooking.html)
- [مبدل سرعت اینترنت](t/speed.html)
- [تایمر](t/timer.html)
- [قرعه‌کشی](t/wheel.html)

## ساختار پروژه

```
index.html            اپلیکیشن اصلی (تک‌صفحه‌ای: خانه، ابزار، درباره)
t/                    صفحه‌ی فرود سئو برای هر ابزار (۴۲ صفحه)
c/                    صفحه‌ی دسته‌بندی‌ها (۵ صفحه)
assets/img/           لوگو، آیکون‌ها و پرچم ایران (svg/png/webp/gif)
css/                  استایل‌های سایت (style، fx، plus، theme2، extra، flag)
js/
  core/               هسته‌ی برنامه:
    config.js           فهرست ابزارها (TOOLS) و ترجمه‌ها
    utils.js            توابع کمکی عمومی
    calendar.js         تبدیل تقویم شمسی/میلادی
    router.js           مسیریابی، رندر گرید و جستجو
    content.js          توضیحات انگلیسی و FAQ
    events-data.js      داده‌ی مناسبت‌ها و تعطیلات
    money.js            جداکننده‌ی هزارگان فیلدهای مبلغ
  tools/              منطق و رابط ابزارها:
    tools.js            ابزارهای اصلی
    tools2.js           عدد به حروف، درصد، معدل، JSON، کدگذاری، رنگ، ویرایش متن
    tools4.js           کد ملی/کارت/شبا، PDF، تقویم، متن به گفتار، درباره ما
    tools5.js           هش، مقایسه‌ی متن، سرعت اینترنت
    tools6.js           تاریخ، وام مسکن، سود متغیر، آشپزی، یادآور تولد
  ui/                 جلوه‌های ظاهری:
    fx.js, plus.js, theme2.js, flag.js
  vendor/             کتابخانه‌های محلی (pdf-lib، qrcode-generator)
sw.js                 Service Worker (کش آفلاین)
manifest.json         مانیفست PWA
sitemap.xml, robots.txt, 404.html, .nojekyll
tests/smoke.html      تست‌های دودی (ماشین‌حساب، تقویم، وام، هش، آشپزی)
```

## اجرای محلی

نیازی به build یا نصب وابستگی نیست:

```bash
python -m http.server 8000
# سپس در مرورگر: http://localhost:8000/
```

یا کافی است `index.html` را مستقیم در مرورگر باز کنید.

## تست

فایل `tests/smoke.html` را در مرورگر باز کنید (ترجیحاً از طریق سرور محلی: `http://localhost:8000/tests/smoke.html`). نتیجه‌ی هر تست به‌صورت PASS/FAIL نمایش داده می‌شود.

## استقرار

سایت به‌صورت خودکار از شاخه‌ی `main` روی GitHub Pages منتشر می‌شود. هر push روی `main` چند لحظه بعد روی آدرس سایت اعمال می‌شود. هنگام انتشار تغییرات، مقدار `CACHE_NAME` در `sw.js` را یک عدد افزایش دهید تا کاربران قبلی نسخه‌ی جدید را دریافت کنند.

## حریم خصوصی

- تمام پردازش‌ها در مرورگر کاربر انجام می‌شود؛ هیچ داده‌ای به سرور ارسال نمی‌شود.
- هیچ ابزار تحلیلی (Analytics) یا تبلیغاتی در سایت وجود ندارد.
- تنها منبع خارجی، فونت Vazirmatn از Google Fonts است که به‌صورت غیرمسدودکننده بارگذاری می‌شود.

## لایسنس

این پروژه تحت لایسنس [MIT](LICENSE) منتشر شده است.

---

## English

**Ani Abzar** is a free, client-side toolbox of 42 everyday utilities (loans, Persian date conversion, BMI, QR codes, image/PDF tools, hashing, passwords and more). Everything runs in the browser — no server, no sign-up, no tracking.

- **Stack:** plain HTML/CSS/JavaScript, no build step, no framework.
- **Features:** bilingual Persian/English, light/dark theme, PWA with offline support, favorites, search, per-tool FAQ and SEO landing pages, structured data.
- **Run locally:** `python -m http.server 8000` and open `http://localhost:8000/`.
- **Tests:** open `tests/smoke.html` in a browser.
- **Deploy:** pushed to `main` and served by GitHub Pages; bump `CACHE_NAME` in `sw.js` on each release.
- **License:** [MIT](LICENSE)
