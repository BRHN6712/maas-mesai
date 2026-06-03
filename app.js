/**
 * Maaş ve Mesai Takip Uygulaması - Core Logic
 */

// 1. Türkiye Resmi ve Dini Tatil Veri Tabanı (2024 - 2030)
const HOLIDAYS = {
    // 2024
    '2024-01-01': 'Yılbaşı',
    '2024-04-09': 'Ramazan Bayramı Arifesi',
    '2024-04-10': 'Ramazan Bayramı 1. Gün',
    '2024-04-11': 'Ramazan Bayramı 2. Gün',
    '2024-04-12': 'Ramazan Bayramı 3. Gün',
    '2024-04-23': 'Ulusal Egemenlik ve Çocuk Bayramı',
    '2024-05-01': 'Emek ve Dayanışma Günü',
    '2024-05-19': 'Atatürk\'ü Anma, Gençlik ve Spor Bayramı',
    '2024-06-15': 'Kurban Bayramı Arifesi',
    '2024-06-16': 'Kurban Bayramı 1. Gün',
    '2024-06-17': 'Kurban Bayramı 2. Gün',
    '2024-06-18': 'Kurban Bayramı 3. Gün',
    '2024-06-19': 'Kurban Bayramı 4. Gün',
    '2024-07-15': 'Demokrasi ve Milli Birlik Günü',
    '2024-08-30': 'Zafer Bayramı',
    '2024-10-29': 'Cumhuriyet Bayramı',

    // 2025
    '2025-01-01': 'Yılbaşı',
    '2025-03-29': 'Ramazan Bayramı Arifesi',
    '2025-03-30': 'Ramazan Bayramı 1. Gün',
    '2025-03-31': 'Ramazan Bayramı 2. Gün',
    '2025-04-01': 'Ramazan Bayramı 3. Gün',
    '2025-04-23': 'Ulusal Egemenlik ve Çocuk Bayramı',
    '2025-05-01': 'Emek ve Dayanışma Günü',
    '2025-05-19': 'Atatürk\'ü Anma, Gençlik ve Spor Bayramı',
    '2025-06-05': 'Kurban Bayramı Arifesi',
    '2025-06-06': 'Kurban Bayramı 1. Gün',
    '2025-06-07': 'Kurban Bayramı 2. Gün',
    '2025-06-08': 'Kurban Bayramı 3. Gün',
    '2025-06-09': 'Kurban Bayramı 4. Gün',
    '2025-07-15': 'Demokrasi ve Milli Birlik Günü',
    '2025-08-30': 'Zafer Bayramı',
    '2025-10-29': 'Cumhuriyet Bayramı',

    // 2026
    '2026-01-01': 'Yılbaşı',
    '2026-03-19': 'Ramazan Bayramı Arifesi',
    '2026-03-20': 'Ramazan Bayramı 1. Gün',
    '2026-03-21': 'Ramazan Bayramı 2. Gün',
    '2026-03-22': 'Ramazan Bayramı 3. Gün',
    '2026-04-23': 'Ulusal Egemenlik ve Çocuk Bayramı',
    '2026-05-01': 'Emek ve Dayanışma Günü',
    '2026-05-19': 'Atatürk\'ü Anma, Gençlik ve Spor Bayramı',
    '2026-05-26': 'Kurban Bayramı Arifesi',
    '2026-05-27': 'Kurban Bayramı 1. Gün',
    '2026-05-28': 'Kurban Bayramı 2. Gün',
    '2026-05-29': 'Kurban Bayramı 3. Gün',
    '2026-05-30': 'Kurban Bayramı 4. Gün',
    '2026-07-15': 'Demokrasi ve Milli Birlik Günü',
    '2026-08-30': 'Zafer Bayramı',
    '2026-10-29': 'Cumhuriyet Bayramı',

    // 2027
    '2027-01-01': 'Yılbaşı',
    '2027-03-08': 'Ramazan Bayramı Arifesi',
    '2027-03-09': 'Ramazan Bayramı 1. Gün',
    '2027-03-10': 'Ramazan Bayramı 2. Gün',
    '2027-03-11': 'Ramazan Bayramı 3. Gün',
    '2027-04-23': 'Ulusal Egemenlik ve Çocuk Bayramı',
    '2027-05-01': 'Emek ve Dayanışma Günü',
    '2027-05-16': 'Kurban Bayramı Arifesi',
    '2027-05-17': 'Kurban Bayramı 1. Gün',
    '2027-05-18': 'Kurban Bayramı 2. Gün',
    '2027-05-19': 'Atatürk\'ü Anma, Gençlik ve Spor Bayramı / Kurban Bayramı 3. Gün',
    '2027-05-20': 'Kurban Bayramı 4. Gün',
    '2027-07-15': 'Demokrasi ve Milli Birlik Günü',
    '2027-08-30': 'Zafer Bayramı',
    '2027-10-29': 'Cumhuriyet Bayramı',

    // 2028
    '2028-01-01': 'Yılbaşı',
    '2028-02-25': 'Ramazan Bayramı Arifesi',
    '2028-02-26': 'Ramazan Bayramı 1. Gün',
    '2028-02-27': 'Ramazan Bayramı 2. Gün',
    '2028-02-28': 'Ramazan Bayramı 3. Gün',
    '2028-04-23': 'Ulusal Egemenlik ve Çocuk Bayramı',
    '2028-05-01': 'Emek ve Dayanışma Günü',
    '2028-05-04': 'Kurban Bayramı Arifesi',
    '2028-05-05': 'Kurban Bayramı 1. Gün',
    '2028-05-06': 'Kurban Bayramı 2. Gün',
    '2028-05-07': 'Kurban Bayramı 3. Gün',
    '2028-05-08': 'Kurban Bayramı 4. Gün',
    '2028-05-19': 'Atatürk\'ü Anma, Gençlik ve Spor Bayramı',
    '2028-07-15': 'Demokrasi ve Milli Birlik Günü',
    '2028-08-30': 'Zafer Bayramı',
    '2028-10-29': 'Cumhuriyet Bayramı',

    // 2029
    '2029-01-01': 'Yılbaşı',
    '2029-02-14': 'Ramazan Bayramı Arifesi',
    '2029-02-15': 'Ramazan Bayramı 1. Gün',
    '2029-02-16': 'Ramazan Bayramı 2. Gün',
    '2029-02-17': 'Ramazan Bayramı 3. Gün',
    '2029-04-23': 'Ulusal Egemenlik ve Çocuk Bayramı / Kurban Bayramı Arifesi',
    '2029-04-24': 'Kurban Bayramı 1. Gün',
    '2029-04-25': 'Kurban Bayramı 2. Gün',
    '2029-04-26': 'Kurban Bayramı 3. Gün',
    '2029-04-27': 'Kurban Bayramı 4. Gün',
    '2029-05-01': 'Emek ve Dayanışma Günü',
    '2029-05-19': 'Atatürk\'ü Anma, Gençlik ve Spor Bayramı',
    '2029-07-15': 'Demokrasi ve Milli Birlik Günü',
    '2029-08-30': 'Zafer Bayramı',
    '2029-10-29': 'Cumhuriyet Bayramı',

    // 2030
    '2030-01-01': 'Yılbaşı',
    '2030-02-03': 'Ramazan Bayramı Arifesi',
    '2030-02-04': 'Ramazan Bayramı 1. Gün',
    '2030-02-05': 'Ramazan Bayramı 2. Gün',
    '2030-02-06': 'Ramazan Bayramı 3. Gün',
    '2030-04-12': 'Kurban Bayramı Arifesi',
    '2030-04-13': 'Kurban Bayramı 1. Gün',
    '2030-04-14': 'Kurban Bayramı 2. Gün',
    '2030-04-15': 'Kurban Bayramı 3. Gün',
    '2030-04-16': 'Kurban Bayramı 4. Gün',
    '2030-04-23': 'Ulusal Egemenlik ve Çocuk Bayramı',
    '2030-05-01': 'Emek ve Dayanışma Günü',
    '2030-05-19': 'Atatürk\'ü Anma, Gençlik ve Spor Bayramı',
    '2030-07-15': 'Demokrasi ve Milli Birlik Günü',
    '2030-08-30': 'Zafer Bayramı',
    '2030-10-29': 'Cumhuriyet Bayramı'
};

