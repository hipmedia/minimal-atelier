// ============================================================
// MINIMAL ATELIER — AVATAR DASHBOARD, ADMIN LOCK & DRIVE FILTER
// ============================================================

function refreshIcons() {
    try {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    } catch (e) {
        console.warn('Lucide icon render skipped:', e);
    }
}

const DEMO_PHOTOS = [
    { id: 'demo_01', name: 'MINIMAL_0101.JPG', baseName: 'MINIMAL_0101', folderName: '01. Lễ Gia Tiên', thumbUrl: '[https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=80](https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=80)', fullUrl: '[https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=90](https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=90)', downloadUrl: '[https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=90](https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=90)' },
    { id: 'demo_02', name: 'MINIMAL_0102.JPG', baseName: 'MINIMAL_0102', folderName: '01. Lễ Gia Tiên', thumbUrl: '[https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=700&q=80](https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=700&q=80)', fullUrl: '[https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&q=90](https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&q=90)', downloadUrl: '[https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&q=90](https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&q=90)' },
    { id: 'demo_03', name: 'MINIMAL_0103.JPG', baseName: 'MINIMAL_0103', folderName: '01. Lễ Gia Tiên', thumbUrl: '[https://images.unsplash.com/photo-1606800052052-a08af7148866?w=700&q=80](https://images.unsplash.com/photo-1606800052052-a08af7148866?w=700&q=80)', fullUrl: '[https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1600&q=90](https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1600&q=90)', downloadUrl: '[https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1600&q=90](https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1600&q=90)' },
    { id: 'demo_04', name: 'MINIMAL_0104.JPG', baseName: 'MINIMAL_0104', folderName: '01. Lễ Gia Tiên', thumbUrl: '[https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=700&q=80](https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=700&q=80)', fullUrl: '[https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600&q=90](https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600&q=90)', downloadUrl: '[https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600&q=90](https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600&q=90)' },
    { id: 'demo_05', name: 'MINIMAL_0201.JPG', baseName: 'MINIMAL_0201', folderName: '02. Ngoại Cảnh', thumbUrl: '[https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=700&q=80](https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=700&q=80)', fullUrl: '[https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600&q=90](https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600&q=90)', downloadUrl: '[https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600&q=90](https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600&q=90)' },
    { id: 'demo_06', name: 'MINIMAL_0202.JPG', baseName: 'MINIMAL_0202', folderName: '02. Ngoại Cảnh', thumbUrl: '[https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=700&q=80](https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=700&q=80)', fullUrl: '[https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1600&q=90](https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1600&q=90)', downloadUrl: '[https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1600&q=90](https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1600&q=90)' },
    { id: 'demo_07', name: 'MINIMAL_0203.JPG', baseName: 'MINIMAL_0203', folderName: '02. Ngoại Cảnh', thumbUrl: '[https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=700&q=80](https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=700&q=80)', fullUrl: '[https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=90](https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=90)', downloadUrl: '[https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=90](https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=90)' },
    { id: 'demo_08', name: 'MINIMAL_0204.JPG', baseName: 'MINIMAL_0204', folderName: '02. Ngoại Cảnh', thumbUrl: '[https://images.unsplash.com/photo-1529636798458-92182e662485?w=700&q=80](https://images.unsplash.com/photo-1529636798458-92182e662485?w=700&q=80)', fullUrl: '[https://images.unsplash.com/photo-1529636798458-92182e662485?w=1600&q=90](https://images.unsplash.com/photo-1529636798458-92182e662485?w=1600&q=90)', downloadUrl: '[https://images.unsplash.com/photo-1529636798458-92182e662485?w=1600&q=90](https://images.unsplash.com/photo-1529636798458-92182e662485?w=1600&q=90)' }
];

const DEMO_VIDEOS = [
    {
        id: 'demo_vid_01',
        name: 'MINH_LAN_PREWEDDING_CUT_V1.MP4',
        folderName: '04. Video Highlight',
        streamUrl: '[https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4](https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4)',
        embedUrl: '',
        downloadUrl: '[https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4](https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4)'
    }
];

const SESSION_STORAGE_KEY = 'minimal_atelier_session_token';
const DEFAULT_GOOGLE_CLIENT_ID = '392763625793-ag8sj62h7uiqm943pld5ecf4br5017ea.apps.googleusercontent.com';

const APP_STATE = {
    currentTab: 'creator',
    currentAlbumShortId: '',
    isCurrentAlbumOwner: false,
    authMode: 'login',
    googleClientId: DEFAULT_GOOGLE_CLIENT_ID,
    sessionToken: localStorage.getItem(SESSION_STORAGE_KEY) || '',
    currentUser: null,
    albumConfig: {
        title: 'Album Chọn Ảnh',
        studio: 'Minimal Studio',
        folderId: '',
        maxSelect: 0,
        password: '',
        isLocked: false,
        allowDownload: true,
        showFilename: true,
        note: '',
        isDemo: false
    },
    photos: [],
    videos: [],
    folderTabs: [],
    activeFolderTab: 'ALL',
    selectedIds: new Set(),
    currentFilter: 'all',
    lightboxIndex: 0,
    filteredPhotosCache: [],
    sourceDirHandle: null,
    destDirHandle: null,
    parsedFilterTargets: new Set(),
    lastMissingNames: [],
    driveCheckTimer: null,
    autoSyncTimer: null,
    detectedDriveFolderName: '',
    mobileGridCols: 2,
    activeVideoIndex: 0,
    videoFeedbacks: [],
    pendingSyncedSelections: [],
    pendingSyncedFeedbacks: [],
    lastReportSelectedNames: [],
    lastReportFolderId: '',
    securityEditingAlbumId: '',
    managedAlbumsCache: []
};

function getAuthHeaders() {
    return {
        'Content-Type': 'application/json',
        'x-session-token': APP_STATE.sessionToken || ''
    };
}

function toggleMobileGridColumns() {
    const grid = document.getElementById('gallery-photo-grid');
    const label = document.getElementById('mobile-cols-label');
    if (!grid || !label) return;
    if (APP_STATE.mobileGridCols === 2) {
        APP_STATE.mobileGridCols = 1;
        grid.classList.remove('grid-cols-2');
        grid.classList.add('grid-cols-1');
        label.textContent = '1 cột';
    } else {
        APP_STATE.mobileGridCols = 2;
        grid.classList.remove('grid-cols-1');
        grid.classList.add('grid-cols-2');
        label.textContent = '2 cột';
    }
}

window.onload = async function () {
    refreshIcons();
    await initStudioAuthSession();

    // Đóng dropdown avatar khi click ra ngoài
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.avatar-menu-container')) {
            document.querySelectorAll('.avatar-dropdown-panel').forEach(el => el.classList.add('hidden'));
        }
    });

    if ((window.location.hash || '').startsWith('#id=')) {
        await handleUrlHashRouting();
    } else {
        switchTab('creator');
    }

    window.addEventListener('hashchange', handleUrlHashRouting);
    window.addEventListener('popstate', handleUrlHashRouting);
    setupKeyboardAndTouchListeners();
};

// ============================================================
// 0. STUDIO AUTHENTICATION & AVATAR DROPDOWN MENU
// ============================================================
async function initStudioAuthSession() {
    try {
        const res = await fetch('/api/album-sync?action=auth-config', {
            headers: { 'x-session-token': APP_STATE.sessionToken || '' }
        });
        const data = await res.json();
        APP_STATE.googleClientId = data.googleClientId || DEFAULT_GOOGLE_CLIENT_ID;
        APP_STATE.currentUser = data.user || null;

        if (!APP_STATE.currentUser && APP_STATE.sessionToken) {
            APP_STATE.sessionToken = '';
            localStorage.removeItem(SESSION_STORAGE_KEY);
        }

        renderHeaderUserBadge();
        initGoogleSignInButton();
    } catch (e) {
        APP_STATE.googleClientId = DEFAULT_GOOGLE_CLIENT_ID;
        initGoogleSignInButton();
    }
}

function initGoogleSignInButton() {
    const target = document.getElementById('google-btn-render-target');
    const fallbackNote = document.getElementById('google-fallback-note');
    if (!target) return;

    const clientId = APP_STATE.googleClientId || DEFAULT_GOOGLE_CLIENT_ID;
    if (!clientId) {
        fallbackNote?.classList.remove('hidden');
        return;
    }

    fallbackNote?.classList.add('hidden');
    const tryRender = () => {
        if (window.google && window.google.accounts && window.google.accounts.id) {
            window.google.accounts.id.initialize({
                client_id: clientId,
                callback: handleGoogleCredentialResponse
            });
            target.innerHTML = '';
            window.google.accounts.id.renderButton(target, {
                theme: 'outline',
                size: 'large',
                shape: 'pill',
                width: 320,
                text: 'continue_with',
                locale: 'vi'
            });
        } else {
            setTimeout(tryRender, 250);
        }
    };
    tryRender();
}

async function handleGoogleCredentialResponse(response) {
    if (!response || !response.credential) return;
    try {
        const res = await fetch('/api/album-sync?action=google-login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ credential: response.credential })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
            showToast(data.error || 'Đăng nhập Google thất bại!', 'error');
            return;
        }

        completeUserLogin(data.token, data.user);
        showToast(`Chào mừng ${data.user.name} đã đăng nhập bằng Google!`, 'success');
    } catch (err) {
        showToast('Lỗi kết nối khi đăng nhập Google!', 'error');
    }
}

function switchAuthMode(mode) {
    APP_STATE.authMode = mode;
    const isReg = (mode === 'register');

    const btnLogin = document.getElementById('auth-mode-btn-login');
    const btnReg = document.getElementById('auth-mode-btn-register');
    const nameField = document.getElementById('auth-name-field');
    const titleEl = document.getElementById('auth-gate-title');
    const subEl = document.getElementById('auth-gate-subtitle');
    const submitLabel = document.getElementById('btn-auth-submit-label');

    if (isReg) {
        btnReg.className = 'py-2 rounded-lg text-xs font-semibold bg-champagne-500 text-obsidian-950 transition';
        btnLogin.className = 'py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white transition';
        nameField?.classList.remove('hidden');
        if (titleEl) titleEl.textContent = 'Đăng Ký Tài Khoản Studio';
        if (subEl) subEl.textContent = 'Tạo tài khoản miễn phí để quản lý toàn bộ album khách hàng của bạn.';
        if (submitLabel) submitLabel.textContent = 'Tạo Tài Khoản Studio';
    } else {
        btnLogin.className = 'py-2 rounded-lg text-xs font-semibold bg-champagne-500 text-obsidian-950 transition';
        btnReg.className = 'py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white transition';
        nameField?.classList.add('hidden');
        if (titleEl) titleEl.textContent = 'Đăng Nhập Studio';
        if (subEl) subEl.textContent = 'Đăng nhập để tạo link chọn ảnh, mở Dashboard quản lý album và lọc file tốc độ cao.';
        if (submitLabel) submitLabel.textContent = 'Đăng Nhập Vào Studio';
    }
}

async function submitStudioAuthForm() {
    const email = (document.getElementById('auth-input-email')?.value || '').trim();
    const password = (document.getElementById('auth-input-password')?.value || '').trim();
    const name = (document.getElementById('auth-input-name')?.value || '').trim();

    const btn = document.getElementById('btn-auth-submit');
    if (btn) btn.disabled = true;

    try {
        const endpoint = APP_STATE.authMode === 'register'
            ? '/api/album-sync?action=register'
            : '/api/album-sync?action=login';

        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        const data = await res.json();

        if (!res.ok || !data.ok) {
            showToast(data.error || 'Xác thực thất bại!', 'error');
            return;
        }

        completeUserLogin(data.token, data.user);
        showToast(APP_STATE.authMode === 'register' ? 'Đăng ký tài khoản thành công!' : 'Đăng nhập thành công!', 'success');
    } catch (err) {
        showToast('Lỗi kết nối máy chủ!', 'error');
    } finally {
        if (btn) btn.disabled = false;
    }
}

function completeUserLogin(token, user) {
    APP_STATE.sessionToken = token;
    APP_STATE.currentUser = user;
    localStorage.setItem(SESSION_STORAGE_KEY, token);

    const studioInput = document.getElementById('cfg-studio-name');
    if (studioInput && !studioInput.value && user.name) {
        studioInput.value = user.name;
    }

    renderHeaderUserBadge();
    if (APP_STATE.currentTab === 'client' && APP_STATE.currentAlbumShortId) {
        loadAlbumFromServer(APP_STATE.currentAlbumShortId, APP_STATE.albumConfig.password || '');
    } else {
        switchTab(APP_STATE.currentTab === 'client' ? 'dashboard' : APP_STATE.currentTab);
    }
}

