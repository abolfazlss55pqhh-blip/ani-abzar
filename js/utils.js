/* ============================================================
   utils.js — توابع کمکی عمومی
   ============================================================ */

const Utils = {
    t() {
        return TRANSLATIONS[AppState.lang] || TRANSLATIONS.fa;
    },

    getTool(id) {
        const tool = TOOLS.find(t => t.id === id);
        if (!tool) return null;
        if (AppState.lang === 'en' && TOOLS_EN[id]) {
            return { ...tool, title: TOOLS_EN[id].title, desc: TOOLS_EN[id].desc };
        }
        return tool;
    },

    num(id) {
        const el = document.getElementById(id);
        if (!el) return NaN;
        const val = parseFloat(el.value);
        return isNaN(val) ? 0 : val;
    },

    // جلوگیری از XSS و شکستن HTML هنگام نمایش متن کاربر
    esc(str) {
        return String(str).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    },

    fmt(n) {
        if (n === null || n === undefined || isNaN(n)) return '0';
        return n.toLocaleString(AppState.lang === 'fa' ? 'fa-IR' : 'en-US', { maximumFractionDigits: 2 });
    },

    copy(text, btn) {
        if (!text) return;
        const done = () => {
            if (!btn) return;
            const orig = btn.dataset.orig || btn.textContent;
            btn.dataset.orig = orig;
            btn.textContent = Utils.t().copied;
            setTimeout(() => { btn.textContent = orig; }, 1500);
        };
        const fallback = () => {
            const ta = document.createElement('textarea');
            ta.value = text; ta.setAttribute('readonly', '');
            ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0;';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); done(); } catch (e) { console.error('Copy failed', e); }
            ta.remove();
        };
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(done).catch(fallback);
        } else fallback();
    },

    // کپی متن یک باکس نتیجه بدون متنِ خودِ دکمه‌ها (قبلاً کلمه «کپی» هم داخل متن کپی‌شده می‌آمد)
    copyFrom(id, btn) {
        const el = document.getElementById(id);
        if (!el) return;
        const clone = el.cloneNode(true);
        clone.querySelectorAll('button, a.action-btn').forEach(x => x.remove());
        // innerText فقط روی المان داخل صفحه، فاصله‌ها و خطوط را درست برمی‌گرداند
        const box = document.createElement('div');
        box.style.cssText = 'position:fixed;left:-9999px;top:0;width:400px;';
        box.dir = document.documentElement.dir;
        box.appendChild(clone);
        document.body.appendChild(box);
        const text = clone.innerText.replace(/\n{3,}/g, '\n\n').trim();
        box.remove();
        Utils.copy(text, btn);
    },

    showResult(boxId, html) {
        const box = document.getElementById(boxId);
        if (!box) return;
        box.innerHTML = html;
        box.classList.add('active');
    },

    hideResult(boxId) {
        const box = document.getElementById(boxId);
        if (box) box.classList.remove('active');
    },

    clearButton(callback) {
        return `<button class="clear-btn" onclick="(${callback.toString()})()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            ${Utils.t().clear}
        </button>`;
    }
};