const MONTH_NAMES = [
    'OCAK', 'ŞUBAT', 'MART', 'NİSAN', 'MAYIS', 'HAZİRAN',
    'TEMMUZ', 'AĞUSTOS', 'EYLÜL', 'EKİM', 'KASIM', 'ARALIK'
];

// Varsayılan Uygulama Ayarları
const DEFAULT_SETTINGS = {
    baseSalary: 43500,
    monthlyHours: 225,
    hourlyRateOverride: null,
    rates: {
        weekday: 1.5,
        weekend: 1.5, // Cumartesi/Pazar varsayılanı (kullanıcı isterse ayırabilir veya değiştirebilir)
        holiday: 2.0,
        custom: 3.0
    },
    showHolidays: true,
    salaryHidden: false
};

// Ekran görüntüsündeki 2026 Mayıs ayı verilerinin birebir eşleşmesi için örnek veriler
const SAMPLE_OVERTIMES = {
    '2026-05-07': { type: 'hours', value: 2, rateType: 'weekday', note: 'Hafta içi mesai' }, // 2 * 290 = 580
    '2026-05-09': { type: 'hours', value: 7.5, rateType: 'weekday', note: 'Cumartesi mesai' }, // 7.5 * 290 = 2175
    '2026-05-10': { type: 'hours', value: 7.5, rateType: 'holiday', note: 'Pazar mesai' }, // 7.5 * 386.67 = 2900
    '2026-05-23': { type: 'hours', value: 7.5, rateType: 'weekday', note: 'Cumartesi mesai' }, // 7.5 * 290 = 2175
    '2026-05-24': { type: 'hours', value: 7.5, rateType: 'holiday', note: 'Pazar mesai' } // 7.5 * 386.67 = 2900
};

const SAMPLE_BONUSES = {
    '2026-05': 0
};

// 2. Uygulama State (Durum) Yönetimi
let state = {
    currentYear: 2026,
    currentMonth: 4, // Mayıs (0-index tabanlı)
    selectedDate: '2026-05-30', // Seçili gün
    settings: { ...DEFAULT_SETTINGS },
    overtimes: {}, // 'YYYY-MM-DD' -> {type: 'hours'|'amount', value: X, rateType: '...', note: '...'}
    bonuses: {},    // 'YYYY-MM' -> Tutar (İkramiyeler)
    monthlySalaries: {}, // 'YYYY-MM' -> Net Maaş (Maaş Özelleştirmeleri)
    manualTotals: {}     // 'YYYY-MM' -> Tutar (Manuel Toplam Özelleştirmeleri)
};

// 3. Yardımcı Fonksiyonlar (Helper Functions)
function formatDateString(year, month, day) {
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
}

function formatMoney(amount) {
    if (state.settings.salaryHidden) {
        return '••••,•• ₺';
    }
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })
        .format(amount)
        .replace('TRY', '₺');
}

// Binlik ayraçlı formatlama yardımcısı
function formatNumber(num) {
    return new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 }).format(num);
}

