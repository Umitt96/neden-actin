// --- NEDEN AÇTIN? CHROME EXTENSION FRONTEND LOGIC (CSP COMPLIANT) ---
const LABEL_CATEGORIES = [
    { slug: "game", name: "Oyun", color: "#c084fc" },
    { slug: "browser", name: "Tarayıcı", color: "#60a5fa" },
    { slug: "ai", name: "Yapay Zeka", color: "#34d399" },
    { slug: "dev", name: "Geliştirme", color: "#fbbf24" },
    { slug: "design", name: "Tasarım & 3D", color: "#fb7185" },
    { slug: "media", name: "Medya & Video", color: "#f472b6" },
    { slug: "social", name: "İletişim", color: "#22d3ee" },
    { slug: "productivity", name: "Üretkenlik & Not", color: "#a78bfa" },
    { slug: "education", name: "Eğitim", color: "#38bdf8" },
    { slug: "system", name: "Sistem & Araç", color: "#94a3b8" }
];

const DEFAULT_CATALOG = {
    "youtube.com": { name: "YouTube", cat: "Medya & Video", slug: "media" },
    "studio.youtube.com": { name: "YouTube Studio", cat: "Medya & Video", slug: "media" },
    "github.com": { name: "GitHub", cat: "Geliştirme", slug: "dev" },
    "reddit.com": { name: "Reddit", cat: "İletişim", slug: "social" },
    "twitch.tv": { name: "Twitch", cat: "Medya & Video", slug: "media" },
    "chatgpt.com": { name: "ChatGPT", cat: "Yapay Zeka", slug: "ai" },
    "claude.ai": { name: "Claude", cat: "Yapay Zeka", slug: "ai" },
    "gemini.google.com": { name: "Gemini", cat: "Yapay Zeka", slug: "ai" },
    "aistudio.google.com": { name: "Google AI Studio", cat: "Yapay Zeka", slug: "ai" },
    "easemate.ai": { name: "EaseMate AI", cat: "Yapay Zeka", slug: "ai" },
    "openmusic.ai": { name: "OpenMusic AI", cat: "Yapay Zeka", slug: "ai" },
    "elevenlabs.io": { name: "ElevenLabs", cat: "Yapay Zeka", slug: "ai" },
    "notion.so": { name: "Notion", cat: "Üretkenlik & Not", slug: "productivity" },
    "obsidian": { name: "Obsidian", cat: "Üretkenlik & Not", slug: "productivity" },
    "antigravity": { name: "Antigravity", cat: "Geliştirme", slug: "dev" },
    "twitter.com": { name: "X / Twitter", cat: "İletişim", slug: "social" },
    "x.com": { name: "X / Twitter", cat: "İletişim", slug: "social" },
    "linkedin.com": { name: "LinkedIn", cat: "İletişim", slug: "social" },
    "netflix.com": { name: "Netflix", cat: "Medya & Video", slug: "media" },
    "spotify.com": { name: "Spotify", cat: "Medya & Video", slug: "media" },
    "spotify": { name: "Spotify", cat: "Medya & Video", slug: "media" },
    "hdfilmcehennemi.nl": { name: "HDFilmCehennemi", cat: "Medya & Video", slug: "media" },
    "hdfilmcehennemiv6.com": { name: "HDFilmCehennemi", cat: "Medya & Video", slug: "media" },
    "dizilla.la": { name: "Dizilla", cat: "Medya & Video", slug: "media" },
    "diziyou.one": { name: "DiziYou", cat: "Medya & Video", slug: "media" },
    "tiktok.com": { name: "TikTok", cat: "Medya & Video", slug: "media" },
    "medium.com": { name: "Medium", cat: "Üretkenlik & Not", slug: "productivity" },
    "tr.pinterest.com": { name: "Pinterest", cat: "Tasarım & 3D", slug: "design" },
    "pinterest.com": { name: "Pinterest", cat: "Tasarım & 3D", slug: "design" },
    "figma": { name: "Figma", cat: "Tasarım & 3D", slug: "design" },
    "godotengine.org": { name: "Godot Engine", cat: "Geliştirme", slug: "dev" },
    "code": { name: "VS Code", cat: "Geliştirme", slug: "dev" },
    "aternos.org": { name: "Aternos", cat: "Oyun", slug: "game" },
    "minecraftsearch.com": { name: "Minecraft Search", cat: "Oyun", slug: "game" },
    "tlauncher.org": { name: "TLauncher", cat: "Oyun", slug: "game" },
    "tlauncher": { name: "TLauncher", cat: "Oyun", slug: "game" },
    "javaw": { name: "Minecraft / Java", cat: "Oyun", slug: "game" },
    "minecraft": { name: "Minecraft", cat: "Oyun", slug: "game" },
    "blender": { name: "Blender", cat: "Tasarım & 3D", slug: "design" },
    "capcut": { name: "CapCut", cat: "Medya & Video", slug: "media" },
    "oyunindir.vip": { name: "Oyun İndir VIP", cat: "Oyun", slug: "game" },
    "slowroads.io": { name: "Slow Roads", cat: "Oyun", slug: "game" },
    "itch.io": { name: "itch.io", cat: "Oyun", slug: "game" },
    "steam": { name: "Steam", cat: "Oyun", slug: "game" },
    "store.steampowered.com": { name: "Steam Mağaza", cat: "Oyun", slug: "game" },
    "google.com": { name: "Google Arama", cat: "Sistem & Araç", slug: "system" },
    "brave": { name: "Brave", cat: "Tarayıcı", slug: "browser" },
    "baba is you": { name: "Baba Is You", cat: "Oyun", slug: "game" },
    "shadows of doubt": { name: "Shadows of Doubt", cat: "Oyun", slug: "game" },
    "balatro": { name: "Balatro", cat: "Oyun", slug: "game" },
    "noita": { name: "Noita", cat: "Oyun", slug: "game" },
    "revhead": { name: "Revhead", cat: "Oyun", slug: "game" },
    "backpack hero": { name: "Backpack Hero", cat: "Oyun", slug: "game" },
    "excel": { name: "Excel", cat: "Üretkenlik & Not", slug: "productivity" },
    "winword": { name: "Word", cat: "Üretkenlik & Not", slug: "productivity" },
    "vlc": { name: "VLC Player", cat: "Medya & Video", slug: "media" }
};

// Silinen / Eski Masaüstü Oyunları (Kullanıcı talebiyle soluk gri veya gizlenebilir)
const LEGACY_GAMES = new Set([
    'balatro.exe', 'balatro',
    'revhead.exe', 'revhead',
    'noita.exe', 'noita',
    'baba is you.exe', 'baba is you',
    'shadows of doubt.exe', 'shadows of doubt',
    'backpack hero.exe', 'backpack hero'
]);

function isLegacyGame(rawName) {
    if (!rawName) return false;
    const clean = rawName.trim().toLowerCase();
    if (LEGACY_GAMES.has(clean)) return true;
    const noExt = clean.replace(/\.exe$/i, '');
    if (LEGACY_GAMES.has(noExt)) return true;
    return false;
}

let currentTab = 1;
let sessionSeconds = 0;
let isEditing = false;
let forestMode = 'daily';
let periodNavIndex = -1; // -1 = En son/güncel dönem; 0..n = geçmiş dönemler
let appScope = 'current'; // 'current' (Bu Oturum) veya 'all' (Tüm Oturumlar)
let legacyGamesMode = 'faded'; // 'faded' (soluk gri renkte) veya 'hide' (gizle)
let prevGoalsSort = 'newest'; // 'newest', 'oldest', 'duration'
let cachedStorage = null;
const expandedAppTrees = new Set(['brave.exe']);

// Sekme Değiştirme
function switchTab(tabNum) {
    currentTab = tabNum;
    document.querySelectorAll('.tab-btn').forEach((btn, idx) => {
        btn.classList.toggle('active', idx + 1 === tabNum);
    });
    document.querySelectorAll('.tab-content').forEach((sec, idx) => {
        sec.classList.toggle('active', idx + 1 === tabNum);
    });
    renderAll();
}

