/* ============================================================
   calendar.js — تقویم شمسی آفلاین، دقیق و مقاوم (بدون نیاز به CDN)
   ============================================================ */

const Calendar = {
    monthsFa: ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'],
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

    // بررسی کبیسه بودن سال شمسی (الگوریتم ۳۳ ساله دقیق)
    isLeapJalaaliYear(jy) {
        const breaks = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
        let jump = 0, leapJ = -14, jp = breaks[0], jm, n, i;
        if (jy < jp || jy >= breaks[breaks.length - 1]) return false;
        for (i = 1; i < breaks.length; i++) {
            jm = breaks[i];
            jump = jm - jp;
            if (jy < jm) break;
            leapJ = leapJ + Math.floor(jump / 33) * 8 + Math.floor((jump % 33) / 4);
            jp = jm;
        }
        n = jy - jp;
        leapJ = leapJ + Math.floor(n / 33) * 8 + Math.floor(((n % 33) + 3) / 4);
        if ((jump % 33) === 4 && (jump - n) === 4) leapJ++;
        const leapG = Math.floor(jy / 4) - Math.floor((Math.floor(jy / 100) + 1) * 3 / 4) - 150;
        const march = 20 + leapJ - leapG;
        if (jump - n < 6) n = n - jump + Math.floor((jump + 4) / 33) * 33;
        let leap = ((n + 1) % 33) - 1;
        if (leap === -1) leap = 32;
        return leap % 4 === 0;
    },

    // تبدیل شمسی به میلادی (دقیق)
    toGregorian(jy, jm, jd) {
        let gy = jy > 979 ? 1600 : 621;
        let leapJ = -14, jp = 0, jump = 0, n, i;
        const breaks = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
        
        if (jy < breaks[0] || jy >= breaks[breaks.length - 1]) return null;
        for (i = 1; i < breaks.length; i++) {
            const jm = breaks[i];
            jump = jm - jp;
            if (jy < jm) break;
            leapJ = leapJ + Math.floor(jump / 33) * 8 + Math.floor((jump % 33) / 4);
            jp = jm;
        }
        n = jy - jp;
        leapJ = leapJ + Math.floor(n / 33) * 8 + Math.floor(((n % 33) + 3) / 4);
        if ((jump % 33) === 4 && (jump - n) === 4) leapJ++;
        const leapG = Math.floor(gy / 4) - Math.floor((Math.floor(gy / 100) + 1) * 3 / 4) - 150;
        const march = 20 + leapJ - leapG;

        if (jump - n < 6) n = n - jump + Math.floor((jump + 4) / 33) * 33;
        let leap = ((n + 1) % 33) - 1;
        if (leap === -1) leap = 32;

        let day = 0;
        if (jm <= 7) day = jm * 31 - 31;
        else day = jm * 30 - 6;
        day += jd - 1;

        let gDay = march + day;
        
        // محاسبه ماه و سال میلادی
        let gMonth = 3;
        const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        if ((gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0) monthDays[1] = 29;
        
        while (gDay > monthDays[gMonth - 1]) {
            gDay -= monthDays[gMonth - 1];
            gMonth++;
            if (gMonth > 12) { gMonth = 1; gy++; }
        }
        return { gy, gm: gMonth, gd: gDay };
    },

    // تبدیل میلادی به شمسی (دقیق)
    toJalaali(gy, gm, gd) {
        const gDayNo = Calendar.gregorianToDayNo(gy, gm, gd);
        let jy = gy - 621;
        const r = Calendar.jalCal(jy);
        let jDayNo = Calendar.gregorianToDayNo(r.gy, 3, r.march);
        let jm, jd;
        
        if (gDayNo < jDayNo) {
            jy -= 1;
            const r2 = Calendar.jalCal(jy);
            jDayNo = Calendar.gregorianToDayNo(r2.gy, 3, r2.march);
        }
        
        const k = gDayNo - jDayNo;
        if (k <= 185) {
            jm = 1 + Math.floor(k / 31);
            jd = (k % 31) + 1;
        } else {
            const k2 = k - 186;
            jm = 7 + Math.floor(k2 / 30);
            jd = (k2 % 30) + 1;
        }
        return { jy, jm, jd };
    },

    gregorianToDayNo(gy, gm, gd) {
        let dayNo = 365 * (gy - 1) + Math.floor((gy - 1) / 4) - Math.floor((gy - 1) / 100) + Math.floor((gy - 1) / 400);
        const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        if ((gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0) monthDays[1] = 29;
        for (let i = 0; i < gm - 1; i++) dayNo += monthDays[i];
        dayNo += gd;
        return dayNo;
    },

    jalCal(jy) {
        const breaks = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];
        let leapJ = -14, jp = breaks[0], jump = 0, n, i;
        for (i = 1; i < breaks.length; i++) {
            const jm = breaks[i];
            jump = jm - jp;
            if (jy < jm) break;
            leapJ = leapJ + Math.floor(jump / 33) * 8 + Math.floor((jump % 33) / 4);
            jp = jm;
        }
        n = jy - jp;
        leapJ = leapJ + Math.floor(n / 33) * 8 + Math.floor(((n % 33) + 3) / 4);
        if ((jump % 33) === 4 && (jump - n) === 4) leapJ++;
        const leapG = Math.floor(jy / 4) - Math.floor((Math.floor(jy / 100) + 1) * 3 / 4) - 150;
        const march = 20 + leapJ - leapG;
        return { leap: Calendar.isLeapJalaaliYear(jy), gy: jy + 621, march };
    },

    // پر کردن سلکت‌ها و اتصال رویداد
    populate(prefix, onChange) {
        const dS = document.getElementById(prefix + 'Day');
        const mS = document.getElementById(prefix + 'Month');
        const yS = document.getElementById(prefix + 'Year');
        if (!dS || !mS || !yS) return false;

        const today = new Date();
        const jToday = Calendar.toJalaali(today.getFullYear(), today.getMonth() + 1, today.getDate());

        mS.innerHTML = Calendar.monthsFa.map((n, i) => `<option value="${i + 1}">${n}</option>`).join('');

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