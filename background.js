// --- NEDEN AÇTIN? BACKGROUND SERVICE WORKER (MANIFEST V3) ---
const IGNORED_DOMAINS = [
    'newtab', 'extensions', 'settings', 'chrome', 'devtools', 'about:blank', 'history'
];

function getTodayStr() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function getNowIso() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

function cleanDomain(url) {
    try {
        if (!url || !url.startsWith('http')) return null;
        const u = new URL(url);
        let host = u.hostname.replace(/^www\./, '').toLowerCase();
        if (IGNORED_DOMAINS.some(ig => host.includes(ig))) return null;
        return host;
    } catch(e) {
        return null;
    }
}

// Oturum Yönetimi (Tek Yetkili Merkez)
async function ensureActiveSession() {
    const data = await chrome.storage.local.get(['sessions', 'active_theme']);
    let sessions = data.sessions || [];

    // 'sil' oturumu temizliği (6 sa 27 dk'lık tekil oturum)
    if (sessions.some(s => s.id === '20261106_182219' || (s.date === '2026-11-06' && s.goal === 'sil'))) {
        sessions = sessions.filter(s => !(s.id === '20261106_182219' || (s.date === '2026-11-06' && s.goal === 'sil')));
        await chrome.storage.local.set({ sessions });
    }

    // Eğer storage tamamen boşsa initial_data.json'dan yükle
    if (!sessions || sessions.length === 0) {
        try {
            const resp = await fetch(chrome.runtime.getURL('initial_data.json'));
            if (resp.ok) {
                const initData = await resp.json();
                if (initData.sessions && Array.isArray(initData.sessions)) {
                    sessions = initData.sessions;
                    await chrome.storage.local.set({
                        sessions,
                        custom_app_labels: initData.custom_app_labels || {},
                        active_theme: initData.active_theme || 'dark'
                    });
                }
            }
        } catch (e) {
            console.warn("initial_data.json yüklenemedi:", e);
        }
    }

    const nowIso = getNowIso();
    const today = getTodayStr();

    let currentSession = null;
    if (sessions.length > 0) {
        const last = sessions[sessions.length - 1];
        if (!last.is_finished && last.date === today) {
            currentSession = last;
        } else if (!last.is_finished && last.date !== today) {
            last.is_finished = true;
        }
    }

    if (!currentSession) {
        const todayCount = sessions.filter(s => s.date === today).length;
        currentSession = {
            id: Date.now().toString(),
            date: today,
            start_time: nowIso,
            last_heartbeat: nowIso,
            duration_seconds: 0,
            goal: '',
            goal_locked: false,
            session_number: todayCount + 1,
            is_sub_session: todayCount >= 1,
            is_finished: false,
            apps: {}
        };
        sessions.push(currentSession);
        await chrome.storage.local.set({ sessions });
    }

    return currentSession;
}