function logoutStudio() {
    APP_STATE.sessionToken = '';
    APP_STATE.currentUser = null;
    APP_STATE.isCurrentAlbumOwner = false;
    localStorage.removeItem(SESSION_STORAGE_KEY);
    renderHeaderUserBadge();
    document.getElementById('client-admin-bar')?.classList.add('hidden');
    showToast('Đã đăng xuất tài khoản Studio.', 'info');
    if (APP_STATE.currentTab !== 'client') {
        switchTab('creator');
    }
}

function toggleAvatarDropdown(panelId) {
    const target = document.getElementById(panelId);
    if (!target) return;
    const isHidden = target.classList.contains('hidden');
    document.querySelectorAll('.avatar-dropdown-panel').forEach(el => el.classList.add('hidden'));
    if (isHidden) target.classList.remove('hidden');
}

function renderHeaderUserBadge() {
    const desktopEl = document.getElementById('header-user-badge-desktop');
    const mobileEl = document.getElementById('header-user-badge-mobile');

    if (!APP_STATE.currentUser) {
        if (desktopEl) {
            desktopEl.innerHTML = `
                <button type="button" onclick="switchTab('creator')" class="px-3.5 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-champagne-300 flex items-center gap-1.5">
                    <i data-lucide="log-in" class="w-3.5 h-3.5"></i>
                    <span>Đăng nhập</span>
                </button>
            `;
        }
        if (mobileEl) {
            mobileEl.innerHTML = `
                <button type="button" onclick="switchTab('creator')" class="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-[11px] font-medium text-champagne-300">
                    Đăng nhập
                </button>
            `;
        }
        refreshIcons();
        return;
    }

    const u = APP_STATE.currentUser;
    const avatarHtml = u.picture
        ? `<img src="${escapeHtml(u.picture)}" alt="" class="w-7 h-7 rounded-full object-cover border border-champagne-400/50">`
        : `<div class="w-7 h-7 rounded-full bg-champagne-500/20 border border-champagne-400/50 text-champagne-300 text-xs font-bold flex items-center justify-center">${escapeHtml((u.name || 'S')[0].toUpperCase())}</div>`;

    const buildDropdownHtml = (panelId) => `
        <div id="${panelId}" class="avatar-dropdown-panel hidden absolute right-0 top-full mt-2 w-60 rounded-2xl bg-obsidian-900 border border-white/15 shadow-2xl py-2 z-50">
            <div class="px-4 py-2.5 border-b border-white/[0.07]">
                <p class="text-xs font-semibold text-white truncate">${escapeHtml(u.name)}</p>
                <p class="text-[11px] text-zinc-400 truncate">${escapeHtml(u.email)}</p>
            </div>
            <div class="py-1.5 px-1.5 space-y-1">
                <button type="button" onclick="switchTab('dashboard'); toggleAvatarDropdown('${panelId}')" class="w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-champagne-200 hover:bg-champagne-500/15 flex items-center gap-2.5 transition">
                    <i data-lucide="layout-dashboard" class="w-4 h-4 text-champagne-400"></i>
                    <span>Xem Dashboard Quản Lý</span>
                </button>
                <button type="button" onclick="switchTab('creator'); toggleAvatarDropdown('${panelId}')" class="w-full px-3 py-2 rounded-xl text-left text-xs font-medium text-zinc-300 hover:bg-white/[0.07] flex items-center gap-2.5 transition">
                    <i data-lucide="plus-circle" class="w-4 h-4 text-zinc-400"></i>
                    <span>Tạo Link Album Mới</span>
                </button>
                <button type="button" onclick="switchTab('filter'); toggleAvatarDropdown('${panelId}')" class="w-full px-3 py-2 rounded-xl text-left text-xs font-medium text-zinc-300 hover:bg-white/[0.07] flex items-center gap-2.5 transition">
                    <i data-lucide="folder-sync" class="w-4 h-4 text-zinc-400"></i>
                    <span>Công Cụ Lọc Ảnh Gốc</span>
                </button>
            </div>
            <div class="pt-1.5 px-1.5 border-t border-white/[0.07]">
                <button type="button" onclick="logoutStudio()" class="w-full px-3 py-2 rounded-xl text-left text-xs font-medium text-rose-400 hover:bg-rose-500/15 flex items-center gap-2.5 transition">
                    <i data-lucide="log-out" class="w-4 h-4"></i>
                    <span>Đăng Xuất</span>
                </button>
            </div>
        </div>
    `;

    if (desktopEl) {
        desktopEl.innerHTML = `
            <div class="avatar-menu-container relative">
                <button type="button" onclick="toggleAvatarDropdown('desktop-avatar-dropdown')" class="flex items-center gap-2 pl-2 pr-2.5 py-1 rounded-full bg-obsidian-900 hover:bg-obsidian-800 border border-white/[0.1] transition">
                    ${avatarHtml}
                    <span class="text-xs font-medium text-zinc-200 max-w-[110px] truncate">${escapeHtml(u.name)}</span>
                    <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-zinc-400"></i>
                </button>
                ${buildDropdownHtml('desktop-avatar-dropdown')}
            </div>
        `;
    }

    if (mobileEl) {
        mobileEl.innerHTML = `
            <div class="avatar-menu-container relative">
                <button type="button" onclick="toggleAvatarDropdown('mobile-avatar-dropdown')" class="flex items-center gap-1 p-0.5 rounded-full bg-obsidian-900 border border-white/[0.12]">
                    ${avatarHtml}
                </button>
                ${buildDropdownHtml('mobile-avatar-dropdown')}
            </div>
        `;
    }
    refreshIcons();
}