// 4. Veri Depolama (LocalStorage)
function saveToLocalStorage() {
    localStorage.setItem('salary_tracker_state', JSON.stringify({
        settings: state.settings,
        overtimes: state.overtimes,
        bonuses: state.bonuses,
        monthlySalaries: state.monthlySalaries,
        manualTotals: state.manualTotals,
        selectedDate: state.selectedDate,
        currentYear: state.currentYear,
        currentMonth: state.currentMonth
    }));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('salary_tracker_state');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            state.settings = { ...DEFAULT_SETTINGS, ...parsed.settings };
            state.overtimes = parsed.overtimes || {};
            state.bonuses = parsed.bonuses || {};
            state.monthlySalaries = parsed.monthlySalaries || {};
            state.manualTotals = parsed.manualTotals || {};
            state.selectedDate = parsed.selectedDate || '2026-05-30';
            state.currentYear = parsed.currentYear || 2026;
            state.currentMonth = parsed.currentMonth !== undefined ? parsed.currentMonth : 4;
        } catch (e) {
            console.error('Kayıtlı veri yüklenirken hata oluştu, varsayılanlar yükleniyor.', e);
            loadSampleData();
        }
    } else {
        loadSampleData();
    }
}

function loadSampleData() {
    state.settings = { ...DEFAULT_SETTINGS };
    state.overtimes = { ...SAMPLE_OVERTIMES };
    state.bonuses = { ...SAMPLE_BONUSES };
    state.monthlySalaries = {};
    state.manualTotals = {};
    state.currentYear = 2026;
    state.currentMonth = 4;
    state.selectedDate = '2026-05-30';
    saveToLocalStorage();
}

// 5. Hesaplama Motoru (Calculation Engine)
function getHourlyRate(year = state.currentYear, month = state.currentMonth) {
    if (state.settings.hourlyRateOverride && state.settings.hourlyRateOverride > 0) {
        return parseFloat(state.settings.hourlyRateOverride);
    }
    const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;
    const base = parseFloat(state.monthlySalaries[monthKey] !== undefined ? state.monthlySalaries[monthKey] : state.settings.baseSalary) || 0;
    const hours = parseFloat(state.settings.monthlyHours) || 225;
    return hours > 0 ? base / hours : 0;
}

function calculateSingleOvertime(overtime, dateStr) {
    if (!overtime) return 0;
    if (overtime.type === 'amount') {
        return parseFloat(overtime.value) || 0;
    }
    let hourlyBase = 0;
    if (dateStr) {
        const parts = dateStr.split('-');
        if (parts.length === 3) {
            hourlyBase = getHourlyRate(parseInt(parts[0]), parseInt(parts[1]) - 1);
        }
    } else {
        hourlyBase = getHourlyRate();
    }
    const multiplier = state.settings.rates[overtime.rateType] || 1.5;
    const hours = parseFloat(overtime.value) || 0;
    return hours * hourlyBase * multiplier;
}

function getMonthlyStats(year, month) {
    const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;
    const baseSalary = parseFloat(state.monthlySalaries[monthKey] !== undefined ? state.monthlySalaries[monthKey] : state.settings.baseSalary) || 0;
    
    let totalOvertimePay = 0;
    let totalOvertimeHours = 0;
    
    // Overtimes in this month
    const prefix = monthKey;
    Object.keys(state.overtimes).forEach(date => {
        if (date.startsWith(prefix)) {
            const ot = state.overtimes[date];
            totalOvertimePay += calculateSingleOvertime(ot, date);
            if (ot.type === 'hours') {
                totalOvertimeHours += parseFloat(ot.value) || 0;
            }
        }
    });

    const bonus = parseFloat(state.bonuses[monthKey]) || 0;
    
    // Check for manual total override
    let totalEarnings;
    if (state.manualTotals[monthKey] !== undefined) {
        totalEarnings = parseFloat(state.manualTotals[monthKey]) || 0;
    } else {
        totalEarnings = baseSalary + totalOvertimePay + bonus;
    }

    return {
        baseSalary,
        totalOvertimePay,
        totalOvertimeHours,
        bonus,
        totalEarnings
    };
}

// 6. UI Bileşenleri & Render Motoru
function renderCalendar() {
    const daysContainer = document.getElementById('calendar-days');
    if (!daysContainer) return;
    daysContainer.innerHTML = '';

    const year = state.currentYear;
    const month = state.currentMonth;

    // Ayın ilk gününün haftanın hangi günü olduğu (0: Pazar, 1: Pazartesi...)
    // TR standartlarında haftanın ilk günü Pazartesi olduğundan indexi ayarlıyoruz:
    // (getDay() + 6) % 7 -> Pazartesi: 0, Pazar: 6
    const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7;
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    const totalDaysInPrevMonth = new Date(year, month, 0).getDate();

    // Month Navigator labels update
    document.getElementById('label-curr-month').innerText = MONTH_NAMES[month];
    document.getElementById('label-prev-month').innerText = MONTH_NAMES[month === 0 ? 11 : month - 1];
    document.getElementById('label-next-month').innerText = MONTH_NAMES[month === 11 ? 0 : month + 1];

    // Previous month inactive days
    for (let i = firstDayIndex - 1; i >= 0; i--) {
        const dayNum = totalDaysInPrevMonth - i;
        const prevMonthIdx = month === 0 ? 11 : month - 1;
        const prevYear = month === 0 ? year - 1 : year;
        const dateStr = formatDateString(prevYear, prevMonthIdx, dayNum);

        const dayEl = createDayElement(dayNum, dateStr, true);
        daysContainer.appendChild(dayEl);
    }

    // Active month days
    for (let day = 1; day <= totalDaysInMonth; day++) {
        const dateStr = formatDateString(year, month, day);
        const dayEl = createDayElement(day, dateStr, false);
        daysContainer.appendChild(dayEl);
    }

    // Next month inactive days (fill grid to multiple of 7)
    const totalCellsUsed = firstDayIndex + totalDaysInMonth;
    const remainingCells = (7 - (totalCellsUsed % 7)) % 7;
    for (let day = 1; day <= remainingCells; day++) {
        const nextMonthIdx = month === 11 ? 0 : month + 1;
        const nextYear = month === 11 ? year + 1 : year;
        const dateStr = formatDateString(nextYear, nextMonthIdx, day);

        const dayEl = createDayElement(day, dateStr, true);
        daysContainer.appendChild(dayEl);
    }
}

