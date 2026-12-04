/* ============================================================
   config.js — دیتابیس ابزارها و ترجمه‌ها
   ============================================================ */

const TRANSLATIONS = {
    fa: {
        logo: 'آنی ابزار',
        heroTitle: 'ابزارهای روزمره، در یک کلیک',
        heroDesc: 'مجموعه‌ای از بهترین ابزارهای کاربردی و رایگان',
        search: 'جستجوی ابزار...',
        copy: 'کپی',
        copied: 'کپی شد',
        clear: 'پاک کردن فرم',
        favs: 'محبوب‌های شما',
        allTools: 'همه ابزارها',
        rulesTitle: 'قوانین و حریم خصوصی',
        rulesDesc: 'تمامی ابزارهای این سایت به صورت رایگان ارائه می‌شوند. حریم خصوصی شما برای ما اهمیت بالایی دارد؛ به همین دلیل تمامی پردازش‌ها، محاسبات و تبدیل تصاویر کاملاً سمت کاربر (داخل مرورگر شما) انجام می‌شود و هیچ داده‌ای به سرور ارسال نمی‌گردد.',
        cats: { all: 'همه', financial: 'مالی', health: 'سلامت', date: 'تاریخ', text: 'متن و تصویر', fun: 'سرگرمی' },
        emptyResult: 'مقدار معتبر وارد کنید',
        noWinner: 'شرکت‌کننده‌ای وجود ندارد',
        uploadHint: 'برای انتخاب فایل کلیک کنید یا فایل را اینجا رها کنید',
        download: 'دانلود',
        errFile: 'لطفاً یک فایل تصویر معتبر انتخاب کنید',
        errGeneric: 'خطایی رخ داد. دوباره تلاش کنید',
        about: 'درباره این ابزار',
        days: 'روز',
        weeks: 'هفته',
        months: 'ماه',
        years: 'سال',
        hour: 'ساعت',
        minute: 'دقیقه',
        second: 'ثانیه'
    },
    en: {
        logo: 'Abzarak',
        heroTitle: 'Everyday Tools, One Click Away',
        heroDesc: 'A collection of the best practical and free tools',
        search: 'Search tools...',
        copy: 'Copy',
        copied: 'Copied',
        clear: 'Clear Form',
        favs: 'Your Favorites',
        allTools: 'All Tools',
        rulesTitle: 'Rules & Privacy',
        rulesDesc: 'All tools on this site are provided completely free of charge. Your privacy is highly important to us; therefore, all processing, calculations, and image conversions are done entirely client-side (in your browser), and no data is sent to any server.',
        cats: { all: 'All', financial: 'Financial', health: 'Health', date: 'Date & Time', text: 'Text & Image', fun: 'Fun' },
        emptyResult: 'Please enter a valid value',
        noWinner: 'No participants',
        uploadHint: 'Click to choose a file or drop it here',
        download: 'Download',
        errFile: 'Please choose a valid image file',
        errGeneric: 'An error occurred. Please try again',
        about: 'About this tool',
        days: 'days',
        weeks: 'weeks',
        months: 'months',
        years: 'years',
        hour: 'hour',
        minute: 'minute',
        second: 'second'
    }
};