// ============================================================
// MANAGED ALBUMS DASHBOARD & ADMIN LOCK / PASSWORD CONTROLS
// ============================================================
async function fetchManagedAlbums() {
    const container = document.getElementById('managed-albums-list');
    const countEl = document.getElementById('managed-albums-count');
    if (!container || !APP_STATE.currentUser) return;

    try {
        const res = await fetch('/api/album-sync?action=list', {
            headers: { 'x-session-token': APP_STATE.sessionToken || '' }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Không thể tải danh sách album');

        const albums = data.albums || [];
        APP_STATE.managedAlbumsCache = albums;
        if (countEl) countEl.textContent = albums.length;

        if (albums.length === 0) {
            container.innerHTML = `<div class="col-span-full py-12 text-center border border-dashed border-white/[0.08] rounded-2xl text-xs text-zinc-500">Tài khoản của bạn chưa tạo album nào. Hãy bấm <strong>Tạo Album Mới</strong> để bắt đầu!</div>`;
            return;
        }

        const baseUrl = window.location.origin + window.location.pathname;
        container.innerHTML = albums.map(al => {
            const shareUrl = `${baseUrl}#id=${al.id}`;
            const dateStr = al.updatedAt ? new Date(al.updatedAt).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : '';
            return `
                <div class="pro-subcard rounded-2xl p-4 flex flex-col justify-between gap-3.5 border ${al.isLocked ? 'border-rose-500/35 bg-rose-950/10' : 'border-white/[0.07] hover:border-champagne-400/35'} transition">
                    <div class="space-y-2.5">
                        <div class="flex items-start justify-between gap-2">
                            <h3 class="font-semibold text-sm text-white line-clamp-1" title="${escapeHtml(al.title)}">${escapeHtml(al.title)}</h3>
                            <span class="px-2 py-0.5 rounded bg-white/[0.06] font-mono text-[10px] text-champagne-300 shrink-0">#${al.id}</span>
                        </div>

                        <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span class="px-2 py-0.5 rounded-full ${al.selectedCount > 0 ? 'bg-rose-500/15 text-rose-300 border border-rose-500/25 font-semibold' : 'bg-white/[0.04] text-zinc-400'}">
                                ♥ ${al.selectedCount}${al.maxSelect > 0 ? ` / ${al.maxSelect}` : ''} ảnh
                            </span>
                            ${al.feedbackCount > 0 ? `
                                <span class="px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/25 font-semibold">
                                    ⏱ ${al.feedbackCount} note
                                </span>
                            ` : ''}
                            ${al.isLocked ? `
                                <span class="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 font-semibold flex items-center gap-1">
                                    <i data-lucide="shield-off" class="w-3 h-3"></i> Đã khóa link
                                </span>
                            ` : `
                                <span class="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                                    Đang mở
                                </span>
                            `}
                            ${al.hasPassword ? `
                                <span class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/25 flex items-center gap-1">
                                    <i data-lucide="key-round" class="w-3 h-3"></i> Có pass
                                </span>
                            ` : ''}
                        </div>
                        <p class="text-[11px] text-zinc-500">Cập nhật: ${dateStr}</p>
                    </div>

                    <div class="grid grid-cols-5 gap-1.5 pt-2.5 border-t border-white/[0.06]">
                        <button type="button" onclick="openStudioReportModal('${al.id}')" title="Xem danh sách ảnh & timecode video" class="py-1.5 px-1.5 rounded-lg bg-champagne-500/20 hover:bg-champagne-500/30 text-champagne-200 text-[11px] font-semibold flex items-center justify-center gap-1">
                            <i data-lucide="list-checks" class="w-3.5 h-3.5"></i>
                            <span class="hidden sm:inline">KQ</span>
                        </button>
                        <button type="button" onclick="openAlbumSecurityModal('${al.id}')" title="Khóa link hoặc đặt mật khẩu" class="py-1.5 px-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-amber-300 text-[11px] font-medium flex items-center justify-center gap-1">
                            <i data-lucide="shield" class="w-3.5 h-3.5"></i>
                            <span class="hidden sm:inline">Khóa</span>
                        </button>
                        <button type="button" onclick="openManagedAlbum('${al.id}')" title="Mở trang album (Admin Mode)" class="py-1.5 px-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 text-[11px] font-medium flex items-center justify-center gap-1">
                            <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                            <span class="hidden sm:inline">Mở</span>
                        </button>
                        <button type="button" onclick="copyTextDirectly('${shareUrl}')" title="Copy link gửi khách" class="py-1.5 px-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 text-[11px] font-medium flex items-center justify-center gap-1">
                            <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                            <span class="hidden sm:inline">Link</span>
                        </button>
                        <button type="button" onclick="deleteManagedAlbum('${al.id}', '${escapeHtml(al.title)}')" title="Xóa album" class="py-1.5 px-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-[11px] font-medium flex items-center justify-center">
                            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
        refreshIcons();
    } catch (err) {
        container.innerHTML = `<div class="col-span-full py-6 text-center text-xs text-rose-400">${escapeHtml(err.message)}</div>`;
    }
}

function updateClientAdminBarUI() {
    const adminBar = document.getElementById('client-admin-bar');
    if (!adminBar) return;

    if (!APP_STATE.isCurrentAlbumOwner || !APP_STATE.currentAlbumShortId) {
        adminBar.classList.add('hidden');
        return;
    }

    adminBar.classList.remove('hidden');
    const isLocked = Boolean(APP_STATE.albumConfig.isLocked);
    const hasPass = Boolean(APP_STATE.albumConfig.password);

    const statusBadge = document.getElementById('admin-bar-lock-status');
    const lockLabel = document.getElementById('admin-toggle-lock-label');
    const passLabel = document.getElementById('admin-password-btn-label');

    if (statusBadge) {
        if (isLocked) {
            statusBadge.textContent = 'Đã khóa link';
            statusBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30';
        } else {
            statusBadge.textContent = 'Đang mở cho khách';
            statusBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25';
        }
    }

    if (lockLabel) {
        lockLabel.textContent = isLocked ? 'Mở Khóa Link' : 'Khóa Link';
    }
    if (passLabel) {
        passLabel.textContent = hasPass ? `Pass: ${APP_STATE.albumConfig.password}` : 'Đặt Mật Khẩu';
    }
    refreshIcons();
}

async function toggleCurrentAlbumLock() {
    if (!APP_STATE.currentAlbumShortId || !APP_STATE.isCurrentAlbumOwner) return;
    const nextLocked = !Boolean(APP_STATE.albumConfig.isLocked);

    try {
        const res = await fetch(`/api/album-sync?action=update-settings&id=${encodeURIComponent(APP_STATE.currentAlbumShortId)}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify({ isLocked: nextLocked })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Không thể cập nhật trạng thái khóa');

        APP_STATE.albumConfig.isLocked = nextLocked;
        updateClientAdminBarUI();
        showToast(nextLocked ? 'Đã khóa link! Khách sẽ không thể truy cập hoặc sửa đổi nữa.' : 'Đã mở khóa link cho khách truy cập!', nextLocked ? 'warning' : 'success');
    } catch (err) {
        showToast(err.message, 'error');
    }
}

async function openAlbumSecurityModal(shortId) {
    if (!shortId) return;
    APP_STATE.securityEditingAlbumId = shortId;

    try {
        const res = await fetch(`/api/album-sync?id=${encodeURIComponent(shortId)}`, {
            headers: { 'x-session-token': APP_STATE.sessionToken || '' }
        });
        const data = await res.json();
        if (!res.ok || !data.config) throw new Error('Không tải được thông tin bảo mật album.');

        document.getElementById('sec-modal-title').textContent = data.config.title || 'Bảo Mật & Khóa Link';
        document.getElementById('sec-input-locked').checked = Boolean(data.config.isLocked);
        document.getElementById('sec-input-password').value = data.config.password || '';

        document.getElementById('album-security-modal')?.classList.remove('hidden');
        refreshIcons();
    } catch (err) {
        showToast(err.message, 'error');
    }
}

function closeAlbumSecurityModal() {
    document.getElementById('album-security-modal')?.classList.add('hidden');
}

async function saveAlbumSecuritySettings() {
    const shortId = APP_STATE.securityEditingAlbumId;
    if (!shortId) return;

    const isLocked = document.getElementById('sec-input-locked')?.checked ?? false;
    const password = (document.getElementById('sec-input-password')?.value || '').trim();
    const btn = document.getElementById('btn-save-album-security');
    if (btn) btn.disabled = true;

    try {
        const res = await fetch(`/api/album-sync?action=update-settings&id=${encodeURIComponent(shortId)}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify({ isLocked, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Lỗi lưu cài đặt bảo mật');

        if (APP_STATE.currentAlbumShortId === shortId) {
            APP_STATE.albumConfig.isLocked = isLocked;
            APP_STATE.albumConfig.password = password;
            updateClientAdminBarUI();
        }

        closeAlbumSecurityModal();
        if (APP_STATE.currentTab === 'dashboard') {
            fetchManagedAlbums();
        }
        showToast('Đã cập nhật cài đặt khóa & mật khẩu album!', 'success');
    } catch (err) {
        showToast(err.message, 'error');
    } finally {
        if (btn) btn.disabled = false;
    }
}

async function openStudioReportModal(shortId) {
    if (!shortId) return;
    try {
        const res = await fetch(`/api/album-sync?id=${encodeURIComponent(shortId)}`, {
            headers: { 'x-session-token': APP_STATE.sessionToken || '' }
        });
        const data = await res.json();
        if (!res.ok || !data.config) throw new Error('Không tải được dữ liệu đồng bộ của album.');

        const selectedNames = Array.isArray(data.selectedNames) ? data.selectedNames : [];
        const feedbacks = Array.isArray(data.videoFeedbacks) ? data.videoFeedbacks : [];

        APP_STATE.lastReportSelectedNames = selectedNames;
        APP_STATE.lastReportFolderId = data.config.folderId || '';

        document.getElementById('report-modal-title').textContent = data.config.title || 'Kết Quả Khách Chọn';
        document.getElementById('report-photo-count').textContent = `${selectedNames.length} ảnh`;
        document.getElementById('report-video-count').textContent = `${feedbacks.length} note`;

        let reportLines = [];
        if (selectedNames.length > 0) {
            reportLines.push(`=== DANH SÁCH ẢNH KHÁCH CHỌN (${selectedNames.length} ảnh) ===`);
            reportLines.push(...selectedNames);
        } else {
            reportLines.push('=== CHƯA CÓ ẢNH NÀO ĐƯỢC CHỌN ===');
        }

        if (feedbacks.length > 0) {
            reportLines.push('');
            reportLines.push(`=== GHI CHÚ & TIMECODE SỬA VIDEO (${feedbacks.length} note) ===`);
            feedbacks.forEach((fb, i) => {
                const tc = fb.time ? `[${fb.time}] ` : '[Toàn video] ';
                reportLines.push(`${i + 1}. (${fb.videoName}) ${tc}${fb.author}: ${fb.text}`);
            });
        }

        document.getElementById('report-modal-textarea').value = reportLines.join('\n');
        document.getElementById('studio-report-modal')?.classList.remove('hidden');
        refreshIcons();
    } catch (err) {
        showToast(err.message, 'error');
    }
}

function closeStudioReportModal() {
    document.getElementById('studio-report-modal')?.classList.add('hidden');
}

function copyStudioReportText() {
    const text = document.getElementById('report-modal-textarea')?.value || '';
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
        showToast('Đã copy danh sách ảnh & timecode video!', 'success');
    });
}

function sendReportToLocalFilter(targetSourceMode = 'local') {
    if (!APP_STATE.lastReportSelectedNames || APP_STATE.lastReportSelectedNames.length === 0) {
        showToast('Album này chưa có ảnh nào được chọn để lọc!', 'warning');
        return;
    }
    closeStudioReportModal();
    switchTab('filter');
    switchFilterSourceMode(targetSourceMode);

    const textarea = document.getElementById('filter-names-input');
    if (textarea) {
        textarea.value = APP_STATE.lastReportSelectedNames.join('\n');
        parseFilterInputNames();
    }

    if (targetSourceMode === 'drive' && APP_STATE.lastReportFolderId) {
        const driveInput = document.getElementById('filter-drive-url-input');
        if (driveInput) {
            driveInput.value = `[https://drive.google.com/drive/folders/$](https://drive.google.com/drive/folders/$){APP_STATE.lastReportFolderId}`;
        }
    }

    showToast(`Đã chuyển ${APP_STATE.lastReportSelectedNames.length} mã ảnh sang Công Cụ Lọc Ảnh!`, 'success');
}

function openManagedAlbum(shortId) {
    window.location.hash = `#id=${shortId}`;
}

function copyTextDirectly(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Đã copy đường dẫn album!', 'success');
    });
}

async function deleteManagedAlbum(shortId, title) {
    if (!confirm(`Bạn có chắc muốn xóa album "${title}" khỏi hệ thống?`)) return;
    try {
        const res = await fetch(`/api/album-sync?id=${encodeURIComponent(shortId)}`, {
            method: 'DELETE',
            headers: { 'x-session-token': APP_STATE.sessionToken || '' }
        });
        if (!res.ok) throw new Error('Không thể xóa album');
        showToast('Đã xóa album thành công!', 'info');
        fetchManagedAlbums();
    } catch (err) {
        showToast(err.message, 'error');
    }
}

// ============================================================
// 1. UTILITIES & TAB ROUTING
// ============================================================
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const colors = {
        success: 'border-emerald-500/40 bg-emerald-950/90 text-emerald-100',
        error: 'border-rose-500/40 bg-rose-950/90 text-rose-100',
        warning: 'border-champagne-500/40 bg-amber-950/90 text-champagne-200',
        info: 'border-white/15 bg-obsidian-900/95 text-zinc-100'
    };
    const icons = {
        success: 'check-circle-2',
        error: 'alert-circle',
        warning: 'alert-triangle',
        info: 'info'
    };

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl border backdrop-blur-xl shadow-2xl text-xs font-medium transition-all duration-300 opacity-0 translate-y-[-8px] ${colors[type] || colors.info}`;
    toast.innerHTML = `
        <i data-lucide="${icons[type] || 'info'}" class="w-4 h-4 shrink-0"></i>
        <span class="leading-snug">${escapeHtml(message)}</span>
    `;
    container.appendChild(toast);
    refreshIcons();

    requestAnimationFrame(() => toast.classList.remove('opacity-0', 'translate-y-[-8px]'));
    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-[-8px]');
        setTimeout(() => toast.remove(), 300);
    }, 3400);
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function getBaseFileName(filename) {
    if (!filename) return '';
    const lastDot = filename.lastIndexOf('.');
    return lastDot > 0 ? filename.substring(0, lastDot) : filename;
}

function switchTab(tabName) {
    APP_STATE.currentTab = tabName;

    ['creator', 'client', 'filter'].forEach(v => {
        const btn = document.getElementById(`nav-tab-${v}`);
        if (btn) {
            if (v === tabName) {
                btn.classList.add('bg-champagne-500', 'text-obsidian-950', 'font-semibold', 'shadow-sm');
                btn.classList.remove('text-zinc-400', 'hover:text-white', 'font-medium');
            } else {
                btn.classList.remove('bg-champagne-500', 'text-obsidian-950', 'font-semibold', 'shadow-sm');
                btn.classList.add('text-zinc-400', 'hover:text-white', 'font-medium');
            }
        }
        const mBtn = document.getElementById(`nav-tab-mobile-${v}`);
        if (mBtn) {
            if (v === tabName) {
                mBtn.classList.add('bg-champagne-500', 'text-obsidian-950');
                mBtn.classList.remove('text-zinc-400');
            } else {
                mBtn.classList.remove('bg-champagne-500', 'text-obsidian-950');
                mBtn.classList.add('text-zinc-400');
            }
        }
    });

    const authGate = document.getElementById('studio-auth-gate');
    const isProtectedTab = (tabName === 'creator' || tabName === 'filter' || tabName === 'dashboard');

    if (isProtectedTab && !APP_STATE.currentUser) {
        ['view-creator', 'view-dashboard', 'view-client', 'view-filter'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
        authGate?.classList.remove('hidden');
        initGoogleSignInButton();
        refreshIcons();
        return;
    }

    authGate?.classList.add('hidden');
    ['creator', 'dashboard', 'client', 'filter'].forEach(v => {
        document.getElementById(`view-${v}`)?.classList.toggle('hidden', v !== tabName);
    });

    if (tabName === 'dashboard') {
        fetchManagedAlbums();
    } else if (tabName === 'client' && APP_STATE.photos.length === 0 && APP_STATE.videos.length === 0 && !APP_STATE.albumConfig.folderId && !APP_STATE.currentAlbumShortId) {
        loadDemoGallery(true);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshIcons();
}

// ============================================================
// 2. TAB 1: GOOGLE DRIVE CHECK & CREATE LINK
// ============================================================
function extractDriveFolderId(input) {
    if (!input) return '';
    const trimmed = input.trim();
    if (/^[a-zA-Z0-9_-]{20,}$/.test(trimmed)) return trimmed;
    const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]+)/);
    if (folderMatch) return folderMatch[1];
    const idParamMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (idParamMatch) return idParamMatch[1];
    return '';
}

function debouncedCheckDriveLink() {
    clearTimeout(APP_STATE.driveCheckTimer);
    const badge = document.getElementById('drive-check-badge');
    const inputVal = document.getElementById('cfg-drive-link')?.value || '';

    if (!inputVal.trim()) {
        if (badge) {
            badge.textContent = 'Chưa kiểm tra';
            badge.className = 'text-[11px] font-medium text-zinc-500';
        }
        return;
    }

    if (badge) {
        badge.textContent = 'Đang kiểm tra qua server...';
        badge.className = 'text-[11px] font-medium text-champagne-400';
    }
    APP_STATE.driveCheckTimer = setTimeout(() => verifyDriveFolderAccess(inputVal), 600);
}

async function verifyDriveFolderAccess(rawUrl) {
    const badge = document.getElementById('drive-check-badge');
    const folderId = extractDriveFolderId(rawUrl);

    if (!folderId) {
        if (badge) {
            badge.textContent = 'Link Drive không hợp lệ';
            badge.className = 'text-[11px] font-medium text-rose-400';
        }
        return null;
    }

    try {
        const res = await fetch(`/api/drive-proxy?action=meta&folderId=${encodeURIComponent(folderId)}`);
        const rawText = await res.text();

        let data;
        try {
            data = JSON.parse(rawText);
        } catch {
            throw new Error('Backend trả về HTML thay vì JSON (Kiểm tra lại cấu hình API trên Vercel).');
        }

        if (!res.ok || data.error) {
            const detail = data.error?.message || (typeof data.error === 'string' ? data.error : JSON.stringify(data.error));
            throw new Error(detail || `HTTP ${res.status}`);
        }

        APP_STATE.detectedDriveFolderName = data.name || '';
        if (badge) {
            badge.textContent = `Hợp lệ: "${data.name}"`;
            badge.className = 'text-[11px] font-semibold text-emerald-400';
        }
        return data;
    } catch (err) {
        if (badge) {
            badge.textContent = `Lỗi: ${err.message}`;
            badge.className = 'text-[11px] font-medium text-rose-400';
        }
        return null;
    }
}

async function generateSharePage() {
    const rawLink = document.getElementById('cfg-drive-link')?.value.trim();
    const folderId = extractDriveFolderId(rawLink);

    if (!folderId) {
        showToast('Vui lòng dán đường dẫn thư mục Google Drive hợp lệ!', 'error');
        document.getElementById('cfg-drive-link')?.focus();
        return;
    }

    const btn = document.getElementById('btn-generate-link');
    if (btn) {
        btn.disabled = true;
        btn.classList.add('opacity-70');
    }

    try {
        const folderMeta = await verifyDriveFolderAccess(rawLink);
        if (!folderMeta) {
            showToast('Không thể truy cập folder Drive. Hãy kiểm tra quyền chia sẻ công khai!', 'error');
            return;
        }

        const titleInput = document.getElementById('cfg-album-title')?.value.trim();
        const studioInput = document.getElementById('cfg-studio-name')?.value.trim();
        const maxSelectInput = parseInt(document.getElementById('cfg-max-select')?.value || '0', 10);
        const passwordInput = document.getElementById('cfg-password')?.value.trim() || '';
        const allowDownload = document.getElementById('cfg-allow-download')?.checked ?? true;
        const showFilename = document.getElementById('cfg-show-filename')?.checked ?? true;
        const noteInput = document.getElementById('cfg-note')?.value.trim() || '';

        APP_STATE.albumConfig = {
            title: titleInput || folderMeta.name || 'Album Chọn Ảnh',
            studio: studioInput || APP_STATE.currentUser?.name || 'Minimal Studio',
            folderId: folderId,
            maxSelect: isNaN(maxSelectInput) ? 0 : Math.max(0, maxSelectInput),
            password: passwordInput,
            isLocked: false,
            allowDownload: allowDownload,
            showFilename: showFilename,
            note: noteInput,
            isDemo: false
        };

        const syncRes = await fetch('/api/album-sync', {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ config: APP_STATE.albumConfig })
        });
        const syncData = await syncRes.json();

        if (!syncRes.ok || !syncData.id) {
            throw new Error(syncData.error || 'Lỗi lưu dữ liệu lên máy chủ.');
        }

        APP_STATE.currentAlbumShortId = syncData.id;
        APP_STATE.isCurrentAlbumOwner = true;
        const baseUrl = window.location.origin + window.location.pathname;
        const shareUrl = `${baseUrl}#id=${syncData.id}`;

        document.getElementById('share-empty-state')?.classList.add('hidden');
        document.getElementById('share-result-state')?.classList.remove('hidden');

        const urlInput = document.getElementById('generated-share-url');
        if (urlInput) urlInput.value = shareUrl;

        const qrContainer = document.getElementById('qrcode-canvas');
        if (qrContainer && window.QRCode) {
            qrContainer.innerHTML = '';
            new QRCode(qrContainer, {
                text: shareUrl,
                width: 176,
                height: 176,
                colorDark: '#060608',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.M
            });
        }

        showToast('Đã tạo link rút gọn & lưu vào Dashboard của bạn!', 'success');
        refreshIcons();
    } catch (err) {
        showToast(err.message || 'Có lỗi xảy ra khi tạo link!', 'error');
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.classList.remove('opacity-70');
        }
    }
}