function createDayElement(dayNum, dateStr, isFaded) {
    const dayEl = document.createElement('div');
    dayEl.className = 'calendar-day';
    if (isFaded) dayEl.classList.add('faded');

    const dateObj = new Date(dateStr);
    const dayOfWeek = dateObj.getDay(); // 0: Pazar, 6: Cumartesi

    // Hafta sonu kontrolü
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    if (isWeekend && !isFaded) {
        dayEl.classList.add('weekend');
    }

    // Tatil kontrolü
    const isHoliday = state.settings.showHolidays && HOLIDAYS[dateStr];
    if (isHoliday && !isFaded) {
        dayEl.classList.add('holiday');
    }

    // Seçili gün kontrolü
    if (state.selectedDate === dateStr && !isFaded) {
        dayEl.classList.add('selected');
    }

    // Gün sayısı yazısı
    const numEl = document.createElement('span');
    numEl.className = 'day-number';
    numEl.innerText = dayNum;
    dayEl.appendChild(numEl);

    // Kayıtlı mesai gösterimi
    const ot = state.overtimes[dateStr];
    if (ot && !isFaded) {
        const otEl = document.createElement('span');
        otEl.className = 'day-overtime';
        const val = calculateSingleOvertime(ot);
        // Küsurat varsa yuvarla veya tamsayı göster, binlik ayracı ekle
        otEl.innerText = formatNumber(Math.round(val));
        dayEl.appendChild(otEl);
    }

    // Tıklama olayı
    if (!isFaded) {
        dayEl.addEventListener('click', () => {
            selectDate(dateStr);
        });

        // Çift tıklama direkt düzenleme penceresini açar
        dayEl.addEventListener('dblclick', () => {
            selectDate(dateStr);
            openOvertimeDrawer();
        });
    }

    return dayEl;
}

function selectDate(dateStr) {
    state.selectedDate = dateStr;
    
    // Takvimi güncelle (seçili sınıfını değiştirmek için)
    document.querySelectorAll('.calendar-day').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Yeniden çizmek yerine seçili olan hücreyi bul ve ekle
    renderCalendar();
    updateDetailCard();
    saveToLocalStorage();
}

function updateDetailCard() {
    const stats = getMonthlyStats(state.currentYear, state.currentMonth);
    
    // Net maaş ay adı ve değeri
    document.getElementById('lbl-net-salary-month').innerText = MONTH_NAMES[state.currentMonth].charAt(0) + MONTH_NAMES[state.currentMonth].slice(1).toLowerCase();
    document.getElementById('val-net-salary').innerText = formatMoney(stats.baseSalary);
    
    // Toplam maaş (mesailer ile)
    document.getElementById('val-total-salary').innerText = formatMoney(stats.totalEarnings);
    
    // İkramiye
    document.getElementById('val-bonus').innerText = formatMoney(stats.bonus);

    // Seçilen gün formatı (Örn: Bugün 30.05.2026 veya 15.05.2026)
    const selectedDateObj = new Date(state.selectedDate);
    const todayStr = formatDateString(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
    const isTodayStr = state.selectedDate === todayStr ? 'Bugün ' : '';
    
    const formattedDayStr = selectedDateObj.toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    document.getElementById('val-selected-day').innerText = `${isTodayStr}${formattedDayStr}`;

    // Bilgi Satırı (Resmi/Dini Tatil ismi)
    const holidayName = HOLIDAYS[state.selectedDate];
    const infoValEl = document.getElementById('val-day-info');
    if (holidayName) {
        infoValEl.innerText = holidayName;
        infoValEl.classList.add('text-gold');
    } else {
        const dayOfWeek = selectedDateObj.getDay();
        if (dayOfWeek === 0) {
            infoValEl.innerText = 'Pazar Günü';
            infoValEl.classList.remove('text-gold');
        } else if (dayOfWeek === 6) {
            infoValEl.innerText = 'Cumartesi Günü';
            infoValEl.classList.remove('text-gold');
        } else {
            infoValEl.innerText = 'Hafta İçi Çalışma';
            infoValEl.classList.remove('text-gold');
        }
    }

    // Kayıtlı Mesai Bilgisi
    const ot = state.overtimes[state.selectedDate];
    const otValEl = document.getElementById('val-registered-overtime');
    const deleteBtn = document.getElementById('btn-delete-current-overtime');

    if (ot) {
        const val = calculateSingleOvertime(ot);
        if (ot.type === 'hours') {
            const multiplierStr = state.settings.rates[ot.rateType] * 100;
            otValEl.innerText = `${ot.value} Saat (%${multiplierStr}) - ${formatMoney(val)}`;
        } else {
            otValEl.innerText = `${formatMoney(val)} (Sabit)`;
        }
        deleteBtn.classList.remove('hidden');
    } else {
        otValEl.innerText = 'Kayıt Yok';
        deleteBtn.classList.add('hidden');
    }
}

function updateCalculationsTab() {
    const stats = getMonthlyStats(state.currentYear, state.currentMonth);
    
    // Değerleri yaz
    document.querySelector('.total-earning-val').innerText = formatMoney(stats.totalEarnings);
    document.querySelector('.total-overtime-val').innerText = formatMoney(stats.totalOvertimePay);
    document.getElementById('calc-total-hours').innerText = `${stats.totalOvertimeHours} Saat Toplam Mesai`;

    const listContainer = document.getElementById('calculations-list');
    if (!listContainer) return;
    listContainer.innerHTML = '';

    const prefix = `${state.currentYear}-${String(state.currentMonth + 1).padStart(2, '0')}`;
    const monthlyOvertimes = Object.keys(state.overtimes)
        .filter(date => date.startsWith(prefix))
        .sort();

    if (monthlyOvertimes.length === 0) {
        listContainer.innerHTML = `<tr><td colspan="6" class="empty-state">Bu ay için henüz mesai kaydı bulunmuyor.</td></tr>`;
        return;
    }

    monthlyOvertimes.forEach(date => {
        const ot = state.overtimes[date];
        const pay = calculateSingleOvertime(ot);
        
        const row = document.createElement('tr');
        
        // Tarih formatlama
        const d = new Date(date);
        const dayStr = d.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short' });
        
        const typeStr = ot.type === 'hours' ? 'Saat Bazlı' : 'Sabit Tutar';
        const durationStr = ot.type === 'hours' ? `${ot.value} Saat` : '-';
        const rateStr = ot.type === 'hours' ? `%${state.settings.rates[ot.rateType] * 100}` : '-';
        const noteStr = ot.note || (HOLIDAYS[date] ? HOLIDAYS[date] : 'Mesai');

        row.innerHTML = `
            <td><strong>${dayStr}</strong></td>
            <td><span class="helper-text">${noteStr}</span></td>
            <td>${durationStr}</td>
            <td>${rateStr}</td>
            <td class="maskable-value"><strong>${formatMoney(pay)}</strong></td>
            <td>
                <button class="icon-btn btn-row-delete" data-date="${date}" style="color: var(--accent-red); padding: 4px;">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
            </td>
        `;
        
        listContainer.appendChild(row);
    });

    // Delete buttons event listener
    document.querySelectorAll('.btn-row-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const date = btn.getAttribute('data-date');
            deleteOvertime(date);
        });
    });
}

