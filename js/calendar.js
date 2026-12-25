/* ============================================================
   calendar.js — تقویم شمسی آفلاین، دقیق و مقاوم (بدون نیاز به CDN)
   ============================================================ */

const Calendar = {
    monthsFa: ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'],
    monthsEn: ['Farvardin','Ordibehesht','Khordad','Tir','Mordad','Shahrivar','Mehr','Aban','Azar','Dey','Bahman','Esfand'],
    monthNames() { return (typeof AppState !== 'undefined' && AppState.lang === 'en') ? Calendar.monthsEn : Calendar.monthsFa; },
    weekDaysFa: ['یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه','شنبه'],

    // همیشه آماده است چون کتابخانه خارجی ندارد
    isReady() {
        return true;
    },

    // محاسبه دقیق تعداد روزهای ماه شمسی
    daysInMonth(jy, jm) {
        if (!jy || !jm) return 30;
        if (jm <= 6) return 31;
        if (jm <= 11) return 30;
        return Calendar.isLeapJalaaliYear(jy) ? 30 : 29;
    },

    /* ---------- هسته‌ی محاسبات تقویم (الگوریتم استاندارد jalaali-js) ---------- */
    BREAKS: [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178],
    _div(a, b) { return ~~(a / b); },
    _mod(a, b) { return a - ~~(a / b) * b; },

    // اطلاعات سال شمسی: کبیسه بودن، سال میلادی، و روز فروردین در ماه مارس
    jalCal(jy) {
        const br = Calendar.BREAKS, bl = br.length, div = Calendar._div, mod = Calendar._mod;
        const gy = jy + 621;
        let leapJ = -14, jp = br[0], jm, jump = 0, n, i;
        if (jy < jp || jy >= br[bl - 1]) throw new Error('Invalid Jalaali year ' + jy);
        for (i = 1; i < bl; i += 1) {
            jm = br[i];
            jump = jm - jp;
            if (jy < jm) break;
            leapJ = leapJ + div(jump, 33) * 8 + div(mod(jump, 33), 4);
            jp = jm;
        }
        n = jy - jp;
        leapJ = leapJ + div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
        if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;
        const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
        const march = 20 + leapJ - leapG;
        if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33;
        let leap = mod(mod(n + 1, 33) - 1, 4);
        if (leap === -1) leap = 4;
        return { leap, gy, march };
    },

    isLeapJalaaliYear(jy) {
        try { return Calendar.jalCal(jy).leap === 0; } catch (e) { return false; }
    },

    // شماره روز ژولیانی (JDN) از تاریخ میلادی
    g2d(gy, gm, gd) {
        const div = Calendar._div, mod = Calendar._mod;
        let d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4)
            + div(153 * mod(gm + 9, 12) + 2, 5) + gd - 34840408;
        d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
        return d;
    },

    d2g(jdn) {
        const div = Calendar._div, mod = Calendar._mod;
        let j = 4 * jdn + 139361631;
        j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
        const i = div(mod(j, 1461), 4) * 5 + 308;
        const gd = div(mod(i, 153), 5) + 1;
        const gm = mod(div(i, 153), 12) + 1;
        const gy = div(j, 1461) - 100100 + div(8 - gm, 6);
        return { gy, gm, gd };
    },

    j2d(jy, jm, jd) {
        const r = Calendar.jalCal(jy), div = Calendar._div;
        return Calendar.g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1;
    },

    d2j(jdn) {
        const div = Calendar._div, mod = Calendar._mod;
        const gy = Calendar.d2g(jdn).gy;
        let jy = gy - 621;
        const r = Calendar.jalCal(jy);
        const jdn1f = Calendar.g2d(gy, 3, r.march);
        let jd, jm, k = jdn - jdn1f;
        if (k >= 0) {
            if (k <= 185) {
                jm = 1 + div(k, 31); jd = mod(k, 31) + 1;
                return { jy, jm, jd };
            }
            k -= 186;
        } else {
            jy -= 1; k += 179;
            if (r.leap === 1) k += 1;
        }
        jm = 7 + div(k, 30); jd = mod(k, 30) + 1;
        return { jy, jm, jd };
    },

    // تبدیل شمسی به میلادی (null در صورت نامعتبر بودن)
    toGregorian(jy, jm, jd) {
        try {
            if (jm < 1 || jm > 12 || jd < 1 || jd > Calendar.daysInMonth(jy, jm)) return null;
            return Calendar.d2g(Calendar.j2d(jy, jm, jd));
        } catch (e) { return null; }
    },

    // تبدیل میلادی به شمسی (null در صورت نامعتبر بودن)
    toJalaali(gy, gm, gd) {
        try {
            const dt = new Date(Date.UTC(gy, gm - 1, gd));
            if (gy < 100) dt.setUTCFullYear(gy);
            if (dt.getUTCFullYear() !== gy || dt.getUTCMonth() !== gm - 1 || dt.getUTCDate() !== gd) return null;
            return Calendar.d2j(Calendar.g2d(gy, gm, gd));
        } catch (e) { return null; }
    },

    // پر کردن سلکت‌ها و اتصال رویداد
    populate(prefix, onChange) {
        const dS = document.getElementById(prefix + 'Day');
        const mS = document.getElementById(prefix + 'Month');
        const yS = document.getElementById(prefix + 'Year');
        if (!dS || !mS || !yS) return false;

        const today = new Date();
        const jToday = Calendar.toJalaali(today.getFullYear(), today.getMonth() + 1, today.getDate()) || { jy: 1405, jm: 1, jd: 1 };

        mS.innerHTML = Calendar.monthNames().map((n, i) => `<option value="${i + 1}">${n}</option>`).join('');

        let html = '';
        for (let i = jToday.jy - 90; i <= jToday.jy + 20; i++) {
            html += `<option value="${i}">${i}</option>`;
        }
        yS.innerHTML = html;

        mS.value = jToday.jm;
        yS.value = jToday.jy;
        Calendar.updateDays(prefix);
        dS.value = jToday.jd;

        const handler = () => {
            Calendar.updateDays(prefix);
            if (typeof onChange === 'function') {
                try { onChange(); } catch (e) { console.error('calendar onChange error:', e); }
            }
        };
        mS.onchange = handler;
        yS.onchange = handler;
        dS.onchange = handler;
        return true;
    },

    updateDays(prefix) {
        const dS = document.getElementById(prefix + 'Day');
        const mS = document.getElementById(prefix + 'Month');
        const yS = document.getElementById(prefix + 'Year');
        if (!dS || !mS || !yS) return;
        const max = Calendar.daysInMonth(parseInt(yS.value) || 1400, parseInt(mS.value) || 1);
        const cur = Math.min(parseInt(dS.value) || 1, max);
        let html = '';
        for (let i = 1; i <= max; i++) html += `<option value="${i}">${i}</option>`;
        dS.innerHTML = html;
        dS.value = cur;
    },

    read(prefix) {
        const d = document.getElementById(prefix + 'Day');
        const m = document.getElementById(prefix + 'Month');
        const y = document.getElementById(prefix + 'Year');
        if (!d || !m || !y) return null;
        const jy = parseInt(y.value), jm = parseInt(m.value), jd = parseInt(d.value);
        if (isNaN(jy) || isNaN(jm) || isNaN(jd)) return null;
        return { jy, jm, jd };
    },

    toDate(j) {
        if (!j) return null;
        try {
            const g = Calendar.toGregorian(j.jy, j.jm, j.jd);
            if (!g) return null;
            return new Date(g.gy, g.gm - 1, g.gd);
        } catch (e) { return null; }
    },

    diff(startJ, endJ) {
        const start = Calendar.toDate(startJ);
        const end = Calendar.toDate(endJ);
        if (!start || !end) return null;
        const totalDays = Math.round(Math.abs(end - start) / 86400000);

        let y1 = startJ.jy, m1 = startJ.jm, d1 = startJ.jd;
        let y2 = endJ.jy, m2 = endJ.jm, d2 = endJ.jd;
        const sign = (y2 > y1) || (y2 === y1 && m2 > m1) || (y2 === y1 && m2 === m1 && d2 >= d1) ? 1 : -1;

        let years, months, days;
        if (sign >= 0) { years = y2 - y1; months = m2 - m1; days = d2 - d1; }
        else { years = y1 - y2; months = m1 - m2; days = d1 - d2; }

        if (days < 0) {
            months--;
            const prevMonth = (sign >= 0 ? m2 : m1) - 1;
            const prevYear = prevMonth === 0 ? (sign >= 0 ? y2 - 1 : y1 - 1) : (sign >= 0 ? y2 : y1);
            const pm = prevMonth === 0 ? 12 : prevMonth;
            days += Calendar.daysInMonth(prevYear, pm);
        }
        if (months < 0) { years--; months += 12; }

        return {
            years: Math.max(0, years),
            months: Math.max(0, months),
            days: Math.max(0, days),
            totalDays,
            weeks: Math.floor(totalDays / 7),
            remDays: totalDays % 7,
            startWeekDay: Calendar.weekDaysFa[start.getDay()],
            endWeekDay: Calendar.weekDaysFa[end.getDay()]
        };
    },

    todayJalali() {
        const t = new Date();
        return Calendar.toJalaali(t.getFullYear(), t.getMonth() + 1, t.getDate());
    }
};