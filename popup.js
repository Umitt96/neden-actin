// POPUP LOGIC (CSP COMPLIANT)
function formatSmartTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${h} sa ${m} dk ${s} sn`;
    if (m > 0) return `${m} dk ${s} sn`;
    return `${s} sn`;
}

async function renderPopup() {
    const data = await chrome.storage.local.get(['sessions', 'active_theme', 'accent_color']);
    const sessions = data.sessions || [];
    let theme = data.active_theme || 'dark';
    if (theme === 'doodle' || theme === 'light') theme = 'light';
    else theme = 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-accent', data.accent_color || 'red');

    let current = sessions.length > 0 ? sessions[sessions.length - 1] : null;

    const formBox = document.getElementById('popupFormBox');
    const lockedBox = document.getElementById('popupLockedBox');

    if (current && current.goal_locked && current.goal) {
        formBox.style.display = 'none';
        lockedBox.style.display = 'flex';
        document.getElementById('popupGoalText').innerText = current.goal;
        document.getElementById('popupTimerVal').innerText = formatSmartTime(current.duration_seconds || 0);

        const sNum = current.session_number || (sessions.filter(s => s.date === current.date).indexOf(current) + 1);
        const labelEl = lockedBox.querySelector('.goal-label');
        if (labelEl) {
            labelEl.innerText = sNum > 1 ? `Aktif Oturum Hedefi (${sNum}. Oturum)` : `Aktif Oturum Hedefi`;
        }
    } else {
        lockedBox.style.display = 'none';
        formBox.style.display = 'flex';
        document.getElementById('popupGoalInput').value = '';
        document.getElementById('popupGoalInput').focus();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderPopup();

    // Form Gönder
    document.getElementById('popupForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const goal = document.getElementById('popupGoalInput').value.trim();
        if (!goal) return;

        chrome.runtime.sendMessage({ action: 'setGoal', goal }, () => {
            renderPopup();
        });
    });

    // Yeni Oturum
    document.getElementById('btnNewSession').addEventListener('click', async () => {
        if (confirm("Mevcut oturumu bitirip yeni bir amaçla yeni bir oturum başlatmak istiyor musunuz?")) {
            chrome.runtime.sendMessage({ action: 'startNewSession' }, () => {
                renderPopup();
            });
        }
    });

    // Tam Ekran Aç (Tek sekme kuralı)
    document.getElementById('btnOpenDashboard').addEventListener('click', async () => {
        const appUrl = chrome.runtime.getURL('index.html');
        const allTabs = await chrome.tabs.query({});
        const existing = allTabs.find(t => t.url && t.url.startsWith(appUrl));
        if (existing) {
            await chrome.tabs.update(existing.id, { active: true });
            if (existing.windowId) {
                await chrome.windows.update(existing.windowId, { focused: true });
            }
        } else {
            chrome.tabs.create({ url: appUrl });
        }
        window.close();
    });

    // Depolama değişimlerini canlı dinle
    chrome.storage.onChanged.addListener((changes) => {
        if (changes.sessions || changes.active_theme || changes.accent_color) {
            renderPopup();
        }
    });

    // Canlı Sayaç
    setInterval(async () => {
        const data = await chrome.storage.local.get(['sessions']);
        const sessions = data.sessions || [];
        if (sessions.length > 0) {
            const curr = sessions[sessions.length - 1];
            if (curr && curr.goal_locked) {
                document.getElementById('popupTimerVal').innerText = formatSmartTime(curr.duration_seconds || 0);
            }
        }
    }, 1000);
});
