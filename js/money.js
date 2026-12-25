/* money.js — جداکننده‌ی هزارگان (کاما) هنگام تایپ در فیلدهای عددی و مبلغ‌ها
   مقدار واقعی فیلد (value) همچنان عدد خام است؛ فقط نمایش فرمت می‌شود، پس منطق ابزارها دست‌نخورده می‌ماند. */
(function () {
    const IDS = ['loanAmount', 'intAmount', 'vatAmount', 'elPrice', 'elPower', 'unitFrom', 'unitTo', 'p1a', 'p1b', 'p2a', 'p2b', 'p3a', 'p3b', 'nwIn', 'hlPrice', 'viAmount'];
    const desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    const norm = s => String(s).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/٫/g, '.').replace(/[٬,،\s]/g, '');
    const group = raw => {
        if (!/^-?\d*\.?\d*$/.test(raw)) return raw;
        const neg = raw[0] === '-', p = raw.replace('-', '').split('.');
        return (neg ? '-' : '') + p[0].replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (p[1] !== undefined ? '.' + p[1] : '');
    };
    function attach(el) {
        if (el.dataset.money) return; el.dataset.money = '1';
        const cur = desc.get.call(el);
        el.type = 'text'; el.setAttribute('inputmode', 'decimal'); el.setAttribute('autocomplete', 'off'); el.style.direction = 'ltr'; el.style.textAlign = 'right';
        Object.defineProperty(el, 'value', { configurable: true, get() { return norm(desc.get.call(el)); }, set(v) { desc.set.call(el, group(norm(v))); } });
        el.value = cur;
        el.addEventListener('input', () => {
            const raw = desc.get.call(el), pos = el.selectionStart, before = norm(raw.slice(0, pos)).length, out = group(norm(raw));
            if (out === raw) return;
            desc.set.call(el, out);
            let n = 0, i = 0; for (; i < out.length && n < before; i++) if (out[i] !== ',') n++;
            try { el.setSelectionRange(i, i); } catch (e) {}
        });
    }
    const scan = () => IDS.forEach(id => { const el = document.getElementById(id); if (el) attach(el); });
    const root = document.getElementById('dynamicContent');
    if (root) new MutationObserver(scan).observe(root, { childList: true, subtree: true });

    // نمایش ماشین‌حساب هم با کاما
    const oc = ToolLogic.calcRender;
    ToolLogic.calcRender = function () {
        oc.apply(this, arguments);
        const el = document.getElementById('calcDisplay');
        if (el) el.textContent = el.textContent.replace(/\d+(\.\d*)?/g, m => group(m));
    };
    scan();
})();