function copyShareUrl() {
    const input = document.getElementById('generated-share-url');
    if (!input || !input.value) return;
    navigator.clipboard.writeText(input.value).then(() => {
        showToast('Đã copy đường dẫn gửi khách!', 'success');
    });
}

function downloadQRCode() {
    const qrContainer = document.getElementById('qrcode-canvas');
    if (!qrContainer) return;
    const canvas = qrContainer.querySelector('canvas');
    const img = qrContainer.querySelector('img');
    const dataUrl = canvas ? canvas.toDataURL('image/png') : (img?.src || '');
    if (!dataUrl) {
        showToast('Không tìm thấy ảnh QR để tải!', 'error');
        return;
    }
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `QR_${(APP_STATE.albumConfig.title || 'Album').replace(/\s+/g, '_')}.png`;
    a.click();
    showToast('Đã tải xuống ảnh mã QR!', 'success');
}

function previewClientGallery() {
    const shareUrl = document.getElementById('generated-share-url')?.value;
    if (shareUrl) window.location.hash = new URL(shareUrl).hash;
    else openClientAlbumView();
}

// ============================================================
// 3. URL ROUTING (#id=...) & CLIENT GALLERY LOADER
// ============================================================
async function handleUrlHashRouting() {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#id=')) return;

    const shortId = hash.substring(4).split('&')[0].trim();
    if (!shortId) return;

    APP_STATE.currentAlbumShortId = shortId;
    await loadAlbumFromServer(shortId, '');
}

async function loadAlbumFromServer(shortId, passwordAttempt = '') {
    switchTab('client');

    const linkLockedEl = document.getElementById('client-link-locked-gate');
    const gateEl = document.getElementById('client-password-gate');
    const mainEl = document.getElementById('client-gallery-main');
    const bottomBar = document.getElementById('client-bottom-bar');
    const loadingEl = document.getElementById('gallery-loading-state');
    const errorEl = document.getElementById('gallery-error-state');

    errorEl?.classList.add('hidden');
    linkLockedEl?.classList.add('hidden');
    gateEl?.classList.add('hidden');
    mainEl?.classList.remove('hidden');
    loadingEl?.classList.remove('hidden');

    try {
        const query = `/api/album-sync?id=${encodeURIComponent(shortId)}${passwordAttempt ? `&p=${encodeURIComponent(passwordAttempt)}` : ''}`;
        const res = await fetch(query, {
            headers: { 'x-session-token': APP_STATE.sessionToken || '' }
        });
        const data = await res.json();

        // Trường hợp Admin đã khóa link tạm thời
        if (res.status === 423 && data.linkLocked) {
            loadingEl?.classList.add('hidden');
            mainEl?.classList.add('hidden');
            bottomBar?.classList.add('hidden');
            linkLockedEl?.classList.remove('hidden');
            return;
        }

        // Trường hợp yêu cầu mật khẩu
        if (res.status === 401 && data.locked) {
            loadingEl?.classList.add('hidden');
            mainEl?.classList.add('hidden');
            bottomBar?.classList.add('hidden');
            gateEl?.classList.remove('hidden');
            if (passwordAttempt) showToast('Mật khẩu không chính xác!', 'error');
            return;
        }

        if (!res.ok || !data.config) {
            throw new Error(data.error || 'Không tìm thấy album hoặc link đã bị xóa.');
        }

        APP_STATE.isCurrentAlbumOwner = Boolean(data.isOwner);
        APP_STATE.albumConfig = {
            title: data.config.title || 'Album Chọn Ảnh',
            studio: data.config.studio || 'Minimal Studio',
            folderId: data.config.folderId || '',
            maxSelect: Number(data.config.maxSelect) || 0,
            password: data.config.password || passwordAttempt,
            isLocked: Boolean(data.config.isLocked),
            allowDownload: data.config.allowDownload !== false,
            showFilename: data.config.showFilename !== false,
            note: data.config.note || '',
            isDemo: false
        };

        APP_STATE.pendingSyncedSelections = Array.isArray(data.selectedNames) ? data.selectedNames : [];
        APP_STATE.pendingSyncedFeedbacks = Array.isArray(data.videoFeedbacks) ? data.videoFeedbacks : [];

        bottomBar?.classList.remove('hidden');
        updateClientAdminBarUI();
        await openClientAlbumView();
    } catch (err) {
        loadingEl?.classList.add('hidden');
        errorEl?.classList.remove('hidden');
        const msgEl = document.getElementById('gallery-error-message');
        if (msgEl) msgEl.textContent = err.message;
    }
}

function unlockClientAlbum() {
    const input = document.getElementById('client-password-input');
    if (!input || !APP_STATE.currentAlbumShortId) return;
    loadAlbumFromServer(APP_STATE.currentAlbumShortId, input.value);
}

function loadDemoGallery(silent = false) {
    APP_STATE.currentAlbumShortId = '';
    APP_STATE.isCurrentAlbumOwner = false;
    APP_STATE.albumConfig = {
        title: 'Minh & Lan — Wedding Story',
        studio: 'Minimal Atelier',
        folderId: 'DEMO_MODE',
        maxSelect: 6,
        password: '',
        isLocked: false,
        allowDownload: true,
        showFilename: true,
        note: 'Anh/chị thả tim chọn 6 ảnh chỉnh sửa và ghi chú góp ý cho video bên tab Video, sau đó bấm "Hoàn Tất & Gửi" nhé!',
        isDemo: true
    };
    APP_STATE.pendingSyncedSelections = [];
    APP_STATE.pendingSyncedFeedbacks = [];

    updateClientAdminBarUI();
    openClientAlbumView();
    if (!silent) showToast('Đang hiển thị trang khách mẫu (Ảnh + Video)', 'info');
}

async function openClientAlbumView() {
    switchTab('client');

    document.getElementById('gallery-studio-name').textContent = APP_STATE.albumConfig.studio || 'Minimal Studio';
    document.getElementById('gallery-album-title').textContent = APP_STATE.albumConfig.title || 'Album Chọn Ảnh';
    const noteEl = document.getElementById('gallery-client-note');
    if (noteEl) {
        noteEl.textContent = APP_STATE.albumConfig.note || 'Bấm biểu tượng trái tim trên từng khung hình để chọn ảnh yêu thích, sau đó nhấn "Hoàn Tất & Gửi" bên dưới.';
    }

    const dlSelectedBtn = document.getElementById('btn-download-selected');
    if (dlSelectedBtn) dlSelectedBtn.classList.toggle('hidden', !APP_STATE.albumConfig.allowDownload);

    document.getElementById('client-link-locked-gate')?.classList.add('hidden');
    document.getElementById('client-password-gate')?.classList.add('hidden');
    document.getElementById('client-gallery-main')?.classList.remove('hidden');
    document.getElementById('client-bottom-bar')?.classList.remove('hidden');

    await fetchAndRenderDriveAssets();
}

async function fetchAndRenderDriveAssets() {
    const loadingEl = document.getElementById('gallery-loading-state');
    const errorEl = document.getElementById('gallery-error-state');
    const gridWrapper = document.getElementById('client-photo-grid-wrapper');
    const videoWrapper = document.getElementById('client-video-review-wrapper');

    errorEl?.classList.add('hidden');
    gridWrapper?.classList.add('hidden');
    videoWrapper?.classList.add('hidden');
    loadingEl?.classList.remove('hidden');

    APP_STATE.selectedIds.clear();
    APP_STATE.videoFeedbacks = [];
    APP_STATE.activeFolderTab = 'ALL';
    APP_STATE.currentFilter = 'all';

    try {
        if (APP_STATE.albumConfig.isDemo || APP_STATE.albumConfig.folderId === 'DEMO_MODE') {
            APP_STATE.photos = [...DEMO_PHOTOS];
            APP_STATE.videos = [...DEMO_VIDEOS];
        } else {
            const { photos, videos } = await scanDriveFolderRecursive(APP_STATE.albumConfig.folderId, APP_STATE.albumConfig.title || 'Thư mục chính');
            APP_STATE.photos = photos;
            APP_STATE.videos = videos;
        }

        if (APP_STATE.photos.length === 0 && APP_STATE.videos.length === 0) {
            throw new Error('Thư mục Google Drive hiện không có file ảnh hoặc video nào.');
        }

        const totalBadge = document.getElementById('gallery-total-badge');
        if (totalBadge) {
            const parts = [];
            if (APP_STATE.photos.length > 0) parts.push(`${APP_STATE.photos.length} ảnh`);
            if (APP_STATE.videos.length > 0) parts.push(`${APP_STATE.videos.length} video`);
            totalBadge.textContent = parts.join(' • ');
        }

        restoreClientSessionState();
        buildFolderAndVideoTabs();

        loadingEl?.classList.add('hidden');
        switchClientContentTab(APP_STATE.photos.length > 0 ? 'ALL' : 'VIDEO');
        updateSelectionCounters();
        setupEditorReviewBanner();
    } catch (err) {
        loadingEl?.classList.add('hidden');
        errorEl?.classList.remove('hidden');
        const msgEl = document.getElementById('gallery-error-message');
        if (msgEl) msgEl.textContent = err.message || 'Không thể tải dữ liệu từ Google Drive.';
    }
}

async function listDriveChildren(folderId) {
    let allFiles = [];
    let pageToken = '';

    do {
        const url = `/api/drive-proxy?action=list&folderId=${encodeURIComponent(folderId)}${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`;
        const res = await fetch(url);
        const data = await res.json();
        if (!res.ok || data.error) {
            throw new Error(data.error?.message || data.error || 'Không thể đọc danh sách file từ Google Drive.');
        }
        if (data.files) allFiles = allFiles.concat(data.files);
        pageToken = data.nextPageToken || '';
    } while (pageToken);

    return allFiles;
}

async function scanDriveFolderRecursive(rootFolderId, rootFolderName) {
    const photos = [];
    const videos = [];

    const rootItems = await listDriveChildren(rootFolderId);
    const subfolders = rootItems.filter(f => f.mimeType === 'application/vnd.google-apps.folder');

    const processItems = (items, folderLabel) => {
        items.forEach(item => {
            if (item.mimeType.startsWith('image/')) {
                const thumbUrl = item.thumbnailLink
                    ? item.thumbnailLink.replace(/=s\d+/, '=s800')
                    : `[https://drive.google.com/thumbnail?id=$](https://drive.google.com/thumbnail?id=$){item.id}&sz=w800`;
                const fullUrl = item.thumbnailLink
                    ? item.thumbnailLink.replace(/=s\d+/, '=s2000')
                    : `[https://drive.google.com/thumbnail?id=$](https://drive.google.com/thumbnail?id=$){item.id}&sz=w2000`;
                const downloadUrl = item.webContentLink || `[https://drive.google.com/uc?export=download&id=$](https://drive.google.com/uc?export=download&id=$){item.id}`;

                photos.push({
                    id: item.id,
                    name: item.name,
                    baseName: getBaseFileName(item.name),
                    folderName: folderLabel,
                    thumbUrl,
                    fullUrl,
                    downloadUrl
                });
            } else if (item.mimeType.startsWith('video/')) {
                videos.push({
                    id: item.id,
                    name: item.name,
                    folderName: folderLabel,
                    streamUrl: `/api/drive-proxy?action=stream&fileId=${encodeURIComponent(item.id)}`,
                    embedUrl: `[https://drive.google.com/file/d/$](https://drive.google.com/file/d/$){item.id}/preview`,
                    downloadUrl: item.webContentLink || `[https://drive.google.com/uc?export=download&id=$](https://drive.google.com/uc?export=download&id=$){item.id}`
                });
            }
        });
    };

    processItems(rootItems, subfolders.length > 0 ? 'Thư mục chính' : rootFolderName);
    for (const sub of subfolders) {
        const subItems = await listDriveChildren(sub.id);
        processItems(subItems, sub.name);
    }

    return { photos, videos };
}