function updateSettingsTab() {
    document.getElementById('input-base-salary').value = state.settings.baseSalary;
    document.getElementById('input-monthly-hours').value = state.settings.monthlyHours;
    document.getElementById('input-hourly-rate-override').value = state.settings.hourlyRateOverride || '';
    
    document.getElementById('rate-weekday').value = state.settings.rates.weekday;
    document.getElementById('rate-weekend').value = state.settings.rates.weekend;
    document.getElementById('rate-holiday').value = state.settings.rates.holiday;
    document.getElementById('rate-custom').value = state.settings.rates.custom;

    document.getElementById('setting-show-holidays').checked = state.settings.showHolidays;
}

// 7. Uygulama İşlemleri (Actions)
function toggleSalaryVisibility() {
    state.settings.salaryHidden = !state.settings.salaryHidden;
    
    const eyeOpen = document.getElementById('eye-open');
    const eyeClosed = document.getElementById('eye-closed');

    if (state.settings.salaryHidden) {
        eyeOpen.classList.add('hidden');
        eyeClosed.classList.remove('hidden');
    } else {
        eyeOpen.classList.remove('hidden');
        eyeClosed.classList.add('hidden');
    }

    updateDetailCard();
    updateCalculationsTab();
    saveToLocalStorage();
}

function openOvertimeDrawer() {
    const drawer = document.getElementById('overtime-drawer');
    const overlay = document.getElementById('drawer-overlay');
    
    // Set title
    const d = new Date(state.selectedDate);
    const dayStr = d.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    document.getElementById('drawer-title').innerText = `Mesai Girişi - ${dayStr}`;

    // Load existing values if they exist
    const ot = state.overtimes[state.selectedDate];
    if (ot) {
        if (ot.type === 'amount') {
            toggleFormPanel('amount');
            document.getElementById('input-amount').value = ot.value;
            document.getElementById('input-hours').value = 3;
        } else {
            toggleFormPanel('hours');
            document.getElementById('input-hours').value = ot.value;
            document.getElementById('select-rate-type').value = ot.rateType;
            document.getElementById('input-amount').value = '';
        }
        document.getElementById('input-note').value = ot.note || '';
    } else {
        // Default clean state
        toggleFormPanel('hours');
        document.getElementById('input-hours').value = 3;
        document.getElementById('input-amount').value = '';
        document.getElementById('input-note').value = '';
        
        // Auto select holiday if selected date is holiday
        if (HOLIDAYS[state.selectedDate]) {
            document.getElementById('select-rate-type').value = 'holiday';
        } else {
            const dayOfWeek = d.getDay();
            if (dayOfWeek === 0 || dayOfWeek === 6) {
                document.getElementById('select-rate-type').value = 'holiday'; // Weekend default
            } else {
                document.getElementById('select-rate-type').value = 'weekday';
            }
        }
    }

    drawer.classList.add('active');
    overlay.classList.add('active');
}

function closeOvertimeDrawer() {
    document.getElementById('overtime-drawer').classList.remove('active');
    document.getElementById('drawer-overlay').classList.remove('active');
}

function toggleFormPanel(type) {
    const btnHours = document.getElementById('type-hours');
    const btnAmount = document.getElementById('type-amount');
    const panelHours = document.getElementById('panel-hours');
    const panelAmount = document.getElementById('panel-amount');

    if (type === 'hours') {
        btnHours.classList.add('active');
        btnAmount.classList.remove('active');
        panelHours.classList.remove('hidden');
        panelAmount.classList.add('hidden');
    } else {
        btnHours.classList.remove('active');
        btnAmount.classList.add('active');
        panelHours.classList.add('hidden');
        panelAmount.classList.remove('hidden');
    }
}

function saveOvertimeFromDrawer(e) {
    e.preventDefault();

    const isHours = document.getElementById('type-hours').classList.contains('active');
    const note = document.getElementById('input-note').value.trim();

    if (isHours) {
        const hours = parseFloat(document.getElementById('input-hours').value) || 0;
        const rateType = document.getElementById('select-rate-type').value;
        if (hours > 0) {
            state.overtimes[state.selectedDate] = {
                type: 'hours',
                value: hours,
                rateType: rateType,
                note: note
            };
        }
    } else {
        const amount = parseFloat(document.getElementById('input-amount').value) || 0;
        if (amount > 0) {
            state.overtimes[state.selectedDate] = {
                type: 'amount',
                value: amount,
                note: note
            };
        }
    }

    saveToLocalStorage();
    renderCalendar();
    updateDetailCard();
    updateCalculationsTab();
    closeOvertimeDrawer();
}