const TOOLS = [
    /* ---------- مالی ---------- */
    { id: 'loan', cat: 'financial', title: 'محاسبه وام', color: '#10b981', icon: '<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>', desc: 'محاسبه دقیق قسط ماهانه، سود کل و مبلغ نهایی وام.' },
    { id: 'interest', cat: 'financial', title: 'سود بانکی', color: '#0ea5e9', icon: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>', desc: 'محاسبه سود سپرده‌های بانکی کوتاه‌مدت و بلندمدت.' },
    { id: 'vat', cat: 'financial', title: 'مالیات و تخفیف', color: '#f59e0b', icon: '<line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle>', desc: 'محاسبه مالیات بر ارزش افزوده و تخفیف فروشگاهی.' },
    { id: 'electric', cat: 'financial', title: 'مصرف برق', color: '#f97316', icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>', desc: 'محاسبه هزینه مصرف برق لوازم خانگی.' },
    { id: 'calc', cat: 'financial', title: 'ماشین‌حساب', color: '#f43f5e', icon: '<rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><path d="M16 10h.01M12 10h.01M8 10h.01M16 14h.01M12 14h.01M8 14h.01M16 18h.01M12 18h.01M8 18h.01"></path>', desc: 'ماشین‌حساب مدرن برای محاسبات روزانه.' },

    /* ---------- سلامت ---------- */
    { id: 'tdee', cat: 'health', title: 'کالری روزانه', color: '#ef4444', icon: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>', desc: 'محاسبه کالری مورد نیاز روزانه برای حفظ یا کاهش وزن.' },
    { id: 'water', cat: 'health', title: 'آب مورد نیاز', color: '#06b6d4', icon: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>', desc: 'محاسبه مقدار آب مورد نیاز روزانه بدن.' },
    { id: 'breath', cat: 'health', title: 'تمرین تنفس', color: '#0ea5e9', icon: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>', desc: 'تمرین تنفس عمیق برای آرامش و کاهش استرس.' },
    { id: 'bmi', cat: 'health', title: 'شاخص BMI', color: '#10b981', icon: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>', desc: 'محاسبه شاخص توده بدنی و بررسی وضعیت سلامت.' },

    /* ---------- تاریخ ---------- */
    { id: 'datediff', cat: 'date', title: 'فاصله دو تاریخ', color: '#8b5cf6', icon: '<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>', desc: 'محاسبه دقیق تعداد روزها بین دو تاریخ.' },
    { id: 'workdays', cat: 'date', title: 'روزهای کاری', color: '#14b8a6', icon: '<rect x="3" y="4" width="18" height="18" rx="2"></rect><path d="M8 2v4M16 2v4M3 10h18"></path>', desc: 'محاسبه تعداد روزهای کاری بین دو تاریخ.' },
    { id: 'age', cat: 'date', title: 'محاسبه سن', color: '#3b82f6', icon: '<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>', desc: 'محاسبه دقیق سن به سال، ماه و روز.' },
    { id: 'worldclock', cat: 'date', title: 'ساعت جهانی', color: '#14b8a6', icon: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>', desc: 'مشاهده زمان دقیق شهرهای مهم دنیا نسبت به تهران.' },
    { id: 'dateconvert', cat: 'date', title: 'مبدل تاریخ', color: '#f43f5e', icon: '<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"></path>', desc: 'تبدیل تاریخ شمسی به میلادی و برعکس.' },

    /* ---------- متن و تصویر ---------- */
    { id: 'word', cat: 'text', title: 'شمارش کلمات', color: '#84cc16', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>', desc: 'شمارش دقیق کلمات و کاراکترهای متن.' },
    { id: 'img-resize', cat: 'text', title: 'تغییر سایز عکس', color: '#0284c7', icon: '<polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line>', desc: 'تغییر ابعاد تصاویر بدون افت کیفیت.' },
    { id: 'img-compress', cat: 'text', title: 'فشرده‌ساز عکس', color: '#059669', icon: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path>', desc: 'کاهش حجم تصاویر با تعیین درصد کیفیت.' },
    { id: 'img-pdf', cat: 'text', title: 'عکس به PDF', color: '#dc2626', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="9" y1="15" x2="15" y2="15"></line>', desc: 'تبدیل چند عکس به یک فایل PDF.' },
    { id: 'unit', cat: 'text', title: 'تبدیل واحد', color: '#6366f1', icon: '<path d="M3 6h18M3 12h18M3 18h18"></path>', desc: 'تبدیل سریع واحدهای اندازه‌گیری.' },
    { id: 'password', cat: 'text', title: 'تولید رمز عبور', color: '#8b5cf6', icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>', desc: 'ساخت رمز عبور قوی و تصادفی با طول دلخواه.' },
    { id: 'qrcode', cat: 'text', title: 'تولید QR Code', color: '#0f172a', icon: '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>', desc: 'تبدیل متن یا لینک به بارکد QR قابل اسکن.' },

    /* ---------- سرگرمی ---------- */
    { id: 'timer', cat: 'fun', title: 'تایمر', color: '#f59e0b', icon: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>', desc: 'یک تایمر ساده و زیبا برای مدیریت زمان.' },
    { id: 'wheel', cat: 'fun', title: 'قرعه‌کشی', color: '#ec4899', icon: '<circle cx="12" cy="12" r="10"></circle><path d="M12 2v20M2 12h20"></path>', desc: 'گردونه شانس برای انتخاب تصادفی.' }
];

/* نسخه‌ی انگلیسی ابزارها (فقط title و desc) */
const TOOLS_EN = {
    loan:        { title: 'Loan Calculator',     desc: 'Calculate monthly payments and total interest.' },
    interest:    { title: 'Interest Calc',       desc: 'Calculate bank deposit interest.' },
    vat:         { title: 'VAT & Discount',      desc: 'Calculate VAT and store discounts.' },
    electric:    { title: 'Electricity Cost',    desc: 'Calculate electricity cost of home appliances.' },
    calc:        { title: 'Calculator',          desc: 'Modern calculator for daily use.' },
    tdee:        { title: 'Daily Calories',      desc: 'Calculate daily calorie needs.' },
    water:       { title: 'Water Intake',        desc: 'Calculate daily water needs.' },
    breath:      { title: 'Breathing Exercise',  desc: 'Deep breathing exercise for relaxation.' },
    bmi:         { title: 'BMI Calculator',      desc: 'Calculate Body Mass Index.' },
    datediff:    { title: 'Date Difference',     desc: 'Calculate days between two dates.' },
    workdays:    { title: 'Business Days',       desc: 'Calculate business days.' },
    age:         { title: 'Age Calculator',      desc: 'Calculate exact age.' },
    worldclock:  { title: 'World Clock',         desc: 'Time in major cities.' },
    dateconvert: { title: 'Date Converter',      desc: 'Convert Jalali to Gregorian and vice versa.' },
    word:        { title: 'Word Counter',        desc: 'Count words and characters.' },
    'img-resize':{ title: 'Image Resizer',       desc: 'Resize images.' },
    'img-compress': { title: 'Image Compressor', desc: 'Reduce image file size.' },
    'img-pdf':   { title: 'Image to PDF',        desc: 'Convert images to PDF.' },
    unit:        { title: 'Unit Converter',      desc: 'Quickly convert units.' },
    password:    { title: 'Password Generator', desc: 'Generate strong random passwords.' },
    qrcode:      { title: 'QR Code Generator',  desc: 'Convert text or links to QR codes.' },
    timer:       { title: 'Timer',               desc: 'Simple timer for time management.' },
    wheel:       { title: 'Lucky Wheel',         desc: 'Wheel of fortune for random selection.' }
};

/* وضعیت برنامه */
const AppState = {
    lang: localStorage.getItem('lang') || 'fa',
    theme: localStorage.getItem('theme') || 'dark',
    currentToolId: null,
    currentCategory: 'all',
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]')
};