// Süre Formatları
function formatSmartTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${h} sa ${m} dk ${s} sn`;
    if (m > 0) return `${m} dk ${s} sn`;
    return `${s} sn`;
}

function formatSimpleDuration(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    if (h > 0) return `${h} sa ${m} dk`;
    return `${m} dk`;
}

function formatDisplayDuration(sec) {
    if (!sec || sec < 60) {
        return `${Math.max(1, Math.round(sec || 0))} sn`;
    }
    return formatSimpleDuration(sec);
}

// Doğal Göreceli Tarih Formatı
function formatRelativeDate(dtStr) {
    if (!dtStr) return '';
    try {
        const dt = new Date(dtStr);
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        const timePart = `${pad(dt.getHours())}:${pad(dt.getMinutes())}`;

        const dDate = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());
        const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const diffDays = Math.round((nowDate - dDate) / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return `Bugün ${timePart}`;
        if (diffDays === 1) return `Dün ${timePart}`;
        if (diffDays === 2) return `Önceki gün ${timePart}`;
        return `${pad(dt.getDate())}.${pad(dt.getMonth() + 1)} ${timePart}`;
    } catch(e) {
        return dtStr;
    }
}

// Vurgu Renk Paletleri (Kırmızı, Turuncu, Mavi Monokrom Tonları)
const ACCENT_SHADES = {
    red: ['#4c0519', '#881337', '#be123c', '#e11d48', '#fda4af'],
    orange: ['#431407', '#7c2d12', '#c2410c', '#f97316', '#fed7aa'],
    blue: ['#0f172a', '#1e3a8a', '#1d4ed8', '#3b82f6', '#bfdbfe']
};

let currentAccent = 'red';

// Vurgu Rengi Seçimi
async function selectAccent(accent) {
    currentAccent = (accent === 'orange' || accent === 'blue') ? accent : 'red';
    document.documentElement.setAttribute('data-accent', currentAccent);

    const redBtn = document.getElementById('accentRed');
    const orangeBtn = document.getElementById('accentOrange');
    const blueBtn = document.getElementById('accentBlue');
    if (redBtn) redBtn.classList.toggle('active', currentAccent === 'red');
    if (orangeBtn) orangeBtn.classList.toggle('active', currentAccent === 'orange');
    if (blueBtn) blueBtn.classList.toggle('active', currentAccent === 'blue');

    await chrome.storage.local.set({ accent_color: currentAccent });
    renderForestChart();
}

// Forest Tarzı Aktif Dönem Listesi & Geçerli Periyot Tespiti
function getActivePeriods(sessions, mode) {
    const pad = (n) => String(n).padStart(2, '0');
    if (!sessions || sessions.length === 0) return { list: [], currentIndex: -1, currentKey: null, label: 'Veri Yok' };

    const now = new Date();
    const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

    if (mode === 'daily') {
        const datesSet = new Set(sessions.map(s => s.date).filter(Boolean));
        datesSet.add(todayStr);
        const dates = [...datesSet].sort();
        if (dates.length === 0) return { list: [], currentIndex: -1, currentKey: null, label: 'Veri Yok' };
        
        const todayIdx = dates.indexOf(todayStr);
        let idx = (periodNavIndex === -1 || periodNavIndex >= dates.length) ? (todayIdx !== -1 ? todayIdx : dates.length - 1) : Math.max(0, periodNavIndex);
        const selDate = dates[idx];
        const [y, m, d] = selDate.split('-').map(Number);
        const monthNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
        const isToday = (selDate === todayStr);
        const label = isToday ? `Bugün (${d} ${monthNames[m - 1]})` : `${d} ${monthNames[m - 1]} ${y}`;
        return { list: dates, currentIndex: idx, currentKey: selDate, label };

    } else if (mode === 'weekly') {
        function getMonDate(dStr) {
            const dt = new Date(dStr);
            const day = dt.getDay();
            const diff = (day === 0 ? -6 : 1) - day;
            const mon = new Date(dt);
            mon.setDate(dt.getDate() + diff);
            return `${mon.getFullYear()}-${pad(mon.getMonth()+1)}-${pad(mon.getDate())}`;
        }

        const curMon = getMonDate(todayStr);
        const weeksSet = new Set(sessions.map(s => getMonDate(s.date || s.start_time)).filter(Boolean));
        weeksSet.add(curMon);
        const weeks = [...weeksSet].sort();
        if (weeks.length === 0) return { list: [], currentIndex: -1, currentKey: null, label: 'Veri Yok' };

        const curMonIdx = weeks.indexOf(curMon);
        let idx = (periodNavIndex === -1 || periodNavIndex >= weeks.length) ? (curMonIdx !== -1 ? curMonIdx : weeks.length - 1) : Math.max(0, periodNavIndex);
        const selMon = weeks[idx];
        const mDate = new Date(selMon);
        const sunDate = new Date(mDate);
        sunDate.setDate(mDate.getDate() + 6);
        const monthNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
        const isCurWeek = (selMon === curMon);
        const weekRangeStr = (mDate.getMonth() === sunDate.getMonth())
            ? `${mDate.getDate()} - ${sunDate.getDate()} ${monthNames[sunDate.getMonth()]}`
            : `${mDate.getDate()} ${monthNames[mDate.getMonth()]} - ${sunDate.getDate()} ${monthNames[sunDate.getMonth()]}`;
        const label = weekRangeStr;
        return { list: weeks, currentIndex: idx, currentKey: selMon, label };

    } else if (mode === 'monthly') {
        const curYM = todayStr.slice(0, 7);
        const monthsSet = new Set(sessions.map(s => (s.date || '').slice(0, 7)).filter(Boolean));
        monthsSet.add(curYM);
        const months = [...monthsSet].sort();
        if (months.length === 0) return { list: [], currentIndex: -1, currentKey: null, label: 'Veri Yok' };

        const curYMIdx = months.indexOf(curYM);
        let idx = (periodNavIndex === -1 || periodNavIndex >= months.length) ? (curYMIdx !== -1 ? curYMIdx : months.length - 1) : Math.max(0, periodNavIndex);
        const selYM = months[idx];
        const [y, m] = selYM.split('-').map(Number);
        const monthNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
        const isCurMonth = (selYM === curYM);
        const label = isCurMonth ? `Bu Ay (${monthNames[m - 1]} ${y})` : `${monthNames[m - 1]} ${y}`;
        return { list: months, currentIndex: idx, currentKey: selYM, label };

    } else { // yearly
        const curYear = todayStr.slice(0, 4);
        const yearsSet = new Set(sessions.map(s => (s.date || '').slice(0, 4)).filter(Boolean));
        yearsSet.add(curYear);
        const years = [...yearsSet].sort();
        if (years.length === 0) return { list: [], currentIndex: -1, currentKey: null, label: 'Veri Yok' };

        const curYearIdx = years.indexOf(curYear);
        let idx = (periodNavIndex === -1 || periodNavIndex >= years.length) ? (curYearIdx !== -1 ? curYearIdx : years.length - 1) : Math.max(0, periodNavIndex);
        const selYear = years[idx];
        const isCurYear = (selYear === curYear);
        const label = isCurYear ? `Bu Yıl (${selYear})` : `${selYear}`;
        return { list: years, currentIndex: idx, currentKey: selYear, label };
    }
}

// Döneme Göre Oturumları Filtrele (Seçili Tarih / Hafta / Ay / Yıl Sınırları)
function getFilteredSessions(sessions, mode) {
    if (!sessions || sessions.length === 0) return [];
    const info = getActivePeriods(sessions, mode);
    if (!info.currentKey) return [];

    if (mode === 'daily') {
        return sessions.filter(s => s.date === info.currentKey);
    } else if (mode === 'weekly') {
        const monDate = new Date(info.currentKey);
        const sunDate = new Date(monDate);
        sunDate.setDate(monDate.getDate() + 6);
        const pad = n => String(n).padStart(2, '0');
        const monStr = `${monDate.getFullYear()}-${pad(monDate.getMonth()+1)}-${pad(monDate.getDate())}`;
        const sunStr = `${sunDate.getFullYear()}-${pad(sunDate.getMonth()+1)}-${pad(sunDate.getDate())}`;
        return sessions.filter(s => {
            const sDate = s.date || (s.start_time ? s.start_time.slice(0, 10) : '');
            return sDate >= monStr && sDate <= sunStr;
        });
    } else if (mode === 'monthly') {
        return sessions.filter(s => (s.date || '').startsWith(info.currentKey));
    } else { // yearly
        return sessions.filter(s => (s.date || '').startsWith(info.currentKey));
    }
}

// Tema Seçimi (Koyu & Açık Krem)
async function selectTheme(themeId) {
    const theme = (themeId === 'light' || themeId === 'doodle' || themeId === 'forest') ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    
    const boxDark = document.getElementById('boxDark');
    const boxLight = document.getElementById('boxLight');
    if (boxDark) boxDark.classList.toggle('active', theme === 'dark');
    if (boxLight) boxLight.classList.toggle('active', theme === 'light');

    await chrome.storage.local.set({ active_theme: theme });
    renderForestChart();
}

function setAppScope(scope) {
    appScope = scope;
    document.getElementById('scopeBtnCurrent').classList.toggle('active', scope === 'current');
    document.getElementById('scopeBtnAll').classList.toggle('active', scope === 'all');
    document.getElementById('appsScopeSubtitle').innerText = scope === 'current'
        ? 'Bu oturumda en çok kullanılan 10 uygulama'
        : 'Tüm geçmiş boyunca en çok kullanılan 10 uygulama (5 dk üzeri)';
    renderAppsList();
}

function resolveApp(rawName, customMap, customNames) {
    if (!rawName) return { name: 'Bilinmeyen', category: 'Üretkenlik & Not', cat_slug: 'productivity' };
    let clean = rawName.replace(/\.exe$/i, '').trim().toLowerCase();
    const rawLower = rawName.trim().toLowerCase();

    // 1. Özel İsim (Custom Name) Önceliği
    let displayName = (customNames && (customNames[clean] || customNames[rawLower])) || null;
    if (!displayName) {
        displayName = DEFAULT_CATALOG[clean]?.name || DEFAULT_CATALOG[rawLower]?.name || rawName.replace(/\.exe$/i, '');
    }

    if (customMap && (customMap[clean] || customMap[rawLower])) {
        const cat = customMap[clean] || customMap[rawLower];
        const found = LABEL_CATEGORIES.find(c => c.name === cat);
        return {
            name: displayName,
            category: cat,
            cat_slug: found ? found.slug : 'productivity'
        };
    }

    if (DEFAULT_CATALOG[clean]) {
        const item = DEFAULT_CATALOG[clean];
        return { name: displayName, category: item.cat, cat_slug: item.slug };
    }
    if (DEFAULT_CATALOG[rawLower]) {
        const item = DEFAULT_CATALOG[rawLower];
        return { name: displayName, category: item.cat, cat_slug: item.slug };
    }

    if (clean.includes('gemini') || clean.includes('claude') || clean.includes('chatgpt') || clean.includes('.ai')) {
        return { name: displayName, category: 'Yapay Zeka', cat_slug: 'ai' };
    }
    if (clean.includes('game') || clean.includes('steam') || clean.includes('minecraft') || clean.includes('itch.io') || clean.includes('oyun')) {
        return { name: displayName, category: 'Oyun', cat_slug: 'game' };
    }
    if (clean.includes('video') || clean.includes('tube') || clean.includes('music') || clean.includes('film') || clean.includes('dizi') || clean.includes('tv')) {
        return { name: displayName, category: 'Medya & Video', cat_slug: 'media' };
    }
    if (clean.includes('code') || clean.includes('dev') || clean.includes('github') || clean.includes('godot')) {
        return { name: displayName, category: 'Geliştirme', cat_slug: 'dev' };
    }
    if (clean.includes('pinterest') || clean.includes('figma') || clean.includes('blender')) {
        return { name: displayName, category: 'Tasarım & 3D', cat_slug: 'design' };
    }

    return { name: displayName, category: 'Üretkenlik & Not', cat_slug: 'productivity' };
}

function renderGoalLocked(goalText, sessionNum) {
    if (isEditing) return;
    document.getElementById('intentForm').style.display = 'none';
    const displayBox = document.getElementById('goalDisplayBox');
    document.getElementById('goalCurrentText').innerText = goalText;
    
    const subBadge = document.getElementById('subSessionBadge');
    if (sessionNum > 1) {
        subBadge.innerText = `${sessionNum}. Oturum`;
        subBadge.style.display = 'inline-block';
    } else {
        subBadge.style.display = 'none';
    }

    displayBox.classList.add('show');
    document.getElementById('newSessionPrompt').classList.add('show');
    document.getElementById('feedbackMessage').classList.add('show');
}

function enableGoalEdit() {
    isEditing = true;
    const currentGoal = document.getElementById('goalCurrentText').innerText;
    document.getElementById('goalDisplayBox').classList.remove('show');
    document.getElementById('newSessionPrompt').classList.remove('show');

    const form = document.getElementById('intentForm');
    const input = document.getElementById('goalInput');
    const btn = document.getElementById('submitBtn');

    form.style.display = 'flex';
    input.value = currentGoal;
    input.focus();
    btn.innerText = "Hedefi Güncelle";
}

// Yeni Oturum Başlat (Background üzerinden güvenli çağrı)
async function promptNewSubSession() {
    const currentGoal = document.getElementById('goalCurrentText').innerText;
    const confirmMsg = `Mevcut "${currentGoal}" oturumunuzu tamamlayıp yeni bir amaçla yeni bir oturum başlatmak istiyor musunuz?`;
    if (confirm(confirmMsg)) {
        chrome.runtime.sendMessage({ action: 'startNewSession' }, (res) => {
            isEditing = false;
            sessionSeconds = 0;
            document.getElementById('valSessionTime').innerText = "0 sn";
            document.getElementById('goalDisplayBox').classList.remove('show');
            document.getElementById('newSessionPrompt').classList.remove('show');

            const form = document.getElementById('intentForm');
            const input = document.getElementById('goalInput');
            const btn = document.getElementById('submitBtn');

            form.style.display = 'flex';
            input.value = '';
            input.placeholder = 'Yeni oturum amacınızı yazın...';
            input.focus();
            btn.innerText = 'Amacımı Onayla';
            renderAll();
        });
    }
}

// Tüm Görsel ve İstatistik Arayüzünü Render Et
async function renderAll() {
    cachedStorage = await chrome.storage.local.get(['sessions', 'active_theme', 'accent_color', 'custom_app_labels', 'custom_app_names']);
    let sessions = cachedStorage.sessions || [];

    // 'sil' oturumu temizliği (6 sa 27 dk'lık tekil kayıt)
    if (sessions.some(s => s.id === '20261106_182219' || (s.date === '2026-11-06' && s.goal === 'sil'))) {
        sessions = sessions.filter(s => !(s.id === '20261106_182219' || (s.date === '2026-11-06' && s.goal === 'sil')));
        await chrome.storage.local.set({ sessions });
        cachedStorage.sessions = sessions;
    }

    const customLabels = cachedStorage.custom_app_labels || {};
    const customNames = cachedStorage.custom_app_names || {};
    
    // Tema Doğrula
    let theme = cachedStorage.active_theme || 'dark';
    if (theme === 'light' || theme === 'doodle' || theme === 'forest') theme = 'light';
    else theme = 'dark';

    document.documentElement.setAttribute('data-theme', theme);
    const boxDark = document.getElementById('boxDark');
    const boxLight = document.getElementById('boxLight');
    if (boxDark) boxDark.classList.toggle('active', theme === 'dark');
    if (boxLight) boxLight.classList.toggle('active', theme === 'light');

    // Vurgu Rengi Doğrula
    let accent = cachedStorage.accent_color || 'red';
    currentAccent = (accent === 'orange' || accent === 'blue') ? accent : 'red';
    document.documentElement.setAttribute('data-accent', currentAccent);
    const redBtn = document.getElementById('accentRed');
    const orangeBtn = document.getElementById('accentOrange');
    const blueBtn = document.getElementById('accentBlue');
    if (redBtn) redBtn.classList.toggle('active', currentAccent === 'red');
    if (orangeBtn) orangeBtn.classList.toggle('active', currentAccent === 'orange');
    if (blueBtn) blueBtn.classList.toggle('active', currentAccent === 'blue');

    if (sessions.length === 0) {
        chrome.runtime.sendMessage({ action: 'ensureActiveSession' }, () => {
            chrome.storage.local.get(['sessions']).then(data => {
                cachedStorage.sessions = data.sessions || [];
                renderAll();
            });
        });
        return;
    }

    const current = sessions[sessions.length - 1];
    const currentSessionNum = current.session_number || (sessions.filter(s => s.date === current.date).indexOf(current) + 1);

    // Aktif Oturum Süresi & Başlangıcı
    sessionSeconds = current.duration_seconds || 0;
    document.getElementById('valSessionTime').innerText = formatSmartTime(sessionSeconds);

    if (current.start_time) {
        const d = new Date(current.start_time);
        document.getElementById('valStartTime').innerText = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    if (current.goal_locked && current.goal && !isEditing) {
        renderGoalLocked(current.goal, currentSessionNum);
    } else if (!isEditing) {
        document.getElementById('intentForm').style.display = 'flex';
        document.getElementById('goalDisplayBox').classList.remove('show');
        document.getElementById('newSessionPrompt').classList.remove('show');
    }

    // Önceki Açılışlar (Doğal Göreceli Tarih & Dinamik Rozet - Son 5 Kayıt)
    const prevWrap = document.getElementById('prevGoalsWrap');
    const prevList = document.getElementById('prevGoalsList');
    const prevGoals = [];
    for (let i = sessions.length - 2; i >= 0 && prevGoals.length < 5; i--) {
        const s = sessions[i];
        if (s.goal && s.goal.trim()) {
            const relDate = formatRelativeDate(s.start_time);
            const sNum = s.session_number || (sessions.filter(item => item.date === s.date).indexOf(s) + 1);
            prevGoals.push({
                goal: s.goal,
                date_fmt: relDate,
                seconds: s.duration_seconds || 0,
                session_num: sNum
            });
        }
    }

    if (prevGoals.length > 0) {
        prevWrap.style.display = 'block';
        prevList.innerHTML = prevGoals.map(item => `
            <div class="prev-item">
                <div class="prev-meta">
                    <div class="prev-goal-text">${item.goal}</div>
                    <div class="prev-sub-meta">
                        <span>${item.date_fmt}</span>
                        ${item.session_num > 1 ? `<span class="sub-badge">${item.session_num}. Oturum</span>` : ''}
                    </div>
                </div>
                <div class="prev-duration">${formatDisplayDuration(item.seconds)}</div>
            </div>
        `).join('');
    } else {
        prevWrap.style.display = 'none';
    }

    // İstatistik Kartları
    const totalSessions = sessions.length;
    const totalSeconds = sessions.reduce((acc, s) => acc + (s.duration_seconds || 0), 0);
    const avgSeconds = totalSessions > 0 ? Math.floor(totalSeconds / totalSessions) : 0;
    const longestSeconds = sessions.reduce((max, s) => Math.max(max, s.duration_seconds || 0), 0);

    document.getElementById('statTotalSessions').innerText = totalSessions;
    document.getElementById('statTotalHours').innerText = formatSimpleDuration(totalSeconds);
    document.getElementById('statAvgSession').innerText = formatSimpleDuration(avgSeconds);
    document.getElementById('statLongestSession').innerText = formatSimpleDuration(longestSeconds);

    renderAppsList();
    renderForestChart();
}

// Uygulamalar ve Siteler Listesi (En Çok Kullanılan 10 Uygulama - Gerçek & İsabetli Veri)
function renderAppsList() {
    if (!cachedStorage) return;
    const sessions = cachedStorage.sessions || [];
    const customLabels = cachedStorage.custom_app_labels || {};
    const customNames = cachedStorage.custom_app_names || {};
    const appsList = document.getElementById('appsList');

    let targetAppsMap = {};
    const minSec = (appScope === 'all') ? 300 : 0; // Tüm Oturumlarda 5 dk altındakileri ele

    if (appScope === 'current') {
        const current = sessions.length > 0 ? sessions[sessions.length - 1] : null;
        if (current && current.apps) {
            targetAppsMap = current.apps;
        }
    } else {
        for (const s of sessions) {
            for (const [app, sec] of Object.entries(s.apps || {})) {
                targetAppsMap[app] = (targetAppsMap[app] || 0) + sec;
            }
        }
    }

    let standaloneApps = [];

    for (const [raw, sec] of Object.entries(targetAppsMap)) {
        if (!raw || sec <= 0) continue;
        if (sec < minSec) continue;

        const legacy = isLegacyGame(raw);
        if (legacy && legacyGamesMode === 'hide') {
            continue; // Silinen oyunları gizle modu aktifse listeye alma
        }

        const clean = raw.replace(/\.exe$/i, '').trim().toLowerCase();
        // Brave konteynerinin kendisi yerine doğrudan içindeki siteleri gösteriyoruz
        if (clean === 'brave') continue;

        const resolved = resolveApp(raw, customLabels, customNames);
        standaloneApps.push({
            raw,
            sec,
            name: resolved.name,
            category: resolved.category,
            cat_slug: resolved.cat_slug,
            is_legacy: legacy
        });
    }

    // Sıralama: En çok kullanılan en üstte
    standaloneApps.sort((a, b) => b.sec - a.sec);

    // KULLANILAN UYGULAMALARDA EN FAZLA 10 TANE GÖSTER
    const finalGroups = standaloneApps.slice(0, 10);

    if (finalGroups.length === 0) {
        appsList.innerHTML = `<div class="empty-state">${appScope === 'current' ? 'Bu oturumda henüz kaydedilmiş kullanım bulunmuyor' : '5 dakikanın üzerinde kayıtlı kullanım bulunmuyor'}</div>`;
        return;
    }

    const maxSec = finalGroups[0].sec || 1;
    appsList.innerHTML = finalGroups.map((app, idx) => {
        const pct = Math.max(8, Math.round((app.sec / maxSec) * 100));
        const rowClass = app.is_legacy ? 'app-row legacy-game' : 'app-row';
        const legacyBadge = app.is_legacy ? '<span class="legacy-tag">Eski Kayıt</span>' : '';
        return `
            <div class="${rowClass}">
                <div class="app-meta">
                    <span class="app-rank">#${idx + 1}</span>
                    <span class="app-name">${app.name}</span>
                    <span class="notion-pill pill-${app.cat_slug}">${app.category}</span>
                    ${legacyBadge}
                </div>
                <div class="app-bar-wrap">
                    <div class="app-bar-fill" style="width: ${pct}%"></div>
                </div>
                <div class="app-time">${formatDisplayDuration(app.sec)}</div>
            </div>
        `;
    }).join('');
}

function toggleLegacyGames() {
    legacyGamesMode = (legacyGamesMode === 'faded') ? 'hide' : 'faded';
    const btn = document.getElementById('btnToggleLegacy');
    if (btn) {
        if (legacyGamesMode === 'faded') {
            btn.innerText = '🗑️ Silinenleri Gizle';
            btn.title = 'Silinen masaüstü oyunlarını gizle';
            btn.classList.remove('hide-games');
        } else {
            btn.innerText = '👁️ Silinenleri Göster';
            btn.title = 'Silinen masaüstü oyunlarını soluk göster';
            btn.classList.add('hide-games');
        }
    }
    renderAppsList();
}

function setForestMode(mode) {
    forestMode = mode;
    periodNavIndex = -1; // Her dönem değişiminde daima güncel döneme (Bugün, Bu Hafta, Bu Ay, Bu Yıl) dön
    document.querySelectorAll('.forest-nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-mode') === mode);
    });
    renderForestChart();
}

const MONTH_NAMES_SHORT = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const MONTH_NAMES_FULL = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

function renderForestChart() {
    if (!cachedStorage) return;
    const sessions = cachedStorage.sessions || [];
    const svg = document.getElementById('forestSvg');
    const wrap = document.getElementById('chartWrap');
    if (!svg || !wrap) return;

    const pad = (n) => String(n).padStart(2, '0');
    const activePeriodInfo = getActivePeriods(sessions, forestMode);
    periodNavIndex = activePeriodInfo.currentIndex;

    // Forest Tarzı < Dönem > Butonları ve Etiketini Güncelle
    const btnPrev = document.getElementById('btnPrevPeriod');
    const btnNext = document.getElementById('btnNextPeriod');
    const lblPeriod = document.getElementById('periodDisplayLabel');
    if (lblPeriod) lblPeriod.innerText = activePeriodInfo.label;
    if (btnPrev) btnPrev.disabled = (activePeriodInfo.currentIndex <= 0);
    if (btnNext) btnNext.disabled = (activePeriodInfo.currentIndex >= activePeriodInfo.list.length - 1);

    let chartData = [];
    let summaryText = '';

    if (forestMode === 'daily') {
        // Seçili Günün 24 Saatlik Dağılımı (00:00 - 23:00)
        const targetDateStr = activePeriodInfo.currentKey;
        const daySessions = sessions.filter(s => s.date === targetDateStr);

        const hourGroups = [];
        for (let h = 0; h < 24; h++) {
            const hNext = (h + 1) % 24;
            hourGroups.push({
                label: `Saat ${pad(h)}:00 - ${pad(hNext)}:00`,
                short: (h % 3 === 0 || h === 23) ? pad(h) : '',
                p_sec: 0,
                s_sec: 0
            });
        }

        for (const s of daySessions) {
            if (!s.start_time || !s.duration_seconds) continue;
            const dt = new Date(s.start_time);
            let currH = dt.getHours();
            let remainingSec = s.duration_seconds;
            const isSub = (s.session_number > 1 || s.is_sub_session);

            while (remainingSec > 0) {
                const secInHour = Math.min(remainingSec, 3600);
                const bucket = hourGroups[currH % 24];
                if (bucket) {
                    if (isSub) bucket.s_sec += secInHour;
                    else bucket.p_sec += secInHour;
                }
                remainingSec -= secInHour;
                currH++;
            }
        }

        chartData = hourGroups.map(g => ({
            ...g,
            pHours: +(g.p_sec / 3600).toFixed(2),
            sHours: +(g.s_sec / 3600).toFixed(2),
            totHours: +((g.p_sec + g.s_sec) / 3600).toFixed(2)
        }));

        const totalHours = chartData.reduce((acc, d) => acc + d.totHours, 0);
        summaryText = `Günlük Toplam (${activePeriodInfo.label}): ${totalHours.toFixed(1)} Saat`;

    } else if (forestMode === 'weekly') {
        // Seçili Haftanın Pazartesi - Pazar (7 Gün) Dağılımı
        const monday = new Date(activePeriodInfo.currentKey);
        const dayNames = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
        const shortNames = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
        const weekGroups = [];

        for (let i = 0; i < 7; i++) {
            const curDay = new Date(monday);
            curDay.setDate(monday.getDate() + i);
            const dStr = `${curDay.getFullYear()}-${pad(curDay.getMonth() + 1)}-${pad(curDay.getDate())}`;
            const displayDate = `${pad(curDay.getDate())}.${pad(curDay.getMonth() + 1)}`;
            weekGroups.push({
                dateStr: dStr,
                label: `${dayNames[i]} (${displayDate})`,
                short: shortNames[i],
                p_sec: 0,
                s_sec: 0
            });
        }

        for (const s of sessions) {
            const sDate = s.date || (s.start_time ? s.start_time.slice(0, 10) : '');
            const match = weekGroups.find(g => g.dateStr === sDate);
            if (match) {
                const isSub = (s.session_number > 1 || s.is_sub_session);
                if (isSub) match.s_sec += (s.duration_seconds || 0);
                else match.p_sec += (s.duration_seconds || 0);
            }
        }

        chartData = weekGroups.map(g => ({
            ...g,
            pHours: +(g.p_sec / 3600).toFixed(2),
            sHours: +(g.s_sec / 3600).toFixed(2),
            totHours: +((g.p_sec + g.s_sec) / 3600).toFixed(2)
        }));

        const totalHours = chartData.reduce((acc, d) => acc + d.totHours, 0);
        summaryText = `Haftalık Toplam (${activePeriodInfo.label}): ${totalHours.toFixed(1)} Saat`;

    } else if (forestMode === 'monthly') {
        // Seçili Ayın 1'inden 30/31'ine Kadar Dağılımı
        const curYM = activePeriodInfo.currentKey;
        const [targetYear, targetMonth] = curYM.split('-').map(Number);
        const daysInMonth = new Date(targetYear, targetMonth, 0).getDate();
        const monthGroups = [];

        for (let d = 1; d <= daysInMonth; d++) {
            const dStr = `${targetYear}-${pad(targetMonth)}-${pad(d)}`;
            const isMilestone = (d === 1 || d === 5 || d === 10 || d === 15 || d === 20 || d === 25 || d === daysInMonth);
            monthGroups.push({
                dateStr: dStr,
                label: `${d} ${MONTH_NAMES_FULL[targetMonth - 1]} ${targetYear}`,
                short: isMilestone ? String(d) : '',
                p_sec: 0,
                s_sec: 0
            });
        }

        for (const s of sessions) {
            const sDate = s.date || (s.start_time ? s.start_time.slice(0, 10) : '');
            const match = monthGroups.find(g => g.dateStr === sDate);
            if (match) {
                const isSub = (s.session_number > 1 || s.is_sub_session);
                if (isSub) match.s_sec += (s.duration_seconds || 0);
                else match.p_sec += (s.duration_seconds || 0);
            }
        }

        chartData = monthGroups.map(g => ({
            ...g,
            pHours: +(g.p_sec / 3600).toFixed(2),
            sHours: +(g.s_sec / 3600).toFixed(2),
            totHours: +((g.p_sec + g.s_sec) / 3600).toFixed(2)
        }));

        const totalHours = chartData.reduce((acc, d) => acc + d.totHours, 0);
        summaryText = `Aylık Toplam (${activePeriodInfo.label}): ${totalHours.toFixed(1)} Saat`;

    } else { // yearly
        // Seçili Yılın 12 Ay (Ocak - Aralık) Dağılımı
        const targetYear = activePeriodInfo.currentKey;
        const yearGroups = [];
        for (let m = 0; m < 12; m++) {
            yearGroups.push({
                monthPrefix: `${targetYear}-${pad(m + 1)}`,
                label: `${MONTH_NAMES_FULL[m]} ${targetYear}`,
                short: MONTH_NAMES_SHORT[m],
                p_sec: 0,
                s_sec: 0
            });
        }

        for (const s of sessions) {
            const sDate = s.date || (s.start_time ? s.start_time.slice(0, 10) : '');
            const match = yearGroups.find(g => sDate.startsWith(g.monthPrefix));
            if (match) {
                const isSub = (s.session_number > 1 || s.is_sub_session);
                if (isSub) match.s_sec += (s.duration_seconds || 0);
                else match.p_sec += (s.duration_seconds || 0);
            }
        }

        chartData = yearGroups.map(g => ({
            ...g,
            pHours: +(g.p_sec / 3600).toFixed(2),
            sHours: +(g.s_sec / 3600).toFixed(2),
            totHours: +((g.p_sec + g.s_sec) / 3600).toFixed(2)
        }));

        const totalHours = chartData.reduce((acc, d) => acc + d.totHours, 0);
        summaryText = `Yıllık Toplam (${targetYear}): ${totalHours.toFixed(1)} Saat`;
    }

    const summaryEl = document.getElementById('forestRangeSummary');
    if (summaryEl) summaryEl.innerText = summaryText;

    const totalPeriodSum = chartData.reduce((acc, d) => acc + d.totHours, 0);
    if (totalPeriodSum === 0) {
        svg.innerHTML = `<text x="50%" y="50%" fill="currentColor" opacity="0.6" text-anchor="middle" font-size="14">Seçili dönemde veri bulunmuyor</text>`;
        const filteredSessions = getFilteredSessions(sessions, forestMode);
        renderCategoryDonutChart(filteredSessions);
        renderPeakEnergyStrip(filteredSessions);
        return;
    }

    const width = wrap.clientWidth || 780;
    const height = 300;
    const padding = { top: 25, right: 25, bottom: 40, left: 45 };

    const maxHours = Math.max(0.5, ...chartData.map(d => d.totHours * 1.25));
    const chartW = width - padding.left - padding.right;
    const chartH = height - padding.top - padding.bottom;

    let html = '';
    const gridLines = 4;
    for (let i = 0; i <= gridLines; i++) {
        const yVal = (maxHours / gridLines) * i;
        const yPos = padding.top + chartH - (i / gridLines) * chartH;
        html += `
            <line class="grid-line" x1="${padding.left}" y1="${yPos}" x2="${width - padding.right}" y2="${yPos}" />
            <text class="grid-text" x="${padding.left - 8}" y="${yPos + 3}">${yVal.toFixed(1)} sa</text>
        `;
    }

    const barCount = chartData.length;
    const barSlot = chartW / barCount;
    const barWidth = Math.min(36, Math.max(6, barSlot * 0.65));

    chartData.forEach((item, idx) => {
        const x = padding.left + (idx * barSlot) + (barSlot - barWidth) / 2;
        const primaryH = (item.pHours / maxHours) * chartH;
        const subH = (item.sHours / maxHours) * chartH;
        const primaryY = padding.top + chartH - primaryH;
        const subY = primaryY - subH;

        html += `
            <g class="chart-bar-group" data-label="${item.label}" data-p="${item.pHours}" data-s="${item.sHours}" data-tot="${item.totHours}">
                <rect class="bar-primary" x="${x}" y="${primaryY}" width="${barWidth}" height="${Math.max(item.totHours > 0 ? 2 : 0, primaryH)}" rx="2" />
                ${subH > 0 ? `<rect class="bar-sub" x="${x}" y="${subY}" width="${barWidth}" height="${subH}" rx="2" />` : ''}
                ${item.short ? `<text class="bar-text" x="${x + barWidth/2}" y="${height - padding.bottom + 20}">${item.short}</text>` : ''}
            </g>
        `;
    });

    svg.innerHTML = html;

    // Tooltip Event Listenerları
    svg.querySelectorAll('.chart-bar-group').forEach(group => {
        group.addEventListener('mousemove', (e) => {
            const label = group.getAttribute('data-label');
            const pHours = +group.getAttribute('data-p');
            const sHours = +group.getAttribute('data-s');
            const totHours = +group.getAttribute('data-tot');

            const tip = document.getElementById('chartTooltip');
            const pFmt = pHours > 0 ? (pHours < 1 ? `${Math.round(pHours * 60)} dk` : `${pHours} sa`) : '0';
            const sFmt = sHours > 0 ? (sHours < 1 ? `${Math.round(sHours * 60)} dk` : `${sHours} sa`) : '0';
            const totFmt = totHours > 0 ? (totHours < 1 ? `${Math.round(totHours * 60)} dk` : `${totHours} sa`) : '0';

            document.getElementById('tipTag').innerText = label;
            document.getElementById('tipDur').innerHTML = `
                <div><strong>Toplam:</strong> ${totFmt}</div>
                <div>● İlk Oturum: ${pFmt}</div>
                ${sHours > 0 ? `<div>● Sonraki Oturumlar: ${sFmt}</div>` : ''}
            `;
            tip.style.display = 'block';

            const wrapRect = wrap.getBoundingClientRect();
            tip.style.left = (e.clientX - wrapRect.left + 12) + 'px';
            tip.style.top = (e.clientY - wrapRect.top - 55) + 'px';
        });

        group.addEventListener('mouseleave', () => {
            document.getElementById('chartTooltip').style.display = 'none';
        });
    });

    const filteredSessions = getFilteredSessions(sessions, forestMode);
    renderCategoryDonutChart(filteredSessions);
    renderPeakEnergyStrip(filteredSessions);
}

// SOL ALT GRAFİK: KATEGORİ DAĞILIMI DONUT GRAFİĞİ (ODAK PASTASI - BÜYÜTÜLMÜŞ & ESTETİK DİLİM BOŞLUĞU)
function renderCategoryDonutChart(filteredSessions) {
    if (!cachedStorage) return;
    const sessions = filteredSessions || cachedStorage.sessions || [];
    const customLabels = cachedStorage.custom_app_labels || {};
    const customNames = cachedStorage.custom_app_names || {};
    const donutSvg = document.getElementById('donutSvg');
    const legendWrap = document.getElementById('donutLegend');
    if (!donutSvg || !legendWrap) return;

    const catTotals = {};
    let totalTrackedSec = 0;

    for (const s of sessions) {
        const apps = s.apps || {};
        const webSec = Object.entries(apps)
            .filter(([k]) => k.includes('.') && !k.toLowerCase().endsWith('.exe'))
            .reduce((sum, [, v]) => sum + v, 0);

        for (const [rawApp, sec] of Object.entries(apps)) {
            if (!sec || sec <= 0) continue;
            const clean = rawApp.replace(/\.exe$/i, '').trim().toLowerCase();
            if (clean === 'brave' && webSec > 0) continue; // Çift sayımı engelle
            const resolved = resolveApp(rawApp, customLabels, customNames);
            catTotals[resolved.category] = (catTotals[resolved.category] || 0) + sec;
            totalTrackedSec += sec;
        }
    }

    if (totalTrackedSec === 0) {
        donutSvg.setAttribute('viewBox', '0 0 200 200');
        donutSvg.innerHTML = `
            <circle cx="100" cy="100" r="72" fill="none" stroke="var(--border-light)" stroke-width="22" opacity="0.25" />
            <text x="100" y="106" class="donut-total-text" font-size="16">Veri Yok</text>
        `;
        legendWrap.innerHTML = `<div style="color:var(--text-muted); font-size:0.82rem; text-align:center; padding: 1.5rem 0;">Seçili dönemde veri bulunmuyor</div>`;
        return;
    }

    // Kategorileri süreye göre sırala ve KESİNLİKLE EN ÇOK KULLANILAN EN FAZLA 5 TANESİNİ AL
    let sortedCats = Object.entries(catTotals)
        .map(([cat, sec]) => ({
            category: cat,
            sec,
            pct: Math.max(1, Math.round((sec / totalTrackedSec) * 100))
        }))
        .filter(c => c.sec > 0)
        .sort((a, b) => b.sec - a.sec)
        .slice(0, 5); // EN FAZLA 5 KATEGORİ

    // Seçili vurgu renginin 5 tonu (koyudan açığa doğru yüksek kontrastlı monokrom)
    const shades = ACCENT_SHADES[currentAccent] || ACCENT_SHADES.red;
    sortedCats.forEach((c, idx) => {
        c.color = shades[idx % shades.length];
    });

    // SVG Donut Çizimi (Büyütülmüş R=72, Çevre=2*PI*72 ≈ 452.389, viewBox="0 0 200 200")
    const R = 72;
    const C = 2 * Math.PI * R;
    let accumulatedOffset = 0;

    let svgCircles = '';
    const sliceGap = sortedCats.length > 1 ? 4 : 0; // Doğal ve estetik mikro dilim boşluğu

    sortedCats.forEach(c => {
        const sliceRatio = c.sec / totalTrackedSec;
        const sliceLen = sliceRatio * C;
        const dashLen = Math.max(1, sliceLen - sliceGap);
        const dashArray = `${dashLen} ${C - dashLen}`;
        const dashOffset = -accumulatedOffset;
        accumulatedOffset += sliceLen;

        svgCircles += `
            <circle cx="100" cy="100" r="${R}" fill="none" 
                stroke="${c.color}" stroke-width="22" 
                stroke-dasharray="${dashArray}" 
                stroke-dashoffset="${dashOffset}"
                transform="rotate(-90 100 100)"
                style="cursor: pointer; transition: stroke-width 0.2s ease;">
                <title>${c.category}: %${c.pct}</title>
            </circle>
        `;
    });

    const totalHoursStr = (totalTrackedSec / 3600).toFixed(1) + ' sa';
    const topCategoryName = sortedCats[0]?.category || 'Toplam';

    donutSvg.setAttribute('viewBox', '0 0 200 200');
    donutSvg.innerHTML = `
        <circle cx="100" cy="100" r="${R}" fill="none" stroke="var(--border-light)" stroke-width="22" opacity="0.2" />
        ${svgCircles}
        <text x="100" y="96" class="donut-total-text">${totalHoursStr}</text>
        <text x="100" y="116" class="donut-sub-text">${topCategoryName}</text>
    `;

    // Lejant (Parantez içi süreler kaldırıldı, sadece yüzdelik dilim, renk ve isim)
    legendWrap.innerHTML = sortedCats.map(c => `
        <div class="donut-legend-row">
            <div class="donut-legend-left">
                <span class="donut-legend-dot" style="background-color: ${c.color};"></span>
                <span class="donut-legend-name">${c.category}</span>
            </div>
            <div class="donut-legend-pct">%${c.pct}</div>
        </div>
    `).join('');
}

// SAĞ ALT GRAFİK: 24 SAATLİK BİYOLOJİK VERİMLİLİK ŞERİDİ (SEÇİLİ DÖNEMİN TÜM SÜRELERİNİ KAPSAR)
function renderPeakEnergyStrip(filteredSessions) {
    if (!cachedStorage) return;
    const sessions = filteredSessions || cachedStorage.sessions || [];
    const svg = document.getElementById('energySvg');
    const wrap = document.getElementById('energyWrap');
    const subTitle = document.getElementById('peakEnergySubtitle');
    const tip = document.getElementById('energyTooltip');
    if (!svg || !wrap) return;

    // 24 saatlik sepetleri doldur (00:00 - 23:00)
    const hourBuckets = new Array(24).fill(0);
    for (const s of sessions) {
        if (!s.start_time || !s.duration_seconds) continue;
        const dt = new Date(s.start_time);
        let currH = dt.getHours();
        let remainingSec = s.duration_seconds;
        while (remainingSec > 0) {
            const secInHour = Math.min(remainingSec, 3600);
            hourBuckets[currH % 24] += secInHour;
            remainingSec -= secInHour;
            currH++;
        }
    }

    const maxSec = Math.max(1, ...hourBuckets);
    let peakHour = 0;
    let maxHourSec = 0;
    hourBuckets.forEach((sec, h) => {
        if (sec > maxHourSec) {
            maxHourSec = sec;
            peakHour = h;
        }
    });

    const pad = (n) => String(n).padStart(2, '0');
    if (subTitle) {
        if (maxHourSec > 0) {
            const modeNames = { daily: 'Günün', weekly: 'Haftalık', monthly: 'Aylık', yearly: 'Yıllık' };
            const mLabel = modeNames[forestMode] || 'Dönemin';
            subTitle.innerText = `${mLabel} Zirvesi: ${pad(peakHour)}:00 - ${pad((peakHour + 1) % 24)}:00 (${formatSimpleDuration(maxHourSec)})`;
        } else {
            subTitle.innerText = `Seçili dönemde veri bulunmuyor`;
        }
    }

    const width = 360;
    const height = 140;
    const padX = 18;
    const padTop = 15;
    const padBottom = 26;
    const plotH = height - padTop - padBottom;
    const plotW = width - (padX * 2);

    const slotW = plotW / 24;
    const barW = Math.max(7, slotW * 0.68);

    let barsHtml = '';
    const labelHours = new Set([0, 4, 8, 12, 16, 20, 23]);

    for (let h = 0; h < 24; h++) {
        const sec = hourBuckets[h];
        const ratio = sec / maxSec;
        const x = padX + (h * slotW) + (slotW - barW) / 2;
        const barH = Math.max(4, ratio * plotH);
        const y = padTop + plotH - barH;

        const isPeak = (h === peakHour && maxHourSec > 0);
        const fill = isPeak ? 'var(--accent)' : 'var(--chart-primary)';
        const opacity = (sec === 0) ? '0.12' : (0.28 + (ratio * 0.72)).toFixed(2);

        barsHtml += `
            <g class="energy-slot-group" data-hour="${h}" data-sec="${sec}">
                <rect class="energy-bar" x="${x}" y="${y}" width="${barW}" height="${barH}" rx="2" 
                    fill="${fill}" opacity="${opacity}" />
                ${labelHours.has(h) ? `
                    <text x="${x + barW / 2}" y="${height - 8}" text-anchor="middle" 
                        fill="var(--text-muted)" font-size="9" font-weight="600">${pad(h)}</text>
                ` : ''}
            </g>
        `;
    }

    svg.innerHTML = barsHtml;

    // Tooltip Dinleyicileri
    svg.querySelectorAll('.energy-slot-group').forEach(group => {
        group.addEventListener('mousemove', (e) => {
            const h = +group.getAttribute('data-hour');
            const sec = +group.getAttribute('data-sec');
            const hNext = (h + 1) % 24;

            tip.innerHTML = `<strong>${pad(h)}:00 - ${pad(hNext)}:00</strong>: ${sec > 0 ? formatDisplayDuration(sec) : 'Aktivite yok'}`;
            tip.style.display = 'block';

            const wrapRect = wrap.getBoundingClientRect();
            tip.style.left = Math.min(wrapRect.width - 140, Math.max(10, e.clientX - wrapRect.left - 45)) + 'px';
            tip.style.top = Math.max(5, e.clientY - wrapRect.top - 38) + 'px';
        });

        group.addEventListener('mouseleave', () => {
            tip.style.display = 'none';
        });
    });
}

// ETİKET ÖZELLEŞTİRME MODAL'I (EN ÇOK KULLANILAN İLK 20 UYGULAMA - İSİM DEĞİŞTİRME & KALICI VERİ SİLME)
function openLabelModal() {
    if (!cachedStorage) return;
    const sessions = cachedStorage.sessions || [];
    const customLabels = cachedStorage.custom_app_labels || {};
    const customNames = cachedStorage.custom_app_names || {};
    const modal = document.getElementById('labelModal');
    const list = document.getElementById('modalAppsList');
    if (!modal || !list) return;

    const appTotals = {};
    for (const s of sessions) {
        for (const [app, sec] of Object.entries(s.apps || {})) {
            if (!app || sec <= 0) continue;
            appTotals[app] = (appTotals[app] || 0) + sec;
        }
    }

    // Toplam süreye göre en çok kullanılan ilk 20 uygulamayı sırala
    const sortedApps = Object.entries(appTotals)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 20);

    if (sortedApps.length === 0) {
        list.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 2rem;">Henüz kayıtlı uygulama veya site bulunmuyor.</div>`;
    } else {
        list.innerHTML = sortedApps.map(([rawApp, totalSec], idx) => {
            const resolved = resolveApp(rawApp, customLabels, customNames);
            const options = LABEL_CATEGORIES.map(c => `
                <option value="${c.name}" ${c.name === resolved.category ? 'selected' : ''}>${c.name}</option>
            `).join('');

            return `
                <div class="tag-edit-row" data-app="${rawApp}">
                    <div class="tag-row-left">
                        <span class="tag-rank">#${idx + 1}</span>
                        <div class="tag-input-wrap">
                            <input type="text" class="tag-rename-input" data-app="${rawApp}" value="${resolved.name}" title="Görünen ismi değiştirmek için tıklayın ve yazın" />
                            <span class="tag-raw-label">${rawApp} • ${formatDisplayDuration(totalSec)}</span>
                        </div>
                    </div>
                    <div class="tag-row-right">
                        <select class="tag-select" data-app="${rawApp}">
                            ${options}
                        </select>
                        <button type="button" class="tag-delete-btn" data-app="${rawApp}" data-name="${resolved.name}" title="Bu veriyi tüm geçmişten kalıcı olarak sil">
                            <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // Kategori Değiştirme
        list.querySelectorAll('.tag-select').forEach(sel => {
            sel.addEventListener('change', async (e) => {
                const app = e.target.getAttribute('data-app');
                const cat = e.target.value;
                const clean = app.replace(/\.exe$/i, '').trim().toLowerCase();
                const data = await chrome.storage.local.get(['custom_app_labels']);
                const cMap = data.custom_app_labels || {};
                cMap[clean] = cat;
                cMap[app.toLowerCase()] = cat;
                await chrome.storage.local.set({ custom_app_labels: cMap });
                cachedStorage.custom_app_labels = cMap;
                renderAll();
            });
        });

        // İsim Değiştirme (Inline Rename)
        list.querySelectorAll('.tag-rename-input').forEach(inp => {
            inp.addEventListener('change', async (e) => {
                const app = e.target.getAttribute('data-app');
                const newName = e.target.value.trim();
                if (!newName) return;
                const clean = app.replace(/\.exe$/i, '').trim().toLowerCase();
                const data = await chrome.storage.local.get(['custom_app_names']);
                const nMap = data.custom_app_names || {};
                nMap[clean] = newName;
                nMap[app.toLowerCase()] = newName;
                await chrome.storage.local.set({ custom_app_names: nMap });
                cachedStorage.custom_app_names = nMap;
                renderAll();
            });
            inp.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    inp.blur();
                }
            });
        });

        // Veritabanından Kalıcı Olarak Silme (Delete from Database)
        list.querySelectorAll('.tag-delete-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const app = btn.getAttribute('data-app');
                const name = btn.getAttribute('data-name');
                const confirmMsg = `"${name}" (${app}) kullanım kaydını tüm geçmiş oturumlardan kalıcı olarak silmek istiyor musunuz?\n\nBu işlem geri alınamaz.`;
                if (!confirm(confirmMsg)) return;

                const data = await chrome.storage.local.get(['sessions', 'custom_app_labels', 'custom_app_names']);
                let sessions = data.sessions || [];
                let customLabels = data.custom_app_labels || {};
                let customNames = data.custom_app_names || {};

                // Tüm oturumlardan bu uygulamayı sil
                for (const s of sessions) {
                    if (s.apps) {
                        for (const k of Object.keys(s.apps)) {
                            if (k.toLowerCase() === app.toLowerCase() || k.toLowerCase().replace(/\.exe$/i, '') === app.toLowerCase().replace(/\.exe$/i, '')) {
                                delete s.apps[k];
                            }
                        }
                    }
                }

                const clean = app.replace(/\.exe$/i, '').trim().toLowerCase();
                delete customLabels[clean];
                delete customLabels[app.toLowerCase()];
                delete customNames[clean];
                delete customNames[app.toLowerCase()];

                await chrome.storage.local.set({
                    sessions,
                    custom_app_labels: customLabels,
                    custom_app_names: customNames
                });

                cachedStorage.sessions = sessions;
                cachedStorage.custom_app_labels = customLabels;
                cachedStorage.custom_app_names = customNames;

                // Modalı ve sayfayı anında yenile
                openLabelModal();
                renderAll();
            });
        });
    }

    modal.classList.add('show');
}

function closeLabelModal() {
    document.getElementById('labelModal').classList.remove('show');
}

// ÖNCEKİ TÜM OTURUMLAR MODAL'I & SIRALAMA (En Yeni, En Eski, En Uzun)
function renderAllPrevGoalsModalList() {
    if (!cachedStorage) return;
    const sessions = cachedStorage.sessions || [];
    const list = document.getElementById('allPrevGoalsModalList');
    const badge = document.getElementById('prevGoalsBadge');
    if (!list) return;

    let allGoals = [];
    sessions.forEach((s, originalIndex) => {
        if (s.goal && s.goal.trim()) {
            const relDate = formatRelativeDate(s.start_time);
            const sNum = s.session_number || (sessions.filter(item => item.date === s.date).indexOf(s) + 1);
            allGoals.push({
                goal: s.goal,
                date_fmt: relDate,
                start_time: s.start_time ? new Date(s.start_time).getTime() : 0,
                original_index: originalIndex,
                seconds: s.duration_seconds || 0,
                session_num: sNum
            });
        }
    });

    if (badge) badge.innerText = `${allGoals.length} Kayıt`;

    if (prevGoalsSort === 'newest') {
        allGoals.sort((a, b) => (b.start_time || b.original_index) - (a.start_time || a.original_index));
    } else if (prevGoalsSort === 'oldest') {
        allGoals.sort((a, b) => (a.start_time || a.original_index) - (b.start_time || b.original_index));
    } else if (prevGoalsSort === 'duration') {
        allGoals.sort((a, b) => b.seconds - a.seconds);
    }

    if (allGoals.length === 0) {
        list.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 2.5rem;">Henüz kayıtlı oturum amacı bulunmuyor.</div>`;
    } else {
        list.innerHTML = allGoals.map(item => `
            <div class="prev-item" style="margin-bottom: 0.65rem;">
                <div class="prev-meta">
                    <div class="prev-goal-text">${item.goal}</div>
                    <div class="prev-sub-meta">
                        <span>${item.date_fmt}</span>
                        ${item.session_num > 1 ? `<span class="sub-badge">${item.session_num}. Oturum</span>` : ''}
                    </div>
                </div>
                <div class="prev-duration">${formatDisplayDuration(item.seconds)}</div>
            </div>
        `).join('');
    }
}

function openAllPrevGoalsModal() {
    const modal = document.getElementById('allPrevGoalsModal');
    if (!modal) return;
    renderAllPrevGoalsModalList();
    modal.classList.add('show');
}

function closeAllPrevGoalsModal() {
    const modal = document.getElementById('allPrevGoalsModal');
    if (modal) modal.classList.remove('show');
}

// VERİ AKTARIMI
async function exportDataJson() {
    const data = await chrome.storage.local.get(['sessions', 'active_theme', 'accent_color', 'custom_app_labels', 'custom_app_names']);
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NedenActin_Yedek_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

function importDataJson(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
        try {
            const parsed = JSON.parse(event.target.result);
            if (parsed.sessions && Array.isArray(parsed.sessions)) {
                await chrome.storage.local.set({
                    sessions: parsed.sessions,
                    custom_app_labels: parsed.custom_app_labels || {},
                    custom_app_names: parsed.custom_app_names || {},
                    active_theme: parsed.active_theme || 'dark',
                    accent_color: parsed.accent_color || 'red'
                });
                alert("✓ Geçmiş verileriniz başarıyla içe aktarıldı!");
                renderAll();
            } else {
                alert("Geçersiz yedek dosyası formatı.");
            }
        } catch(err) {
            alert("Dosya okunurken hata oluştu: " + err.message);
        }
    };
    reader.readAsText(file);
}

// TEK SEKME KORUMASI: Aynı anda birden fazla Neden Açtın sekmesi açılmasını engeller
async function enforceSingleTab() {
    try {
        const appUrl = chrome.runtime.getURL('index.html');
        const allTabs = await chrome.tabs.query({});
        const appTabs = allTabs.filter(t => t.url && t.url.startsWith(appUrl));

        if (appTabs.length > 1) {
            const currentTabObj = await chrome.tabs.getCurrent();
            if (currentTabObj && currentTabObj.id !== appTabs[0].id) {
                // Bu kopya sekme, ana sekmeye odaklan ve bunu kapat
                await chrome.tabs.update(appTabs[0].id, { active: true });
                if (appTabs[0].windowId) {
                    await chrome.windows.update(appTabs[0].windowId, { focused: true });
                }
                chrome.tabs.remove(currentTabObj.id);
                return false;
            }
        }
    } catch(e) {}
    return true;
}

// DOM YÜKLENDİĞİNDE EVENT LISTENER'LARI BAĞLA
document.addEventListener('DOMContentLoaded', async () => {
    const isSingle = await enforceSingleTab();
    if (!isSingle) return;

    // Sekmeler (1, 2, 3 butonları)
    document.querySelectorAll('.tab-btn').forEach((btn, idx) => {
        btn.addEventListener('click', () => switchTab(idx + 1));
    });

    // Klavye kısayolları (1, 2, 3)
    window.addEventListener('keydown', (e) => {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (e.key === '1') switchTab(1);
        if (e.key === '2') switchTab(2);
        if (e.key === '3') switchTab(3);
    });

    // Ayarlar Açılır Menüsü
    const gearBtn = document.getElementById('settingsGearBtn');
    const settingsMenu = document.getElementById('settingsMenu');
    if (gearBtn && settingsMenu) {
        gearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            settingsMenu.classList.toggle('show');
        });

        // Menü içindeki tıklamaların menüyü kapatmasını engelle
        settingsMenu.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    window.addEventListener('click', () => {
        if (settingsMenu && settingsMenu.classList.contains('show')) {
            settingsMenu.classList.remove('show');
        }
    });

    // Önceki Açılışlar "Hepsini Gör" Butonu & Modal Sıralama
    const btnViewAllPrev = document.getElementById('btnViewAllPrev');
    if (btnViewAllPrev) btnViewAllPrev.addEventListener('click', openAllPrevGoalsModal);

    const btnCloseAllPrevModal = document.getElementById('btnCloseAllPrevModal');
    if (btnCloseAllPrevModal) btnCloseAllPrevModal.addEventListener('click', closeAllPrevGoalsModal);

    document.querySelectorAll('.prev-sort-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            prevGoalsSort = btn.getAttribute('data-sort');
            document.querySelectorAll('.prev-sort-btn').forEach(b => b.classList.toggle('active', b === btn));
            renderAllPrevGoalsModalList();
        });
    });

    // Silinen Oyunları Soluk Göster / Gizle Toggle Butonu
    const btnToggleLegacy = document.getElementById('btnToggleLegacy');
    if (btnToggleLegacy) btnToggleLegacy.addEventListener('click', toggleLegacyGames);

    // 2 Renk Kutusu Butonları (Koyu & Açık Krem)
    const boxDark = document.getElementById('boxDark');
    const boxLight = document.getElementById('boxLight');
    if (boxDark) boxDark.addEventListener('click', () => selectTheme('dark'));
    if (boxLight) boxLight.addEventListener('click', () => selectTheme('light'));

    // 3 Vurgu Rengi Butonları (Kırmızı, Turuncu, Mavi)
    const accentRed = document.getElementById('accentRed');
    const accentOrange = document.getElementById('accentOrange');
    const accentBlue = document.getElementById('accentBlue');
    if (accentRed) accentRed.addEventListener('click', () => selectAccent('red'));
    if (accentOrange) accentOrange.addEventListener('click', () => selectAccent('orange'));
    if (accentBlue) accentBlue.addEventListener('click', () => selectAccent('blue'));

    // Veri Aktarımı Butonları
    const btnExport = document.getElementById('btnExport');
    const btnImport = document.getElementById('btnImport');
    const fileInput = document.getElementById('importFileInput');
    if (btnExport) btnExport.addEventListener('click', exportDataJson);
    if (btnImport) btnImport.addEventListener('click', () => fileInput.click());
    if (fileInput) fileInput.addEventListener('change', importDataJson);

    // Amaç Giriş Formu (Background üzerinden tekil kayıt)
    const intentForm = document.getElementById('intentForm');
    if (intentForm) {
        intentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('goalInput');
            const goal = input.value.trim();
            if (!goal) return;

            chrome.runtime.sendMessage({ action: 'setGoal', goal }, (res) => {
                isEditing = false;
                renderAll();
            });
        });
    }

    // Düzenle Butonu
    const btnEditGoal = document.getElementById('btnEditGoal');
    if (btnEditGoal) btnEditGoal.addEventListener('click', enableGoalEdit);

    // Yeni Oturum Başlat Butonu
    const btnPromptNewSession = document.getElementById('btnPromptNewSession');
    if (btnPromptNewSession) btnPromptNewSession.addEventListener('click', promptNewSubSession);

    // Forest Navigasyon Butonları (Günlük, Haftalık, Aylık, Yıllık)
    document.querySelectorAll('.forest-nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            setForestMode(btn.getAttribute('data-mode'));
        });
    });

    // Forest Dönem Gezintisi (< Önceki / Sonraki >)
    const btnPrevPeriod = document.getElementById('btnPrevPeriod');
    const btnNextPeriod = document.getElementById('btnNextPeriod');
    if (btnPrevPeriod) {
        btnPrevPeriod.addEventListener('click', () => {
            if (periodNavIndex > 0) {
                periodNavIndex--;
                renderForestChart();
            }
        });
    }
    if (btnNextPeriod) {
        btnNextPeriod.addEventListener('click', () => {
            const sessions = (cachedStorage && cachedStorage.sessions) || [];
            const info = getActivePeriods(sessions, forestMode);
            if (periodNavIndex < info.list.length - 1) {
                periodNavIndex++;
                renderForestChart();
            }
        });
    }

    // Scope Switch Butonları (Bu Oturum vs Tüm Oturumlar)
    const scopeBtnCurrent = document.getElementById('scopeBtnCurrent');
    const scopeBtnAll = document.getElementById('scopeBtnAll');
    if (scopeBtnCurrent) scopeBtnCurrent.addEventListener('click', () => setAppScope('current'));
    if (scopeBtnAll) scopeBtnAll.addEventListener('click', () => setAppScope('all'));

    // Modal Kapatma
    const btnCloseModal = document.getElementById('btnCloseModal');
    if (btnCloseModal) btnCloseModal.addEventListener('click', closeLabelModal);

    const btnOpenModal = document.getElementById('btnOpenModal');
    if (btnOpenModal) btnOpenModal.addEventListener('click', openLabelModal);

    // Storage Değişikliklerini Canlı Dinle
    chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'local' && (changes.sessions || changes.active_theme || changes.accent_color || changes.custom_app_labels || changes.custom_app_names)) {
            renderAll();
        }
    });

    // İlk Yükleme
    renderAll();

    // Saniye Sayacı (UI canlı akış)
    setInterval(() => {
        sessionSeconds += 1;
        document.getElementById('valSessionTime').innerText = formatSmartTime(sessionSeconds);
    }, 1000);
});