function deleteOvertime(date) {
    if (state.overtimes[date]) {
        delete state.overtimes[date];
        saveToLocalStorage();
        renderCalendar();
        updateDetailCard();
        updateCalculationsTab();
    }
}

function cycleOvertimePreset() {
    // 0 -> 2 -> 3 -> 4.5 -> 7.5 -> 0 hours preset cycling
    const ot = state.overtimes[state.selectedDate];
    let nextHours = 2;
    let rateType = 'weekday';
    
    // Auto select holiday/weekend rate
    const d = new Date(state.selectedDate);
    if (HOLIDAYS[state.selectedDate] || d.getDay() === 0 || d.getDay() === 6) {
        rateType = 'holiday';
    }

    if (ot && ot.type === 'hours') {
        const curr = parseFloat(ot.value);
        if (curr === 2) nextHours = 3;
        else if (curr === 3) nextHours = 4.5;
        else if (curr === 4.5) nextHours = 7.5;
        else if (curr === 7.5) {
            deleteOvertime(state.selectedDate);
            return;
        }
    }

    state.overtimes[state.selectedDate] = {
        type: 'hours',
        value: nextHours,
        rateType: rateType,
        note: 'Hızlı mesai'
    };

    saveToLocalStorage();
    renderCalendar();
    updateDetailCard();
    updateCalculationsTab();
}

// 8. İkramiye Modalı Yönetimi
function openBonusModal() {
    const modal = document.getElementById('bonus-modal');
    const overlay = document.getElementById('bonus-modal-overlay');
    const monthKey = `${state.currentYear}-${String(state.currentMonth + 1).padStart(2, '0')}`;
    
    document.getElementById('lbl-bonus-month-title').innerText = `${MONTH_NAMES[state.currentMonth]} Ayı İkramiye Tutarı (₺)`;
    document.getElementById('input-bonus-amount').value = state.bonuses[monthKey] || '';
    
    modal.classList.add('active');
    overlay.classList.add('active');
}

function closeBonusModal() {
    document.getElementById('bonus-modal').classList.remove('active');
    document.getElementById('bonus-modal-overlay').classList.remove('active');
}

function saveBonus() {
    const val = parseFloat(document.getElementById('input-bonus-amount').value) || 0;
    const monthKey = `${state.currentYear}-${String(state.currentMonth + 1).padStart(2, '0')}`;
    
    if (val > 0) {
        state.bonuses[monthKey] = val;
    } else {
        delete state.bonuses[monthKey];
    }

    saveToLocalStorage();
    updateDetailCard();
    updateCalculationsTab();
    closeBonusModal();
}

// 8b. Maaş/Toplam Düzenleme Modalı Yönetimi
function openSalaryModal() {
    const modal = document.getElementById('salary-modal');
    const overlay = document.getElementById('salary-modal-overlay');
    const monthKey = `${state.currentYear}-${String(state.currentMonth + 1).padStart(2, '0')}`;
    
    document.getElementById('salary-modal-title').innerText = `${MONTH_NAMES[state.currentMonth]} Maaş Ayarları`;
    
    // Net Maaş override
    const baseSalaryOverride = state.monthlySalaries[monthKey];
    document.getElementById('input-net-salary-override').value = baseSalaryOverride !== undefined ? baseSalaryOverride : '';
    document.getElementById('input-net-salary-override').placeholder = `Varsayılan: ${state.settings.baseSalary} ₺`;
    
    // Manual total checkbox and input
    const manualVal = state.manualTotals[monthKey];
    const hasManual = manualVal !== undefined;
    document.getElementById('chk-manual-total').checked = hasManual;
    
    const manualInput = document.getElementById('input-manual-total-val');
    manualInput.value = hasManual ? manualVal : '';
    manualInput.disabled = !hasManual;
    
    // Show placeholder for manual total as current auto-calculated value if not enabled
    if (!hasManual) {
        const savedOverride = state.manualTotals[monthKey];
        delete state.manualTotals[monthKey];
        const stats = getMonthlyStats(state.currentYear, state.currentMonth);
        if (savedOverride !== undefined) state.manualTotals[monthKey] = savedOverride; // restore
        manualInput.placeholder = `Otomatik: ${stats.totalEarnings} ₺`;
    } else {
        manualInput.placeholder = `Örn: 54230`;
    }
    
    modal.classList.add('active');
    overlay.classList.add('active');
}

function closeSalaryModal() {
    document.getElementById('salary-modal').classList.remove('active');
    document.getElementById('salary-modal-overlay').classList.remove('active');
}

function saveSalaryOverride() {
    const monthKey = `${state.currentYear}-${String(state.currentMonth + 1).padStart(2, '0')}`;
    
    // Base salary override
    const salaryValRaw = document.getElementById('input-net-salary-override').value;
    if (salaryValRaw.trim() !== '') {
        state.monthlySalaries[monthKey] = parseFloat(salaryValRaw);
    } else {
        delete state.monthlySalaries[monthKey];
    }
    
    // Manual total override
    const hasManual = document.getElementById('chk-manual-total').checked;
    const totalValRaw = document.getElementById('input-manual-total-val').value;
    if (hasManual && totalValRaw.trim() !== '') {
        state.manualTotals[monthKey] = parseFloat(totalValRaw);
    } else {
        delete state.manualTotals[monthKey];
    }
    
    saveToLocalStorage();
    renderCalendar();
    updateDetailCard();
    updateCalculationsTab();
    closeSalaryModal();
}

