/* ============================================================
   router.js — ناوبری، رندر گرید، تنظیمات اولیه (مقاوم)
   ============================================================ */

   
const Router = {
    
    renderCategories() {
        const container = document.getElementById('categoriesContainer');
        if (!container) return;
        const cats = Utils.t().cats;
        container.innerHTML = Object.keys(cats).map(key =>
            `<button class="category-btn ${AppState.currentCategory === key ? 'active' : ''}" onclick="Router.setCategory('${key}')">${cats[key]}</button>`
        ).join('');
    },

    setCategory(cat) {
        AppState.currentCategory = cat;
        Router.renderCategories();
        Router.renderGrid();
    },

    renderGrid() {
        const toolsGrid = document.getElementById('toolsGrid');
        const favGrid = document.getElementById('favoritesGrid');
        const favSection = document.getElementById('favoritesSection');
        const allToolsTitle = document.getElementById('allToolsTitle');
        if (!toolsGrid || !favGrid) return;

        toolsGrid.innerHTML = '';
        favGrid.innerHTML = '';

        // ابزارهای محبوب (شماره‌گذاری مستقل برای محبوب‌ها)
        const favTools = TOOLS.filter(t => AppState.favorites.includes(t.id));
        if (favTools.length > 0) {
            if (favSection) favSection.style.display = 'block';
            if (allToolsTitle) allToolsTitle.style.display = 'block';
            favTools.forEach((tool, index) => {
                favGrid.appendChild(Router.createCard(tool, true, index));
            });
        } else {
            if (favSection) favSection.style.display = 'none';
            if (allToolsTitle) allToolsTitle.style.display = 'none';
        }

        // همه ابزارها (شماره‌گذاری خودکار بر اساس لیست فعلی)
        TOOLS.filter(t => AppState.currentCategory === 'all' || t.cat === AppState.currentCategory)
            .forEach((tool, index) => {
                toolsGrid.appendChild(Router.createCard(tool, false, index));
            });

        Router.applySearch();
    },
        createCard(tool, isFav, index) {
        const translated = Utils.getTool(tool.id);
        const card = document.createElement('div');
        card.className = 'tool-card glass';
        const en = TOOLS_EN[tool.id] || { title: '', desc: '' };
        card.setAttribute('data-title', translated.title);
        card.setAttribute('data-search', Router.normalize([tool.title, tool.desc, en.title, en.desc].join(' ')));
        card.setAttribute('aria-label', translated.title);
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.onclick = () => Router.openTool(tool.id, tool.color);
        card.onkeydown = e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); Router.openTool(tool.id, tool.color); }
        };
        
        // شماره‌گذاری خودکار (اگر ایندکس وجود داشت، شماره را دو رقمی می‌کنیم)
        const autoNum = String(index + 1).padStart(2, '0');
        
        card.innerHTML = `
            <span class="tool-num">${autoNum}</span>
            <div class="tool-icon-container" style="color: ${tool.color};">
                <svg width="${isFav ? 18 : 24}" height="${isFav ? 18 : 24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${tool.icon}</svg>
            </div>
            <span class="tool-title-fa">${translated.title}</span>
        `;
        return card;
    },

    // یکسان‌سازی متن برای جستجو (ی/ک عربی، ارقام فارسی و عربی، نیم‌فاصله، حروف بزرگ)
    normalize(str) {
        return String(str || '')
            .replace(/ي/g, 'ی').replace(/ك/g, 'ک')
            .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 1776))
            .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632))
            .replace(/[\u200c\u200d\u064B-\u065F]/g, '')
            .toLowerCase().trim();
    },

    applySearch() {
        const searchInput = document.getElementById('searchInput');
        const term = Router.normalize(searchInput ? searchInput.value : '');
        const favSection = document.getElementById('favoritesSection');
        const favGrid = document.getElementById('favoritesGrid');
        const toolsGrid = document.getElementById('toolsGrid');
        if (!favGrid || !toolsGrid) return;

        const matches = el => !term || (el.getAttribute('data-search') || '').includes(term);

        let anyFav = false;
        favGrid.querySelectorAll('.tool-card').forEach(el => {
            const m = matches(el);
            el.hidden = !m;
            if (m) anyFav = true;
        });
        toolsGrid.querySelectorAll('.tool-card').forEach(el => { el.hidden = !matches(el); });
        if (AppState.favorites.length > 0 && favSection) {
            favSection.style.display = anyFav ? 'block' : 'none';
        }
    },

    navigateTo(pageId) {
        const isGoingHome = pageId === 'home';
        
        // ذخیره موقعیت اسکرول قبل از رفتن به ابزار
        const homeEl = document.getElementById('page-home');
        if (pageId === 'tool' && homeEl && homeEl.classList.contains('active')) {
            Router.savedScrollPosition = window.scrollY;
        }

        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const target = document.getElementById('page-' + pageId);
        if (target) target.classList.add('active');

        if (isGoingHome) {
            document.body.classList.remove('tool-open');
            document.documentElement.style.setProperty('--accent', '#a855f7');
            document.documentElement.style.setProperty('--accent-glow', 'rgba(168, 85, 247, 0.4)');
            AppState.currentToolId = null;
            Router.cleanupToolTimers();
            
            // برگشت به موقعیت اسکرول قبلی (با یک تاخیر کوچک برای اطمینان از رندر شدن صفحه)
            setTimeout(() => {
                if (Router.savedScrollPosition !== undefined) {
                    window.scrollTo({
                        top: Router.savedScrollPosition,
                        behavior: 'instant' // برای اینکه پرش نداشته باشیم
                    });
                }
            }, 10);
            
        } else {
            document.body.classList.add('tool-open');
            window.scrollTo(0, 0); // در صفحه ابزار همیشه از بالا شروع کن
        }
    },
    cleanupToolTimers() {
        try {
            if (typeof ToolLogic === 'undefined') return;
            if (ToolLogic.timerState) {
                clearInterval(ToolLogic.timerState.interval);
                ToolLogic.timerState.running = false;
                ToolLogic.timerState.paused = false;
                ToolLogic.timerState.remaining = 0;
            }
            if (typeof ToolLogic.calcKeyOff === 'function') ToolLogic.calcKeyOff();
            if (ToolLogic.worldClockInterval) {
                clearInterval(ToolLogic.worldClockInterval);
                ToolLogic.worldClockInterval = null;
            }
            if (typeof ToolLogic.breathStop === 'function') {
                ToolLogic.breathStop();
            }
        } catch (e) { console.warn('cleanup error:', e); }
    },

    openTool(id, color, push = true) {
        try {
            AppState.currentToolId = id;
            if (typeof ToolLogic.resetState === 'function') ToolLogic.resetState();
            Router.cleanupToolTimers();
            document.documentElement.style.setProperty('--accent', color);
            document.documentElement.style.setProperty('--accent-glow', color + '66');

            const tool = Utils.getTool(id);
            if (!tool) { console.warn('Tool not found:', id); return; }

            document.getElementById('dynamicTitle').textContent = tool.title;
            document.getElementById('dynamicDesc').innerHTML = `<h4>${Utils.t().about}</h4><p>${tool.desc}</p>`;

            let html = '';
            try {
                html = Tools.html(id);
            } catch (e) {
                console.error('Tools.html error for ' + id + ':', e);
                html = '';
            }

            const content = document.getElementById('dynamicContent');
            if (!html) {
                content.innerHTML = `<div class="result-card active" style="border:none; background:transparent;">
                    <div class="result-value">${AppState.lang === 'fa' ? 'این ابزار در دسترس نیست' : 'Tool unavailable'}</div>
                </div>`;
            } else {
                content.innerHTML = html;
            }

            const favBtn = document.getElementById('favToggleBtn');
            if (favBtn) {
                const isFav = AppState.favorites.includes(id);
                favBtn.classList.toggle('active', isFav);
                favBtn.setAttribute('aria-pressed', isFav ? 'true' : 'false');
                const fl = AppState.lang === 'fa' ? 'افزودن به محبوب‌ها' : 'Add to favorites';
                favBtn.setAttribute('aria-label', fl); favBtn.title = fl;
            }

            if (push && history.pushState) {
                try {
                    // اگر همین الان یک ابزار باز است، تاریخچه را انباشته نکن
                    const already = document.body.classList.contains('tool-open') && history.state && history.state.tool;
                    history[already ? 'replaceState' : 'pushState']({ tool: id }, '', '#' + id);
                } catch (e) { /* file:// یا iframe */ }
            }
            Router.navigateTo('tool');
            document.title = tool.title + ' | ' + Utils.t().logo;

            try {
                switch (id) {
                    case 'datediff': ToolLogic.datediffInit(); break;
                    case 'workdays': ToolLogic.workdaysInit(); break;
                    case 'age': ToolLogic.ageInit(); break;
                    case 'worldclock': ToolLogic.worldClockStart(); break;
                    case 'dateconvert': ToolLogic.dateconvertInit(); break;
                    case 'wheel':
                        if (!ToolLogic.wheelItems.length) {
                            ToolLogic.wheelItems = [
                                { name: AppState.lang === 'fa' ? 'گزینه ۱' : 'Option 1', color: '#3b82f6' },
                                { name: AppState.lang === 'fa' ? 'گزینه ۲' : 'Option 2', color: '#ef4444' },
                                { name: AppState.lang === 'fa' ? 'گزینه ۳' : 'Option 3', color: '#10b981' }
                            ];
                        }
                        ToolLogic.wheelRender();
                        break;
                    case 'img-resize': case 'img-compress': case 'img-pdf': ToolLogic.bindDrop(); break;
                    case 'word': {
                        const wi = document.getElementById('wordInput');
                        if (wi) { wi.addEventListener('input', ToolLogic.word); ToolLogic.word(); }
                        break;
                    }
                    case 'unit': ToolLogic.unitBuild(); break;
                    case 'calc': ToolLogic.calcRender(); ToolLogic.calcKeyOn(); break;
                    case 'qrcode': ToolLogic.qrMode(); ToolLogic.loadQR(); break;
                    case 'timer': ToolLogic.timerUpdateDisplay(); break;
                }
            } catch (initErr) {
                console.error('Tool init error for ' + id + ':', initErr);
                if (content && !content.querySelector('.result-card')) {
                    content.insertAdjacentHTML('beforeend',
                        `<div class="result-card active" style="margin-top:15px;">
                            <div class="result-value">${AppState.lang === 'fa' ? 'خطا در بارگذاری ابزار' : 'Tool load error'}</div>
                            <div class="result-hint">${initErr.message || ''}</div>
                        </div>`);
                }
            }
        } catch (e) {
            console.error('openTool fatal:', e);
            try { Router.navigateTo('home'); } catch (_) {}
        }
    },

    // بازگشت به خانه (اگر ابزار با history باز شده، دکمه‌ی back مرورگر را هماهنگ نگه می‌دارد)
    goHome() {
        if (history.state && history.state.tool) history.back();
        else Router.navigateTo('home');
    },

    toggleFavorite() {
        const id = AppState.currentToolId;
        if (!id) return;
        const i = AppState.favorites.indexOf(id);
        const btn = document.getElementById('favToggleBtn');
        if (i > -1) { AppState.favorites.splice(i, 1); if (btn) btn.classList.remove('active'); }
        else { AppState.favorites.push(id); if (btn) btn.classList.add('active'); }
        if (btn) btn.setAttribute('aria-pressed', i > -1 ? 'false' : 'true');
        Store.set('favorites', JSON.stringify(AppState.favorites));
        Router.renderGrid();
    },

    setLanguage(lang) {
        AppState.lang = lang;
        Store.set('lang', lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';

        const t = Utils.t();
        const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        const setHtml = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };

        const logoImg = document.querySelector('#headerLogo img');
        if (logoImg) logoImg.alt = t.logo;
        const logoBox = document.getElementById('headerLogo');
        if (logoBox) logoBox.setAttribute('aria-label', t.logo);
        if (!AppState.currentToolId) document.title = lang === 'fa' ? 'آنی ابزار | جعبه ابزار حرفه‌ای' : 'Abzarak | Pro Toolbox';
        setText('heroTitle', t.heroTitle);
        setText('heroDesc', t.heroDesc);
        const si = document.getElementById('searchInput'); if (si) si.placeholder = t.search;
        setText('langToggle', lang === 'fa' ? 'EN' : 'FA');
        const lt = document.getElementById('langToggle');
        if (lt) { const lb = lang === 'fa' ? 'تغییر زبان به انگلیسی' : 'Switch language to Persian'; lt.setAttribute('aria-label', lb); lt.title = lb; }
        const tb = document.getElementById('themeToggle');
        if (tb) { const lbl = lang === 'fa' ? 'تغییر تم روشن / تیره' : 'Toggle light / dark theme'; tb.setAttribute('aria-label', lbl); tb.title = lbl; }
        setHtml('footerRules', `<h4>${t.rulesTitle}</h4><p>${t.rulesDesc}</p>`);
        const ft = document.getElementById('favTitle');
        if (ft) { const sp = ft.querySelector('span'); if (sp) sp.textContent = t.favs; }
        setText('allToolsTitle', t.allTools);

        Router.renderCategories();
        Router.renderGrid();

        if (AppState.currentToolId) {
            const accent = document.documentElement.style.getPropertyValue('--accent').trim() || '#a855f7';
            Router.openTool(AppState.currentToolId, accent, false);
        }
    },

    toggleLanguage() { Router.setLanguage(AppState.lang === 'fa' ? 'en' : 'fa'); },

    init() {
        if (AppState.theme === 'light') document.body.classList.add('light-mode');
        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                document.body.classList.toggle('light-mode');
                AppState.theme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
                Store.set('theme', AppState.theme);
                Router.syncThemeColor();
            });
        }

        const si = document.getElementById('searchInput');
        if (si) si.addEventListener('input', Router.applySearch);

        window.onscroll = () => {
            const btn = document.getElementById('scrollTopBtn');
            if (!btn) return;
            if (document.documentElement.scrollTop > 200) btn.classList.add('show');
            else btn.classList.remove('show');
        };

        Router.setLanguage(AppState.lang);
        Router.syncThemeColor();

        // دکمه‌ی back گوشی/مرورگر به‌جای بستن سایت، به صفحه‌ی اصلی برمی‌گردد
        window.addEventListener('popstate', e => {
            const id = e.state && e.state.tool;
            const tool = id && TOOLS.find(t => t.id === id);
            if (tool) Router.openTool(tool.id, tool.color, false);
            else Router.navigateTo('home');
        });

        // لینک مستقیم به ابزار: index.html#bmi
        const hash = decodeURIComponent((location.hash || '').slice(1));
        const deep = hash && TOOLS.find(t => t.id === hash);
        if (deep) {
            try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
            Router.openTool(deep.id, deep.color, true);
        }
    },

    syncThemeColor() {
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', document.body.classList.contains('light-mode') ? '#f8fafc' : '#080808');
    }
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', Router.init);
else Router.init();