// Tek Sekme Güvencesi: Başlangıçta yalnızca 1 adet Neden Açtın sekmesi açılır
async function openSingleAppTab() {
    const appUrl = chrome.runtime.getURL('index.html');
    const allTabs = await chrome.tabs.query({});
    const existingTab = allTabs.find(t => t.url && t.url.startsWith(appUrl));

    if (existingTab) {
        await chrome.tabs.update(existingTab.id, { active: true });
        if (existingTab.windowId) {
            await chrome.windows.update(existingTab.windowId, { focused: true });
        }
        return;
    }

    try {
        const [activeTab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
        if (activeTab && (activeTab.url === 'chrome://newtab/' || activeTab.url === 'about:blank' || !activeTab.url)) {
            await chrome.tabs.update(activeTab.id, { url: appUrl });
            return;
        }
    } catch (e) {}

    await chrome.tabs.create({ url: appUrl });
}

// Tarayıcı Başlatıldığında / Yüklendiğinde
chrome.runtime.onStartup.addListener(async () => {
    await ensureActiveSession();
    await openSingleAppTab();
});

chrome.runtime.onInstalled.addListener(async () => {
    await ensureActiveSession();
});

// --- HASSAS VE KESİNTİSİZ KULLANIM TAKİP MOTORU (WEB + MASAÜSTÜ .EXE) ---
let currentTrackedDomain = null;
let lastTrackTimestamp = Date.now();
let isUserIdle = false;

// --- NATIVE MESSAGING (MASAÜSTÜ EXE PENCERE TAKİP KÖPRÜSÜ) ---
let nativePort = null;
let lastNativeApp = null;
let lastNativeTitle = '';

function isBrowserProcess(procName) {
    if (!procName) return false;
    const p = procName.toLowerCase().replace(/\.exe$/, '');
    return (p === 'brave' || p === 'chrome' || p === 'msedge' || p === 'firefox' || p === 'opera' || p === 'vivaldi' || p === 'arc');
}

function connectNativeHost() {
    try {
        nativePort = chrome.runtime.connectNative("com.nedenactin.tracker");
        nativePort.onMessage.addListener((msg) => {
            if (msg && msg.app) {
                if (msg.app !== lastNativeApp) {
                    flushTrackedTime();
                }
                lastNativeApp = msg.app;
                lastNativeTitle = msg.title || '';
            } else {
                if (lastNativeApp !== null) {
                    flushTrackedTime();
                }
                lastNativeApp = null;
                lastNativeTitle = '';
            }
        });

        nativePort.onDisconnect.addListener(() => {
            const err = chrome.runtime.lastError;
            console.log("Native host bağlantısı kapandı:", err ? err.message : "normal");
            nativePort = null;
            setTimeout(connectNativeHost, 5000);
        });
    } catch (e) {
        console.warn("Native host bağlantı hatası:", e);
    }
}

connectNativeHost();

// Boşta kalma (Idle) kontrolü - 60 saniye hareketsizlikte duraklat
chrome.idle.setDetectionInterval(60);
chrome.idle.onStateChanged.addListener((state) => {
    flushTrackedTime();
    isUserIdle = (state !== 'active');
});

// Anlık aktif domaini belirle
async function detectCurrentActiveDomain() {
    try {
        const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
        if (tab && tab.url) {
            return cleanDomain(tab.url);
        }
    } catch (e) {}
    return null;
}

// Geçen süreyi aktif oturuma güvenle kaydet
async function flushTrackedTime() {
    const now = Date.now();
    const elapsedSeconds = Math.floor((now - lastTrackTimestamp) / 1000);
    lastTrackTimestamp = now;

    if (elapsedSeconds <= 0 || isUserIdle) return;

    // Eğer bilgisayar saatlerce uyuduysa maksimum 120 saniye ile sınırla
    const safeSeconds = Math.min(elapsedSeconds, 120);

    try {
        const data = await chrome.storage.local.get(['sessions']);
        let sessions = data.sessions || [];
        if (sessions.length === 0) return;

        const current = sessions[sessions.length - 1];
        if (current && !current.is_finished) {
            current.duration_seconds = (current.duration_seconds || 0) + safeSeconds;
            current.last_heartbeat = getNowIso();
            current.apps = current.apps || {};

            // Hedef Belirleme:
            // 1. Masaüstünde harici bir .exe (Obsidian, TLauncher, javaw/Minecraft, oyunlar vb.) açıksa:
            // 2. Tarayıcı açıksa: aktif sekmenin domaini (youtube.com, aternos.org vb.)
            let targetKey = null;
            if (lastNativeApp && !isBrowserProcess(lastNativeApp)) {
                targetKey = lastNativeApp;
            } else if (currentTrackedDomain) {
                targetKey = currentTrackedDomain;
            }

            if (targetKey) {
                current.apps[targetKey] = (current.apps[targetKey] || 0) + safeSeconds;
            }

            await chrome.storage.local.set({ sessions });
        }
    } catch (e) {
        console.error("Flush time error:", e);
    }
}

// Sekme Değiştiğinde
chrome.tabs.onActivated.addListener(async (activeInfo) => {
    await flushTrackedTime();
    try {
        const tab = await chrome.tabs.get(activeInfo.tabId);
        currentTrackedDomain = cleanDomain(tab ? tab.url : null);
    } catch (e) {
        currentTrackedDomain = null;
    }
});

// Sekme URL Güncellendiğinde
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (changeInfo.url) {
        const [activeTab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
        if (activeTab && activeTab.id === tabId) {
            await flushTrackedTime();
            currentTrackedDomain = cleanDomain(changeInfo.url);
        }
    }
});

// Pencere Odağı Değiştiğinde
chrome.windows.onFocusChanged.addListener(async (windowId) => {
    await flushTrackedTime();
    if (windowId === chrome.windows.WINDOW_ID_NONE) {
        currentTrackedDomain = null;
    } else {
        currentTrackedDomain = await detectCurrentActiveDomain();
    }
});

// Düzenli Flush Zamanlayıcıları (Alarms + Interval)
chrome.alarms.create('flushTrackerAlarm', { periodInMinutes: 1 });
chrome.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name === 'flushTrackerAlarm') {
        if (!currentTrackedDomain) {
            currentTrackedDomain = await detectCurrentActiveDomain();
        }
        await flushTrackedTime();
    }
});

setInterval(async () => {
    if (!currentTrackedDomain) {
        currentTrackedDomain = await detectCurrentActiveDomain();
    }
    await flushTrackedTime();
}, 4000);

// --- MERKEZİ MESAJLAŞMA PROTOKOLÜ (TAB & POPUP) ---
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === 'ensureActiveSession') {
        ensureActiveSession().then((session) => {
            chrome.storage.local.get(['sessions']).then(data => {
                sendResponse({ currentSession: session, sessions: data.sessions || [] });
            });
        });
        return true;
    }

    if (msg.action === 'setGoal') {
        (async () => {
            const data = await chrome.storage.local.get(['sessions']);
            let sessions = data.sessions || [];
            if (sessions.length > 0) {
                const curr = sessions[sessions.length - 1];
                curr.goal = (msg.goal || '').trim();
                curr.goal_locked = true;
                await chrome.storage.local.set({ sessions });
                sendResponse({ success: true, session: curr });
            } else {
                sendResponse({ success: false });
            }
        })();
        return true;
    }

    if (msg.action === 'startNewSession') {
        (async () => {
            await flushTrackedTime();
            const data = await chrome.storage.local.get(['sessions']);
            let sessions = data.sessions || [];
            if (sessions.length > 0) {
                sessions[sessions.length - 1].is_finished = true;
            }

            const nowIso = getNowIso();
            const today = getTodayStr();
            const todayCount = sessions.filter(s => s.date === today).length;

            const newSession = {
                id: Date.now().toString(),
                date: today,
                start_time: nowIso,
                last_heartbeat: nowIso,
                duration_seconds: 0,
                goal: '',
                goal_locked: false,
                session_number: todayCount + 1,
                is_sub_session: todayCount >= 1,
                is_finished: false,
                apps: {}
            };
            sessions.push(newSession);
            await chrome.storage.local.set({ sessions });
            sendResponse({ success: true, session: newSession });
        })();
        return true;
    }
});