// 9. Tab Değiştirme (Navigation Control)
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    
    document.getElementById(tabId).classList.remove('hidden');

    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('active');
        // Glow elementini kaldır
        const glow = btn.querySelector('.nav-active-glow');
        if (glow) glow.remove();
    });

    const activeBtn = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        // Glow elementini ekle
        const glow = document.createElement('div');
        glow.className = 'nav-active-glow';
        activeBtn.appendChild(glow);
    }

    // Her sekmenin kendi yenileme tetikleyicisi
    if (tabId === 'tab-calendar') {
        renderCalendar();
        updateDetailCard();
    } else if (tabId === 'tab-calculations') {
        updateCalculationsTab();
    } else if (tabId === 'tab-settings') {
        updateSettingsTab();
    }
}

// 10. CSV/Excel Dışa Aktarma (Export)
function exportMonthlyReportToCSV() {
    const stats = getMonthlyStats(state.currentYear, state.currentMonth);
    const monthName = MONTH_NAMES[state.currentMonth];
    
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; // BOM for Turkish character support in Excel
    csvContent += `MAAŞ VE MESAİ RAPORU - ${monthName} ${state.currentYear}\n`;
    csvContent += `Temel Net Maaş;${stats.baseSalary} TL\n`;
    csvContent += `Toplam Mesai Kazancı;${stats.totalOvertimePay} TL\n`;
    csvContent += `Toplam Mesai Süresi;${stats.totalOvertimeHours} Saat\n`;
    csvContent += `İkramiye/Ek Ödeme;${stats.bonus} TL\n`;
    csvContent += `TOPLAM HAK EDİŞ;${stats.totalEarnings} TL\n\n`;
    
    csvContent += "Tarih;Açıklama;Mesai Türü;Süre (Saat);Çarpan;Hak Ediş (TL)\n";
    
    const prefix = `${state.currentYear}-${String(state.currentMonth + 1).padStart(2, '0')}`;
    Object.keys(state.overtimes)
        .filter(date => date.startsWith(prefix))
        .sort()
        .forEach(date => {
            const ot = state.overtimes[date];
            const pay = calculateSingleOvertime(ot);
            const holidayName = HOLIDAYS[date] || '';
            const desc = ot.note || holidayName || 'Ek Mesai';
            const typeStr = ot.type === 'hours' ? 'Saat Bazlı' : 'Sabit Tutar';
            const duration = ot.type === 'hours' ? ot.value : '-';
            const rate = ot.type === 'hours' ? state.settings.rates[ot.rateType] : '-';
            
            csvContent += `${date};${desc};${typeStr};${duration};${rate};${pay}\n`;
        });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `maas_mesai_raporu_${state.currentYear}_${monthName.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 11. Ayarlar / Veri Aktarma & Sıfırlama İşlemleri
function exportFullDataJSON() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href",     dataStr);
    downloadAnchor.setAttribute("download", `maas_mesai_yedek_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}

function handleJSONImport(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        try {
            const importedState = JSON.parse(event.target.result);
            if (importedState.settings && importedState.overtimes) {
                state.settings = { ...DEFAULT_SETTINGS, ...importedState.settings };
                state.overtimes = importedState.overtimes;
                state.bonuses = importedState.bonuses || {};
                if (importedState.currentYear) state.currentYear = importedState.currentYear;
                if (importedState.currentMonth !== undefined) state.currentMonth = importedState.currentMonth;
                if (importedState.selectedDate) state.selectedDate = importedState.selectedDate;

                saveToLocalStorage();
                alert('Veriler başarıyla içe aktarıldı!');
                location.reload();
            } else {
                alert('Hata: Geçersiz yedek dosyası formatı!');
            }
        } catch (err) {
            alert('Dosya okunurken hata oluştu! JSON formatı düzgün olduğundan emin olun.');
        }
    };
    reader.readAsText(file);
}

function resetAllData() {
    if (confirm('Tüm mesai kayıtlarınız, ayarlarınız ve ikramiyeleriniz silinecektir. Emin misiniz?')) {
        localStorage.removeItem('salary_tracker_state');
        alert('Tüm veriler temizlendi, sayfa yenileniyor...');
        location.reload();
    }
}