function getStorageKey() {
    return `minimal_atelier_v5_${APP_STATE.currentAlbumShortId || APP_STATE.albumConfig.folderId || 'demo'}`;
}

function saveClientSessionState() {
    try {
        const payload = {
            selectedNames: APP_STATE.photos.filter(p => APP_STATE.selectedIds.has(p.id)).map(p => p.name),
            videoFeedbacks: APP_STATE.videoFeedbacks
        };
        localStorage.setItem(getStorageKey(), JSON.stringify(payload));
    } catch (e) {}

    if (APP_STATE.currentAlbumShortId) {
        clearTimeout(APP_STATE.autoSyncTimer);
        APP_STATE.autoSyncTimer = setTimeout(() => {
            syncSelectionToServer().catch(() => {});
        }, 800);
    }
}

function restoreClientSessionState() {
    if (APP_STATE.pendingSyncedSelections.length > 0 || APP_STATE.pendingSyncedFeedbacks.length > 0) {
        const targetSet = new Set(APP_STATE.pendingSyncedSelections.map(n => n.toLowerCase()));
        APP_STATE.photos.forEach(p => {
            if (targetSet.has(p.name.toLowerCase()) || targetSet.has(p.baseName.toLowerCase())) {
                APP_STATE.selectedIds.add(p.id);
            }
        });
        APP_STATE.videoFeedbacks = [...APP_STATE.pendingSyncedFeedbacks];
        return;
    }

    try {
        const raw = localStorage.getItem(getStorageKey());
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.selectedNames)) {
            const nameSet = new Set(parsed.selectedNames.map(n => n.toLowerCase()));
            APP_STATE.photos.forEach(p => {
                if (nameSet.has(p.name.toLowerCase())) APP_STATE.selectedIds.add(p.id);
            });
        }
        if (Array.isArray(parsed.videoFeedbacks)) {
            APP_STATE.videoFeedbacks = parsed.videoFeedbacks;
        }
    } catch (e) {}
}

// ============================================================
// 4. FOLDER TABS, PHOTO GALLERY GRID & SELECTION
// ============================================================
function buildFolderAndVideoTabs() {
    const bar = document.getElementById('client-folder-tabs-bar');
    if (!bar) return;

    const uniqueFolders = [...new Set(APP_STATE.photos.map(p => p.folderName))];
    APP_STATE.folderTabs = uniqueFolders;

    const hasMultipleFolders = uniqueFolders.length > 1;
    const hasVideos = APP_STATE.videos.length > 0;

    if (!hasMultipleFolders && !hasVideos) {
        bar.classList.add('hidden');
        return;
    }

    bar.classList.remove('hidden');
    let html = '';

    if (APP_STATE.photos.length > 0) {
        html += `
            <button type="button" onclick="switchClientContentTab('ALL')" data-folder-tab="ALL"
                class="folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-champagne-500 text-obsidian-950">
                <i data-lucide="images" class="w-3.5 h-3.5"></i>
                <span>Tất cả ảnh (${APP_STATE.photos.length})</span>
            </button>
        `;
        if (hasMultipleFolders) {
            uniqueFolders.forEach(folderName => {
                const count = APP_STATE.photos.filter(p => p.folderName === folderName).length;
                html += `
                    <button type="button" onclick="switchClientContentTab('${escapeHtml(folderName)}')" data-folder-tab="${escapeHtml(folderName)}"
                        class="folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-obsidian-900/90 text-zinc-300 border border-white/[0.07] hover:border-champagne-400/35">
                        <i data-lucide="folder" class="w-3.5 h-3.5 text-champagne-400"></i>
                        <span>${escapeHtml(folderName)} (${count})</span>
                    </button>
                `;
            });
        }
    }

    if (hasVideos) {
        html += `
            <button type="button" onclick="switchClientContentTab('VIDEO')" data-folder-tab="VIDEO"
                class="folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-sky-500/15 text-sky-300 border border-sky-400/30 hover:bg-sky-500/25">
                <i data-lucide="film" class="w-3.5 h-3.5"></i>
                <span>Video Duyệt & Timecode (${APP_STATE.videos.length})</span>
            </button>
        `;
    }

    bar.innerHTML = html;
    refreshIcons();
}

function switchClientContentTab(tabKey) {
    APP_STATE.activeFolderTab = tabKey;

    document.querySelectorAll('.folder-tab-btn').forEach(btn => {
        const key = btn.getAttribute('data-folder-tab');
        if (key === tabKey) {
            btn.className = 'folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-champagne-500 text-obsidian-950 shadow-sm';
        } else if (key === 'VIDEO') {
            btn.className = 'folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-sky-500/15 text-sky-300 border border-sky-400/30 hover:bg-sky-500/25';
        } else {
            btn.className = 'folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-obsidian-900/90 text-zinc-300 border border-white/[0.07] hover:border-champagne-400/35';
        }
    });

    const photoToolbar = document.getElementById('client-photo-toolbar');
    const photoWrapper = document.getElementById('client-photo-grid-wrapper');
    const videoWrapper = document.getElementById('client-video-review-wrapper');

    if (tabKey === 'VIDEO') {
        photoToolbar?.classList.add('hidden');
        photoWrapper?.classList.add('hidden');
        videoWrapper?.classList.remove('hidden');
        initVideoReviewWorkspace();
    } else {
        photoToolbar?.classList.remove('hidden');
        photoWrapper?.classList.remove('hidden');
        videoWrapper?.classList.add('hidden');
        renderGalleryGrid();
    }
    refreshIcons();
}

function setGalleryFilter(filterMode) {
    APP_STATE.currentFilter = filterMode;
    ['all', 'selected', 'unselected'].forEach(mode => {
        const btn = document.getElementById(`filter-pill-${mode}`);
        if (!btn) return;
        if (mode === filterMode) {
            btn.classList.add('bg-zinc-800', 'text-white');
            btn.classList.remove('text-zinc-400');
        } else {
            btn.classList.remove('bg-zinc-800', 'text-white');
            btn.classList.add('text-zinc-400');
        }
    });
    renderGalleryGrid();
}

function renderGalleryGrid() {
    const grid = document.getElementById('gallery-photo-grid');
    if (!grid) return;

    const searchQuery = (document.getElementById('gallery-search-input')?.value || '').trim().toLowerCase();
    const folderPhotos = APP_STATE.activeFolderTab === 'ALL'
        ? APP_STATE.photos
        : APP_STATE.photos.filter(p => p.folderName === APP_STATE.activeFolderTab);

    const selectedInScope = folderPhotos.filter(p => APP_STATE.selectedIds.has(p.id)).length;
    document.getElementById('count-all').textContent = folderPhotos.length;
    document.getElementById('count-selected-pill').textContent = selectedInScope;
    document.getElementById('count-unselected').textContent = folderPhotos.length - selectedInScope;

    const filtered = folderPhotos.filter(photo => {
        const isSel = APP_STATE.selectedIds.has(photo.id);
        if (APP_STATE.currentFilter === 'selected' && !isSel) return false;
        if (APP_STATE.currentFilter === 'unselected' && isSel) return false;
        if (searchQuery && !photo.name.toLowerCase().includes(searchQuery)) return false;
        return true;
    });

    APP_STATE.filteredPhotosCache = filtered;

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full py-16 text-center text-zinc-500 text-xs">Không tìm thấy khung hình nào phù hợp.</div>`;
        return;
    }

    grid.innerHTML = filtered.map((photo, idx) => {
        const isSelected = APP_STATE.selectedIds.has(photo.id);
        return `
            <div data-photo-id="${photo.id}"
                class="photo-card group relative rounded-2xl overflow-hidden bg-obsidian-900 border ${isSelected ? 'border-rose-500/80 ring-2 ring-rose-500/30' : 'border-white/[0.07]'} flex flex-col">
                <div onclick="openLightbox(${idx})" class="relative aspect-[3/4] bg-obsidian-950 overflow-hidden cursor-zoom-in">
                    <img src="${photo.thumbUrl}" alt="${escapeHtml(photo.name)}" loading="lazy" class="photo-card-img w-full h-full object-cover">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    <button type="button" onclick="event.stopPropagation(); togglePhotoSelection('${photo.id}', this)" aria-label="Chọn ảnh"
                        class="absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition ${isSelected ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40' : 'bg-black/45 hover:bg-black/70 text-white/90 border border-white/15'}">
                        <i data-lucide="heart" class="w-4 h-4 ${isSelected ? 'fill-white' : ''}"></i>
                    </button>
                    ${APP_STATE.albumConfig.allowDownload ? `
                        <a href="${photo.downloadUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="Tải ảnh gốc"
                            class="hidden sm:flex absolute top-2.5 left-2.5 z-10 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 text-white/90 border border-white/15 backdrop-blur-md items-center justify-center opacity-0 group-hover:opacity-100 transition">
                            <i data-lucide="download" class="w-3.5 h-3.5"></i>
                        </a>
                    ` : ''}
                </div>
                ${APP_STATE.albumConfig.showFilename ? `
                    <div onclick="togglePhotoSelection('${photo.id}')" class="px-2.5 py-2 bg-obsidian-900/95 flex items-center justify-between gap-1.5 cursor-pointer border-t border-white/[0.04]">
                        <span class="text-[11px] font-mono ${isSelected ? 'text-rose-300 font-semibold' : 'text-zinc-400'} truncate">${escapeHtml(photo.name)}</span>
                        <span class="w-2 h-2 rounded-full shrink-0 ${isSelected ? 'bg-rose-500' : 'bg-zinc-700'}"></span>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
    refreshIcons();
}

function togglePhotoSelection(photoId, btnEl = null) {
    if (APP_STATE.selectedIds.has(photoId)) {
        APP_STATE.selectedIds.delete(photoId);
    } else {
        APP_STATE.selectedIds.add(photoId);
        if (btnEl) {
            btnEl.classList.add('animate-heart');
            setTimeout(() => btnEl.classList.remove('animate-heart'), 350);
        }
    }
    saveClientSessionState();
    updateSelectionCounters();
    renderGalleryGrid();
    updateLightboxSelectionUI();
}

function clearAllSelections() {
    if (APP_STATE.selectedIds.size === 0) return;
    APP_STATE.selectedIds.clear();
    saveClientSessionState();
    updateSelectionCounters();
    renderGalleryGrid();
    showToast('Đã bỏ chọn toàn bộ ảnh!', 'info');
}

function updateSelectionCounters() {
    const count = APP_STATE.selectedIds.size;
    const max = APP_STATE.albumConfig.maxSelect || 0;

    const countEl = document.getElementById('bar-selected-count');
    const limitTextEl = document.getElementById('bar-max-limit-text');
    const overBadge = document.getElementById('bar-over-limit-badge');
    const progressEl = document.getElementById('bar-progress-fill');
    const videoBadge = document.getElementById('bar-video-fb-badge');

    if (countEl) countEl.textContent = count;

    if (max > 0) {
        if (limitTextEl) limitTextEl.textContent = ` / ${max} ảnh`;
        if (progressEl) progressEl.style.width = `${Math.min(100, Math.round((count / max) * 100))}%`;
        if (overBadge) overBadge.classList.toggle('hidden', count <= max);
    } else {
        if (limitTextEl) limitTextEl.textContent = ` ảnh (Không giới hạn)`;
        const total = APP_STATE.photos.length || 1;
        if (progressEl) progressEl.style.width = `${Math.min(100, Math.round((count / total) * 100))}%`;
        if (overBadge) overBadge.classList.add('hidden');
    }

    if (videoBadge) {
        const fbCount = APP_STATE.videoFeedbacks.length;
        videoBadge.textContent = `${fbCount} note video`;
        videoBadge.classList.toggle('hidden', fbCount === 0);
    }
}

function downloadSelectedPhotos() {
    const selected = APP_STATE.photos.filter(p => APP_STATE.selectedIds.has(p.id));
    if (selected.length === 0) {
        showToast('Bạn chưa chọn ảnh nào để tải!', 'warning');
        return;
    }
    showToast(`Đang mở tải xuống ${selected.length} ảnh đã chọn...`, 'info');
    selected.slice(0, 10).forEach((photo, index) => {
        setTimeout(() => window.open(photo.downloadUrl, '_blank', 'noopener'), index * 450);
    });
}

// ============================================================
// 5. LIGHTBOX FULLSCREEN VIEWER
// ============================================================
function openLightbox(index) {
    if (!APP_STATE.filteredPhotosCache?.length) return;
    APP_STATE.lightboxIndex = Math.max(0, Math.min(index, APP_STATE.filteredPhotosCache.length - 1));
    document.getElementById('lightbox-modal')?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderLightboxCurrentPhoto();
    refreshIcons();
}

function closeLightbox() {
    document.getElementById('lightbox-modal')?.classList.add('hidden');
    document.body.style.overflow = '';
}

function navigateLightbox(delta) {
    const total = APP_STATE.filteredPhotosCache.length;
    if (total === 0) return;
    APP_STATE.lightboxIndex = (APP_STATE.lightboxIndex + delta + total) % total;
    renderLightboxCurrentPhoto();
}

function renderLightboxCurrentPhoto() {
    const list = APP_STATE.filteredPhotosCache;
    const photo = list[APP_STATE.lightboxIndex];
    if (!photo) return;

    const imgEl = document.getElementById('lightbox-img');
    if (imgEl) {
        imgEl.style.opacity = '0.4';
        imgEl.src = photo.fullUrl;
        imgEl.onload = () => { imgEl.style.opacity = '1'; };
    }
    document.getElementById('lightbox-counter').textContent = `${APP_STATE.lightboxIndex + 1} / ${list.length}`;
    document.getElementById('lightbox-filename').textContent = photo.name;
    document.getElementById('lightbox-folder-badge').textContent = photo.folderName;

    const dlBtn = document.getElementById('lightbox-download-btn');
    if (dlBtn) {
        dlBtn.href = photo.downloadUrl;
        dlBtn.classList.toggle('hidden', !APP_STATE.albumConfig.allowDownload);
    }
    updateLightboxSelectionUI();
}

function updateLightboxSelectionUI() {
    const photo = APP_STATE.filteredPhotosCache[APP_STATE.lightboxIndex];
    if (!photo) return;
    const isSelected = APP_STATE.selectedIds.has(photo.id);
    const btn = document.getElementById('lightbox-select-btn');
    const label = document.getElementById('lightbox-select-label');
    const heart = document.getElementById('lightbox-heart-icon');

    if (btn) {
        btn.className = isSelected
            ? 'flex-1 sm:flex-initial justify-center px-6 py-3 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm transition flex items-center gap-2 bg-rose-500 text-white border border-rose-400 shadow-lg shadow-rose-500/30'
            : 'flex-1 sm:flex-initial justify-center px-6 py-3 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm transition flex items-center gap-2 bg-zinc-800 text-white border border-zinc-700 hover:bg-zinc-700';
    }
    if (label) label.textContent = isSelected ? 'Đã chọn ảnh này' : 'Chọn ảnh này';
    if (heart) heart.classList.toggle('fill-white', isSelected);
}

function toggleCurrentLightboxSelection() {
    const photo = APP_STATE.filteredPhotosCache[APP_STATE.lightboxIndex];
    if (photo) togglePhotoSelection(photo.id);
}

function setupKeyboardAndTouchListeners() {
    document.addEventListener('keydown', (e) => {
        const lb = document.getElementById('lightbox-modal');
        if (!lb || lb.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') navigateLightbox(-1);
        else if (e.key === 'ArrowRight') navigateLightbox(1);
        else if (e.key === ' ') {
            e.preventDefault();
            toggleCurrentLightboxSelection();
        }
    });

    const stage = document.getElementById('lightbox-stage');
    if (stage) {
        let touchStartX = 0;
        stage.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
        stage.addEventListener('touchend', (e) => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 45) navigateLightbox(diff > 0 ? -1 : 1);
        }, { passive: true });
    }
}