// 12. Olay Dinleyicileri (Event Listeners)
document.addEventListener('DOMContentLoaded', () => {
    // Verileri yükle
    loadFromLocalStorage();

    // Mobil saati güncelle
    const timeEl = document.getElementById('mock-time');
    if (timeEl) {
        const updateMockTime = () => {
            const now = new Date();
            timeEl.innerText = now.toTimeString().slice(0, 5);
        };
        updateMockTime();
        setInterval(updateMockTime, 60000);
    }

    // Takvimi ve Kartları İlk Çizim
    renderCalendar();
    updateDetailCard();

    // Üst Navigasyon Ay ve Yıl Geçişleri
    document.getElementById('prev-month').addEventListener('click', () => {
        if (state.currentMonth === 0) {
            state.currentMonth = 11;
            state.currentYear--;
            document.getElementById('year-select').value = state.currentYear;
        } else {
            state.currentMonth--;
        }
        
        // Aylık geçişte seçilen günü ayın 1'i yapalım (seçilen günün o ayda kalması için)
        state.selectedDate = formatDateString(state.currentYear, state.currentMonth, 1);
        renderCalendar();
        updateDetailCard();
        saveToLocalStorage();
    });

    document.getElementById('next-month').addEventListener('click', () => {
        if (state.currentMonth === 11) {
            state.currentMonth = 0;
            state.currentYear++;
            document.getElementById('year-select').value = state.currentYear;
        } else {
            state.currentMonth++;
        }
        
        state.selectedDate = formatDateString(state.currentYear, state.currentMonth, 1);
        renderCalendar();
        updateDetailCard();
        saveToLocalStorage();
    });

    document.getElementById('year-select').addEventListener('change', (e) => {
        state.currentYear = parseInt(e.target.value);
        state.selectedDate = formatDateString(state.currentYear, state.currentMonth, 1);
        renderCalendar();
        updateDetailCard();
        saveToLocalStorage();
    });

    // Sekme Geçişleri Dinleyicileri
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.getAttribute('data-tab'));
        });
    });

    // Maaş Gizleme Düğmesi
    document.getElementById('toggle-salary-vis').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSalaryVisibility();
    });
    
    // İkramiye Modalı Düğmeleri
    document.getElementById('btn-edit-bonus').addEventListener('click', openBonusModal);
    document.getElementById('btn-close-bonus-modal').addEventListener('click', closeBonusModal);
    document.getElementById('btn-cancel-bonus-modal').addEventListener('click', closeBonusModal);
    document.getElementById('bonus-modal-overlay').addEventListener('click', closeBonusModal);
    document.getElementById('btn-save-bonus').addEventListener('click', saveBonus);

    // Kayıtlı Mesai Silme Düğmesi
    document.getElementById('btn-delete-current-overtime').addEventListener('click', () => {
        if (confirm('Seçili güne ait mesai kaydını silmek istiyor musunuz?')) {
            deleteOvertime(state.selectedDate);
        }
    });

    // Kayıtlı Mesai Döngü/Hızlı Ekleme
    document.getElementById('btn-cycle-overtime').addEventListener('click', cycleOvertimePreset);

    // Drawer / Alt Panel Düğmeleri
    document.getElementById('btn-floating-add').addEventListener('click', openOvertimeDrawer);
    document.getElementById('btn-close-drawer').addEventListener('click', closeOvertimeDrawer);
    document.getElementById('btn-cancel-drawer').addEventListener('click', closeOvertimeDrawer);
    document.getElementById('drawer-overlay').addEventListener('click', closeOvertimeDrawer);

    // Drawer Tür Değiştirme (Saat / Tutar)
    document.getElementById('type-hours').addEventListener('click', () => toggleFormPanel('hours'));
    document.getElementById('type-amount').addEventListener('click', () => toggleFormPanel('amount'));

    // Drawer Form Gönderimi
    document.getElementById('overtime-form').addEventListener('submit', saveOvertimeFromDrawer);

    // Saat İndirme/Artırma Düğmeleri (Stepper)
    const inputHours = document.getElementById('input-hours');
    document.getElementById('btn-hours-minus').addEventListener('click', () => {
        let val = parseFloat(inputHours.value) || 0;
        if (val > 0.5) {
            inputHours.value = val - 0.5;
        }
    });
    document.getElementById('btn-hours-plus').addEventListener('click', () => {
        let val = parseFloat(inputHours.value) || 0;
        if (val < 24) {
            inputHours.value = val + 0.5;
        }
    });

    // Tercihler Form Kaydı (Anında Kayıt ve Güncelleme)
    const inputsToWatch = [
        'input-base-salary',
        'input-monthly-hours',
        'input-hourly-rate-override',
        'rate-weekday',
        'rate-weekend',
        'rate-holiday',
        'rate-custom'
    ];

    inputsToWatch.forEach(id => {
        document.getElementById(id).addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            
            if (id === 'input-base-salary') {
                state.settings.baseSalary = val || 0;
            } else if (id === 'input-monthly-hours') {
                state.settings.monthlyHours = val || 225;
            } else if (id === 'input-hourly-rate-override') {
                state.settings.hourlyRateOverride = val || null;
            } else if (id === 'rate-weekday') {
                state.settings.rates.weekday = val || 1.5;
            } else if (id === 'rate-weekend') {
                state.settings.rates.weekend = val || 1.5;
            } else if (id === 'rate-holiday') {
                state.settings.rates.holiday = val || 2.0;
            } else if (id === 'rate-custom') {
                state.settings.rates.custom = val || 3.0;
            }
            
            saveToLocalStorage();
        });
    });

    // Tatilleri göster toggle
    document.getElementById('setting-show-holidays').addEventListener('change', (e) => {
        state.settings.showHolidays = e.target.checked;
        saveToLocalStorage();
        renderCalendar();
        updateDetailCard();
    });

    // CSV Rapor İndir
    document.getElementById('btn-export').addEventListener('click', exportMonthlyReportToCSV);

    // JSON Dışa Aktar
    document.getElementById('btn-export-data').addEventListener('click', exportFullDataJSON);
    
    // JSON İçe Aktar
    document.getElementById('btn-import-trigger').addEventListener('click', () => {
        document.getElementById('input-import-file').click();
    });
    document.getElementById('input-import-file').addEventListener('change', handleJSONImport);

    // Verileri Sıfırla
    document.getElementById('btn-reset-data').addEventListener('click', resetAllData);

    // Maaş ve Toplam Tutar Düzenleme Modalı Dinleyicileri
    document.getElementById('row-net-salary').addEventListener('click', openSalaryModal);
    document.getElementById('row-total-salary').addEventListener('click', openSalaryModal);
    document.getElementById('btn-close-salary-modal').addEventListener('click', closeSalaryModal);
    document.getElementById('btn-cancel-salary-modal').addEventListener('click', closeSalaryModal);
    document.getElementById('salary-modal-overlay').addEventListener('click', closeSalaryModal);
    document.getElementById('btn-save-salary-override').addEventListener('click', saveSalaryOverride);
    
    document.getElementById('chk-manual-total').addEventListener('change', (e) => {
        const manualInput = document.getElementById('input-manual-total-val');
        manualInput.disabled = !e.target.checked;
        if (e.target.checked) {
            manualInput.focus();
        }
    });
    
    // Mobil için visual fixes
    if (state.settings.salaryHidden) {
        document.getElementById('eye-open').classList.add('hidden');
        document.getElementById('eye-closed').classList.remove('hidden');
    }

    // Service Worker Kaydı (PWA Mobil Yükleme ve Çevrimdışı Çalışma)
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Service Worker başarıyla kaydedildi:', reg))
            .catch(err => console.error('Service Worker kaydı başarısız:', err));
    }
});