// ============================================================
// 6. VIDEO REVIEW, AUTO TIMECODE CAPTURE & SYNC
// ============================================================
let lockedDraftTimecode = null;

function formatSecondsToTimecode(sec) {
    const totalSecs = Math.max(0, Math.floor(sec));
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    if (hrs > 0) {
        return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function parseTimecodeToSeconds(tcStr) {
    if (!tcStr) return null;
    const parts = tcStr.trim().split(':').map(n => parseInt(n, 10));
    if (parts.some(isNaN)) return null;
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return null;
}

function updateLiveTimecodeBadge(tcStr, isLocked = false) {
    const textEl = document.getElementById('live-video-timecode-text');
    const pillEl = document.getElementById('live-video-timecode-pill');
    if (textEl) textEl.textContent = tcStr || '00:00';
    if (pillEl) {
        pillEl.className = isLocked
            ? 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 font-mono text-[11px] font-semibold text-emerald-300'
            : 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/30 font-mono text-[11px] font-semibold text-sky-300';
    }
}

function captureVideoTimestampOnType() {
    const input = document.getElementById('video-feedback-input');
    const html5Player = document.getElementById('studio-video-player');
    if (!html5Player || html5Player.classList.contains('hidden')) return;

    if (input && input.value.trim() === '') {
        lockedDraftTimecode = null;
    }

    if (lockedDraftTimecode === null && !isNaN(html5Player.currentTime)) {
        lockedDraftTimecode = formatSecondsToTimecode(html5Player.currentTime);
        updateLiveTimecodeBadge(lockedDraftTimecode, true);
    }
}

function initVideoReviewWorkspace() {
    if (APP_STATE.videos.length === 0) return;

    const html5Player = document.getElementById('studio-video-player');
    const iframePlayer = document.getElementById('studio-video-iframe');

    if (html5Player && !html5Player.dataset.tcBound) {
        html5Player.dataset.tcBound = '1';

        const onTimeChange = () => {
            if (lockedDraftTimecode === null && !isNaN(html5Player.currentTime)) {
                updateLiveTimecodeBadge(formatSecondsToTimecode(html5Player.currentTime), false);
            }
        };
        html5Player.addEventListener('timeupdate', onTimeChange);
        html5Player.addEventListener('pause', onTimeChange);
        html5Player.addEventListener('seeked', onTimeChange);

        html5Player.addEventListener('error', () => {
            const video = APP_STATE.videos[APP_STATE.activeVideoIndex];
            if (video && video.embedUrl) {
                html5Player.classList.add('hidden');
                if (iframePlayer) {
                    iframePlayer.classList.remove('hidden');
                    iframePlayer.src = video.embedUrl;
                }
                updateLiveTimecodeBadge('Drive Preview', false);
            }
        });
    }

    selectActiveVideo(APP_STATE.activeVideoIndex);
}

function selectActiveVideo(index) {
    APP_STATE.activeVideoIndex = Math.max(0, Math.min(index, APP_STATE.videos.length - 1));
    const video = APP_STATE.videos[APP_STATE.activeVideoIndex];
    if (!video) return;

    lockedDraftTimecode = null;
    updateLiveTimecodeBadge('00:00', false);

    document.getElementById('active-video-name').textContent = video.name;
    const folderEl = document.getElementById('active-video-folder');
    if (folderEl) folderEl.textContent = video.folderName;

    const dlBtn = document.getElementById('active-video-download');
    if (dlBtn) {
        dlBtn.href = video.downloadUrl;
        dlBtn.classList.toggle('hidden', !APP_STATE.albumConfig.allowDownload);
    }

    const html5Player = document.getElementById('studio-video-player');
    const iframePlayer = document.getElementById('studio-video-iframe');

    if (video.streamUrl) {
        iframePlayer?.classList.add('hidden');
        if (iframePlayer) iframePlayer.src = '';
        html5Player?.classList.remove('hidden');
        if (html5Player) {
            html5Player.src = video.streamUrl;
            html5Player.load();
        }
    } else {
        html5Player?.classList.add('hidden');
        if (html5Player) { html5Player.pause(); html5Player.src = ''; }
        iframePlayer?.classList.remove('hidden');
        if (iframePlayer) iframePlayer.src = video.embedUrl;
    }

    const playlistBar = document.getElementById('video-playlist-bar');
    if (playlistBar) {
        if (APP_STATE.videos.length > 1) {
            playlistBar.classList.remove('hidden');
            playlistBar.innerHTML = APP_STATE.videos.map((v, i) => `
                <button type="button" onclick="selectActiveVideo(${i})"
                    class="px-3.5 py-2 rounded-xl text-xs font-mono transition flex items-center gap-2 shrink-0 ${i === APP_STATE.activeVideoIndex ? 'bg-champagne-500 text-obsidian-950 font-bold' : 'bg-obsidian-900 text-zinc-300 border border-white/[0.07] hover:border-champagne-400/40'}">
                    <i data-lucide="play-circle" class="w-3.5 h-3.5"></i>
                    <span>${escapeHtml(v.name)}</span>
                </button>
            `).join('');
        } else {
            playlistBar.classList.add('hidden');
        }
    }

    renderVideoFeedbackList();
    refreshIcons();
}

function seekVideoToTimecode(tcStr) {
    const secs = parseTimecodeToSeconds(tcStr);
    if (secs === null) return;
    const html5Player = document.getElementById('studio-video-player');
    if (html5Player && !html5Player.classList.contains('hidden')) {
        html5Player.currentTime = secs;
        html5Player.play().catch(() => {});
        showToast(`Đã tua video tới mốc ${tcStr}`, 'info');
    } else {
        showToast(`Mốc thời gian cần sửa: ${tcStr}`, 'info');
    }
}

function addVideoFeedbackComment() {
    const video = APP_STATE.videos[APP_STATE.activeVideoIndex];
    const input = document.getElementById('video-feedback-input');
    const authorInput = document.getElementById('video-reviewer-name');
    if (!video || !input) return;

    const text = input.value.trim();
    if (!text) {
        showToast('Vui lòng nhập nội dung góp ý trước khi thêm!', 'warning');
        input.focus();
        return;
    }

    const author = (authorInput?.value || '').trim() || 'Khách hàng';
    const html5Player = document.getElementById('studio-video-player');

    let timestamp = lockedDraftTimecode || '';
    if (!timestamp && html5Player && !html5Player.classList.contains('hidden') && !isNaN(html5Player.currentTime)) {
        timestamp = formatSecondsToTimecode(html5Player.currentTime);
    }

    APP_STATE.videoFeedbacks.push({
        id: 'fb_' + Date.now(),
        videoName: video.name,
        author: author,
        time: timestamp,
        text: text
    });

    input.value = '';
    lockedDraftTimecode = null;
    if (html5Player && !html5Player.classList.contains('hidden') && !isNaN(html5Player.currentTime)) {
        updateLiveTimecodeBadge(formatSecondsToTimecode(html5Player.currentTime), false);
    }

    saveClientSessionState();
    renderVideoFeedbackList();
    updateSelectionCounters();
    showToast(`Đã tự động đồng bộ note tại mốc ${timestamp || 'hiện tại'}!`, 'success');
}

function deleteVideoFeedback(fbId) {
    APP_STATE.videoFeedbacks = APP_STATE.videoFeedbacks.filter(f => f.id !== fbId);
    saveClientSessionState();
    renderVideoFeedbackList();
    updateSelectionCounters();
}

function clearVideoFeedbacks() {
    const video = APP_STATE.videos[APP_STATE.activeVideoIndex];
    if (!video) return;
    APP_STATE.videoFeedbacks = APP_STATE.videoFeedbacks.filter(f => f.videoName !== video.name);
    saveClientSessionState();
    renderVideoFeedbackList();
    updateSelectionCounters();
    showToast('Đã xóa ghi chú của video hiện tại!', 'info');
}

function renderVideoFeedbackList() {
    const listEl = document.getElementById('video-feedback-list');
    const countEl = document.getElementById('video-feedback-count');
    if (!listEl) return;

    const video = APP_STATE.videos[APP_STATE.activeVideoIndex];
    const items = video
        ? APP_STATE.videoFeedbacks.filter(f => f.videoName === video.name)
        : APP_STATE.videoFeedbacks;

    if (countEl) countEl.textContent = items.length;

    if (items.length === 0) {
        listEl.innerHTML = `<div class="py-10 text-center border border-dashed border-white/[0.07] rounded-2xl text-xs text-zinc-500 px-4">Chưa có ghi chú nào cho video này.<br>Chỉ cần gõ góp ý bên dưới video, hệ thống sẽ tự động bắt mốc thời gian.</div>`;
        return;
    }

    listEl.innerHTML = items.map((fb, idx) => `
        <div class="pro-subcard rounded-2xl p-3.5 space-y-1.5 border border-white/[0.06]">
            <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 flex-wrap">
                    <span class="px-2 py-0.5 rounded bg-champagne-500/15 text-champagne-300 font-mono text-[10px] font-bold">#${idx + 1}</span>
                    ${fb.time ? `
                        <button type="button" onclick="seekVideoToTimecode('${escapeHtml(fb.time)}')" title="Bấm để tua video tới đúng mốc giờ này"
                            class="px-2 py-0.5 rounded bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/30 text-sky-300 font-mono text-[10px] font-semibold flex items-center gap-1 transition">
                            <i data-lucide="play" class="w-2.5 h-2.5"></i>
                            <span>${escapeHtml(fb.time)}</span>
                        </button>
                    ` : ''}
                    <span class="text-[11px] font-semibold text-zinc-300">${escapeHtml(fb.author)}</span>
                </div>
                <button type="button" onclick="deleteVideoFeedback('${fb.id}')" class="text-zinc-500 hover:text-rose-400 transition" title="Xóa note này">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
            </div>
            <p class="text-xs text-zinc-200 leading-relaxed">${escapeHtml(fb.text)}</p>
        </div>
    `).join('');
    refreshIcons();
}

function setupEditorReviewBanner() {
    const banner = document.getElementById('editor-review-banner');
    if (APP_STATE.pendingSyncedSelections.length > 0 || APP_STATE.pendingSyncedFeedbacks.length > 0) {
        banner?.classList.remove('hidden');
    } else {
        banner?.classList.add('hidden');
    }
}

function exitEditorReadOnlyMode() {
    document.getElementById('editor-review-banner')?.classList.add('hidden');
}

async function syncSelectionToServer() {
    if (!APP_STATE.currentAlbumShortId) return true;
    const selectedNames = APP_STATE.photos.filter(p => APP_STATE.selectedIds.has(p.id)).map(p => p.name);

    const res = await fetch(`/api/album-sync?id=${encodeURIComponent(APP_STATE.currentAlbumShortId)}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({
            selectedNames: selectedNames,
            videoFeedbacks: APP_STATE.videoFeedbacks
        })
    });
    return res.ok;
}

function copyEditorReviewLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        showToast('Đã copy Link dự án (dữ liệu đã đồng bộ lên server)!', 'success');
    });
}

// ============================================================
// 7. EXPORT MODAL
// ============================================================
async function openExportSelectionModal() {
    const selectedCount = APP_STATE.selectedIds.size;
    const fbCount = APP_STATE.videoFeedbacks.length;

    if (selectedCount === 0 && fbCount === 0) {
        showToast('Bạn chưa chọn ảnh hoặc thêm ghi chú video nào!', 'warning');
        return;
    }

    if (APP_STATE.currentAlbumShortId) {
        const synced = await syncSelectionToServer();
        if (synced) {
            showToast('Đã đồng bộ lựa chọn ảnh & timecode video lên Studio!', 'success');
        }
    }

    document.getElementById('export-modal-count').textContent = selectedCount;
    const syncedInput = document.getElementById('export-synced-url');
    if (syncedInput) syncedInput.value = window.location.href;

    updateExportTextarea();
    document.getElementById('export-modal')?.classList.remove('hidden');
    refreshIcons();
}

function closeExportModal() {
    document.getElementById('export-modal')?.classList.add('hidden');
}

function updateExportTextarea() {
    const textarea = document.getElementById('export-result-textarea');
    if (!textarea) return;

    const extMode = document.getElementById('export-ext-mode')?.value || 'with-ext';
    const sepMode = document.getElementById('export-sep-mode')?.value || 'newline';

    const selectedPhotos = APP_STATE.photos.filter(p => APP_STATE.selectedIds.has(p.id));
    const formatName = (p) => (extMode === 'no-ext' ? p.baseName : p.name);

    let photoSection = '';
    if (selectedPhotos.length > 0) {
        if (sepMode === 'comma') {
            photoSection = selectedPhotos.map(formatName).join(', ');
        } else if (sepMode === 'lightroom') {
            photoSection = selectedPhotos.map(p => p.baseName).join(', ');
        } else if (sepMode === 'by-folder') {
            const grouped = {};
            selectedPhotos.forEach(p => {
                if (!grouped[p.folderName]) grouped[p.folderName] = [];
                grouped[p.folderName].push(formatName(p));
            });
            photoSection = Object.entries(grouped)
                .map(([folder, names]) => `[${folder}] (${names.length} ảnh)\n${names.join('\n')}`)
                .join('\n\n');
        } else {
            photoSection = selectedPhotos.map(formatName).join('\n');
        }
    }

    let videoSection = '';
    if (APP_STATE.videoFeedbacks.length > 0) {
        const lines = APP_STATE.videoFeedbacks.map((fb, idx) => {
            const timeTag = fb.time ? `[${fb.time}] ` : '';
            return `${idx + 1}. (${fb.videoName}) ${timeTag}${fb.author}: ${fb.text}`;
        });
        videoSection = `\n\n--- GHI CHÚ & TIMECODE SỬA VIDEO (${APP_STATE.videoFeedbacks.length}) ---\n${lines.join('\n')}`;
    }

    textarea.value = `${photoSection}${videoSection}`.trim();
}

function copyExportedList() {
    const textarea = document.getElementById('export-result-textarea');
    if (!textarea || !textarea.value) return;
    navigator.clipboard.writeText(textarea.value).then(() => {
        showToast('Đã copy danh sách ảnh & timecode gửi Studio!', 'success');
    });
}

function downloadTxtList() {
    const textarea = document.getElementById('export-result-textarea');
    if (!textarea || !textarea.value) return;
    const blob = new Blob([textarea.value], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Danh_Sach_Chon_${(APP_STATE.albumConfig.title || 'Album').replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống file .TXT!', 'success');
}

// ============================================================
// 8. TAB 3: FILE FILTER & COPIER (LOCAL DISK + GOOGLE DRIVE ZIP)
// ============================================================
const RAW_EXTENSIONS = new Set(['cr2', 'cr3', 'arw', 'nef', 'nrw', 'raf', 'dng', 'orf', 'rw2', 'pef', 'srw']);
const IMG_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'heic', 'webp', 'tif', 'tiff']);

function switchFilterSourceMode(mode) {
    const btnLocal = document.getElementById('filter-source-btn-local');
    const btnDrive = document.getElementById('filter-source-btn-drive');
    const panelLocal = document.getElementById('filter-mode-local-panel');
    const panelDrive = document.getElementById('filter-mode-drive-panel');

    if (mode === 'drive') {
        btnDrive.className = 'py-2.5 px-3 rounded-lg text-xs font-semibold bg-champagne-500 text-obsidian-950 transition flex items-center justify-center gap-2';
        btnLocal.className = 'py-2.5 px-3 rounded-lg text-xs font-medium text-zinc-400 hover:text-white transition flex items-center justify-center gap-2';
        panelLocal?.classList.add('hidden');
        panelDrive?.classList.remove('hidden');

        // Tự động điền link Drive hiện tại nếu ô nhập đang trống
        const driveInput = document.getElementById('filter-drive-url-input');
        if (driveInput && !driveInput.value && APP_STATE.albumConfig.folderId && APP_STATE.albumConfig.folderId !== 'DEMO_MODE') {
            driveInput.value = `[https://drive.google.com/drive/folders/$](https://drive.google.com/drive/folders/$){APP_STATE.albumConfig.folderId}`;
        }
    } else {
        btnLocal.className = 'py-2.5 px-3 rounded-lg text-xs font-semibold bg-champagne-500 text-obsidian-950 transition flex items-center justify-center gap-2';
        btnDrive.className = 'py-2.5 px-3 rounded-lg text-xs font-medium text-zinc-400 hover:text-white transition flex items-center justify-center gap-2';
        panelDrive?.classList.add('hidden');
        panelLocal?.classList.remove('hidden');
    }
    refreshIcons();
}

function importCurrentSessionSelections() {
    const selected = APP_STATE.photos.filter(p => APP_STATE.selectedIds.has(p.id));
    if (selected.length === 0) {
        showToast('Chưa có ảnh nào được chọn ở Tab Khách!', 'warning');
        return;
    }
    const textarea = document.getElementById('filter-names-input');
    if (textarea) {
        textarea.value = selected.map(p => p.name).join('\n');
        parseFilterInputNames();
        showToast(`Đã nhập ${selected.length} mã ảnh từ Tab Khách!`, 'success');
    }
}

function parseFilterInputNames() {
    const raw = document.getElementById('filter-names-input')?.value || '';
    const tokens = raw
        .split(/[\n,;|\t]+/)
        .map(s => s.trim())
        .filter(s => s.length > 0 && !s.startsWith('---') && !s.startsWith('[') && !s.startsWith('==='));

    const targetSet = new Set();
    tokens.forEach(token => {
        const clean = token.replace(/^["']|["']$/g, '').trim();
        if (clean) {
            targetSet.add(clean.toLowerCase());
            targetSet.add(getBaseFileName(clean).toLowerCase());
        }
    });
    APP_STATE.parsedFilterTargets = targetSet;

    const uniqueBaseCount = new Set(tokens.map(t => getBaseFileName(t.replace(/^["']|["']$/g, '').trim()).toLowerCase())).size;
    const countEl = document.getElementById('parsed-target-count');
    if (countEl) countEl.textContent = uniqueBaseCount;
}

function matchesExtensionFilter(filename, extType) {
    if (extType === 'all') return true;
    const dot = filename.lastIndexOf('.');
    const ext = dot > 0 ? filename.substring(dot + 1).toLowerCase() : '';
    if (extType === 'raw-only') return RAW_EXTENSIONS.has(ext);
    if (extType === 'jpg-only') return IMG_EXTENSIONS.has(ext);
    return true;
}

function appendFilterLog(message, colorClass = 'text-zinc-300') {
    const logBox = document.getElementById('filter-log-box');
    if (!logBox) return;
    const line = document.createElement('div');
    line.className = colorClass;
    line.textContent = message;
    logBox.appendChild(line);
    logBox.scrollTop = logBox.scrollHeight;
}

// --- 8A. LỌC ẢNH TỪ GOOGLE DRIVE -> ĐÓNG GÓI ZIP TẢI VỀ ---
async function collectDriveFilesRecursiveForFilter(rootFolderId, filesOut = []) {
    const items = await listDriveChildren(rootFolderId);
    for (const item of items) {
        if (item.mimeType === 'application/vnd.google-apps.folder') {
            await collectDriveFilesRecursiveForFilter(item.id, filesOut);
        } else if (!item.mimeType.startsWith('application/vnd.google-apps.')) {
            filesOut.push(item);
        }
    }
    return filesOut;
}

async function runDriveFileFilter(dryRun = false) {
    parseFilterInputNames();
    if (APP_STATE.parsedFilterTargets.size === 0) {
        showToast('Vui lòng nhập danh sách tên ảnh cần lọc!', 'warning');
        return;
    }

    const driveUrl = document.getElementById('filter-drive-url-input')?.value.trim() || '';
    const folderId = extractDriveFolderId(driveUrl);
    if (!folderId) {
        showToast('Vui lòng dán đường dẫn thư mục Google Drive hợp lệ!', 'warning');
        document.getElementById('filter-drive-url-input')?.focus();
        return;
    }

    const extType = document.getElementById('filter-drive-ext-type')?.value || 'all';
    const matchRaw = document.getElementById('filter-drive-match-raw')?.checked ?? true;

    const logBox = document.getElementById('filter-log-box');
    if (logBox) logBox.innerHTML = '';

    const statusLabel = document.getElementById('filter-status-label');
    const progressBar = document.getElementById('filter-progress-bar');
    const progressPct = document.getElementById('filter-progress-percent');
    const missingBtn = document.getElementById('btn-copy-missing-list');
    missingBtn?.classList.add('hidden');

    if (statusLabel) statusLabel.textContent = 'Đang quét toàn bộ file trên Google Drive...';
    if (progressBar) progressBar.style.width = '10%';
    if (progressPct) progressPct.textContent = '10%';
    appendFilterLog('> Đang kết nối Google Drive và quét tất cả thư mục con...', 'text-sky-300');

    try {
        const allDriveFiles = await collectDriveFilesRecursiveForFilter(folderId);
        appendFilterLog(`> Tìm thấy tổng cộng ${allDriveFiles.length} file trên Google Drive.`, 'text-zinc-400');

        const rawLines = (document.getElementById('filter-names-input')?.value || '')
            .split(/[\n,;|\t]+/)
            .map(s => s.trim().replace(/^["']|["']$/g, ''))
            .filter(s => s.length > 0 && !s.startsWith('---') && !s.startsWith('[') && !s.startsWith('==='));

        const exactSet = new Set(rawLines.map(s => s.toLowerCase()));
        const baseSet = new Set(rawLines.map(s => getBaseFileName(s).toLowerCase()));

        const matchedFiles = [];
        const foundBases = new Set();

        for (const item of allDriveFiles) {
            const fname = item.name;
            const lowerName = fname.toLowerCase();
            const lowerBase = getBaseFileName(fname).toLowerCase();
            const isMatched = matchRaw ? baseSet.has(lowerBase) : (exactSet.has(lowerName) || baseSet.has(lowerBase));

            if (isMatched && matchesExtensionFilter(fname, extType)) {
                matchedFiles.push(item);
                foundBases.add(lowerBase);
            }
        }

        const missing = rawLines.filter(line => !foundBases.has(getBaseFileName(line).toLowerCase()));
        APP_STATE.lastMissingNames = [...new Set(missing)];

        if (APP_STATE.lastMissingNames.length > 0) {
            missingBtn?.classList.remove('hidden');
            appendFilterLog(`! Thiếu ${APP_STATE.lastMissingNames.length} mã trên Drive: ${APP_STATE.lastMissingNames.join(', ')}`, 'text-rose-400');
        }

        if (matchedFiles.length === 0) {
            if (statusLabel) statusLabel.textContent = 'Không tìm thấy file nào khớp trên Google Drive.';
            if (progressBar) progressBar.style.width = '100%';
            if (progressPct) progressPct.textContent = '100%';
            showToast('Không tìm thấy file nào khớp trong folder Drive này!', 'warning');
            return;
        }

        if (dryRun) {
            if (statusLabel) statusLabel.textContent = `Quét thử xong: Khớp ${matchedFiles.length} file trên Google Drive.`;
            if (progressBar) progressBar.style.width = '100%';
            if (progressPct) progressPct.textContent = '100%';
            matchedFiles.forEach(f => appendFilterLog(`[KHỚP DRIVE] ${f.name}`, 'text-emerald-400'));
            showToast(`Tìm thấy ${matchedFiles.length} file khớp trên Google Drive!`, 'success');
            return;
        }

        if (!window.JSZip) {
            throw new Error('Thư viện nén JSZip chưa sẵn sàng. Vui lòng tải lại trang.');
        }

        const zip = new window.JSZip();
        let downloadedCount = 0;

        for (let i = 0; i < matchedFiles.length; i++) {
            const fileItem = matchedFiles[i];
            const pct = Math.round(((i + 1) / matchedFiles.length) * 90);
            if (progressBar) progressBar.style.width = `${pct}%`;
            if (progressPct) progressPct.textContent = `${pct}%`;
            if (statusLabel) statusLabel.textContent = `Đang tải từ Drive (${i + 1}/${matchedFiles.length}): ${fileItem.name}`;

            try {
                const res = await fetch(`/api/drive-proxy?action=download&fileId=${encodeURIComponent(fileItem.id)}`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const blob = await res.blob();
                zip.file(fileItem.name, blob);
                downloadedCount++;
                appendFilterLog(`[ĐÃ TẢI VÀO ZIP] ${fileItem.name}`, 'text-emerald-400');
            } catch (err) {
                appendFilterLog(`[LỖI TẢI] ${fileItem.name}: ${err.message}`, 'text-rose-400');
            }
        }

        if (downloadedCount === 0) {
            throw new Error('Không thể tải được file nào từ Drive (hãy kiểm tra quyền chia sẻ công khai của file).');
        }

        if (statusLabel) statusLabel.textContent = `Đang đóng gói ${downloadedCount} file thành gói .ZIP...`;
        if (progressBar) progressBar.style.width = '96%';
        if (progressPct) progressPct.textContent = '96%';

        const zipBlob = await zip.generateAsync({ type: 'blob' });
        const zipUrl = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = zipUrl;
        a.download = `Anh_Khach_Chon_Drive_${downloadedCount}_files.zip`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(zipUrl), 10000);

        if (progressBar) progressBar.style.width = '100%';
        if (progressPct) progressPct.textContent = '100%';
        if (statusLabel) statusLabel.textContent = `Hoàn tất! Đã đóng gói & tải xuống ${downloadedCount} file (.ZIP).`;
        showToast(`Đã tải xuống gói ZIP gồm ${downloadedCount} ảnh từ Google Drive!`, 'success');
    } catch (err) {
        if (statusLabel) statusLabel.textContent = 'Lỗi khi lọc file từ Google Drive.';
        appendFilterLog(`[LỖI] ${err.message}`, 'text-rose-400');
        showToast(err.message, 'error');
    }
}

// --- 8B. LỌC ẢNH TỪ Ổ CỨNG MÁY TÍNH ---
async function pickSourceDirectory() {
    if (!('showDirectoryPicker' in window)) {
        showToast('Trình duyệt không hỗ trợ chọn thư mục ổ cứng. Hãy dùng Chrome hoặc Edge!', 'error');
        return;
    }
    try {
        const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
        APP_STATE.sourceDirHandle = handle;
        const nameEl = document.getElementById('source-folder-name');
        if (nameEl) {
            nameEl.textContent = handle.name;
            nameEl.className = 'text-xs font-mono text-emerald-400 truncate font-semibold';
        }
        showToast(`Đã chọn thư mục nguồn: ${handle.name}`, 'success');
    } catch (e) {
        if (e.name !== 'AbortError') showToast('Không thể mở thư mục nguồn!', 'error');
    }
}

async function pickDestDirectory() {
    if (!('showDirectoryPicker' in window)) {
        showToast('Trình duyệt không hỗ trợ chọn thư mục ổ cứng!', 'error');
        return;
    }
    try {
        const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
        APP_STATE.destDirHandle = handle;
        const nameEl = document.getElementById('dest-folder-name');
        if (nameEl) {
            nameEl.textContent = handle.name;
            nameEl.className = 'text-xs font-mono text-emerald-400 truncate font-semibold';
        }
        showToast(`Đã chọn thư mục đích: ${handle.name}`, 'success');
    } catch (e) {
        if (e.name !== 'AbortError') showToast('Không thể mở thư mục đích!', 'error');
    }
}

function toggleDestFolderMode() {
    const mode = document.querySelector('input[name="dest-mode"]:checked')?.value || 'subfolder';
    document.getElementById('dest-subfolder-box')?.classList.toggle('hidden', mode !== 'subfolder');
    document.getElementById('dest-custom-box')?.classList.toggle('hidden', mode !== 'custom');
}

async function collectFilesFromDirectory(dirHandle, recursive, filesOut = []) {
    for await (const entry of dirHandle.values()) {
        if (entry.kind === 'file') filesOut.push(entry);
        else if (entry.kind === 'directory' && recursive) await collectFilesFromDirectory(entry, true, filesOut);
    }
    return filesOut;
}

async function runLocalFileFilter(dryRun = false) {
    parseFilterInputNames();
    if (APP_STATE.parsedFilterTargets.size === 0) {
        showToast('Vui lòng nhập danh sách tên ảnh cần lọc!', 'warning');
        return;
    }
    if (!APP_STATE.sourceDirHandle) {
        showToast('Vui lòng chọn thư mục ảnh gốc (Nguồn)!', 'warning');
        return;
    }

    const destMode = document.querySelector('input[name="dest-mode"]:checked')?.value || 'subfolder';
    const subfolderName = (document.getElementById('filter-subfolder-name')?.value || '').trim() || 'Anh_Khach_Chon';
    const extType = document.getElementById('filter-ext-type')?.value || 'all';
    const overwriteMode = document.getElementById('filter-overwrite-mode')?.value || 'overwrite';
    const recursive = document.getElementById('filter-recursive')?.checked ?? true;
    const matchRaw = document.getElementById('filter-match-raw')?.checked ?? true;

    let targetDestHandle = null;
    if (!dryRun) {
        if (destMode === 'subfolder') {
            targetDestHandle = await APP_STATE.sourceDirHandle.getDirectoryHandle(subfolderName, { create: true });
        } else {
            if (!APP_STATE.destDirHandle) {
                showToast('Vui lòng chọn thư mục đích!', 'warning');
                return;
            }
            targetDestHandle = APP_STATE.destDirHandle;
        }
    }

    const logBox = document.getElementById('filter-log-box');
    if (logBox) logBox.innerHTML = '';

    const statusLabel = document.getElementById('filter-status-label');
    const progressBar = document.getElementById('filter-progress-bar');
    const progressPct = document.getElementById('filter-progress-percent');
    const missingBtn = document.getElementById('btn-copy-missing-list');
    missingBtn?.classList.add('hidden');

    if (statusLabel) statusLabel.textContent = 'Đang quét danh sách file trong thư mục nguồn...';
    appendFilterLog(`> Bắt đầu ${dryRun ? 'quét thử kiểm tra' : 'quét và sao chép'} trong "${APP_STATE.sourceDirHandle.name}"...`, 'text-champagne-300');

    const allFiles = await collectFilesFromDirectory(APP_STATE.sourceDirHandle, recursive);
    const rawLines = (document.getElementById('filter-names-input')?.value || '')
        .split(/[\n,;|\t]+/)
        .map(s => s.trim().replace(/^["']|["']$/g, ''))
        .filter(s => s.length > 0 && !s.startsWith('---') && !s.startsWith('[') && !s.startsWith('==='));

    const exactSet = new Set(rawLines.map(s => s.toLowerCase()));
    const baseSet = new Set(rawLines.map(s => getBaseFileName(s).toLowerCase()));

    const matchedHandles = [];
    const foundBases = new Set();

    for (const fileHandle of allFiles) {
        const fname = fileHandle.name;
        const lowerName = fname.toLowerCase();
        const lowerBase = getBaseFileName(fname).toLowerCase();
        const isMatched = matchRaw ? baseSet.has(lowerBase) : (exactSet.has(lowerName) || baseSet.has(lowerBase));

        if (isMatched && matchesExtensionFilter(fname, extType)) {
            matchedHandles.push(fileHandle);
            foundBases.add(lowerBase);
        }
    }

    const missing = rawLines.filter(line => !foundBases.has(getBaseFileName(line).toLowerCase()));
    APP_STATE.lastMissingNames = [...new Set(missing)];

    if (APP_STATE.lastMissingNames.length > 0) {
        missingBtn?.classList.remove('hidden');
        appendFilterLog(`! Thiếu ${APP_STATE.lastMissingNames.length} mã: ${APP_STATE.lastMissingNames.join(', ')}`, 'text-rose-400');
    }

    if (matchedHandles.length === 0) {
        if (statusLabel) statusLabel.textContent = 'Không tìm thấy file nào khớp.';
        if (progressBar) progressBar.style.width = '100%';
        if (progressPct) progressPct.textContent = '100%';
        showToast('Không tìm thấy file nào khớp trong thư mục nguồn!', 'warning');
        return;
    }

    if (dryRun) {
        if (statusLabel) statusLabel.textContent = `Quét thử xong: Khớp ${matchedHandles.length} file.`;
        if (progressBar) progressBar.style.width = '100%';
        if (progressPct) progressPct.textContent = '100%';
        matchedHandles.forEach(h => appendFilterLog(`[KHỚP] ${h.name}`, 'text-emerald-400'));
        showToast(`Tìm thấy ${matchedHandles.length} file khớp!`, 'success');
        return;
    }

    let copiedCount = 0;
    let skippedCount = 0;

    for (let i = 0; i < matchedHandles.length; i++) {
        const srcHandle = matchedHandles[i];
        const pct = Math.round(((i + 1) / matchedHandles.length) * 100);
        if (progressBar) progressBar.style.width = `${pct}%`;
        if (progressPct) progressPct.textContent = `${pct}%`;
        if (statusLabel) statusLabel.textContent = `Đang chép (${i + 1}/${matchedHandles.length}): ${srcHandle.name}`;

        try {
            if (overwriteMode === 'skip') {
                try {
                    await targetDestHandle.getFileHandle(srcHandle.name, { create: false });
                    skippedCount++;
                    appendFilterLog(`[BỎ QUA] Đã tồn tại: ${srcHandle.name}`, 'text-zinc-500');
                    continue;
                } catch (_) {}
            }
            const fileData = await srcHandle.getFile();
            const destFileHandle = await targetDestHandle.getFileHandle(srcHandle.name, { create: true });
            const writable = await destFileHandle.createWritable();
            await writable.write(fileData);
            await writable.close();

            copiedCount++;
            appendFilterLog(`[ĐÃ CHÉP] ${srcHandle.name}`, 'text-emerald-400');
        } catch (err) {
            appendFilterLog(`[LỖI] ${srcHandle.name}: ${err.message}`, 'text-rose-400');
        }
    }

    if (statusLabel) {
        statusLabel.textContent = `Hoàn tất! Đã chép ${copiedCount} file${skippedCount > 0 ? `, bỏ qua ${skippedCount} file` : ''}.`;
    }
    showToast(`Hoàn tất! Đã chép ${copiedCount} file sang thư mục đích.`, 'success');
}

function copyMissingNames() {
    if (!APP_STATE.lastMissingNames?.length) return;
    navigator.clipboard.writeText(APP_STATE.lastMissingNames.join('\n')).then(() => {
        showToast(`Đã copy ${APP_STATE.lastMissingNames.length} mã ảnh bị thiếu!`, 'success');
    });
}
