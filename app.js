// ================= LoungeFinder Premium JS =================

// Constants for Status Levels
const STATUS_LEVELS = {
  '여유': { val: 1, class: 'free', color: '#10B981' },
  '보통': { val: 2, class: 'normal', color: '#F59E0B' },
  '혼잡': { val: 3, class: 'busy', color: '#F97316' },
  '만석': { val: 4, class: 'full', color: '#EF4444' }
};

// Initial Lounge Data (9 KOREA UNIV Lounges)
const INITIAL_LOUNGES = [
  {
    id: 'sk_sub_1',
    name: 'SK 미래관 지하 1층',
    features: '전원 콘센트가 구비되어 있지 않으나 소음이 적은 편으로, 노트북을 활용한 문서 작업에 적합한 환경입니다.',
    current_status: '보통',
    prev_status: '여유',
    reports: [],
    last_updated: null
  },
  {
    id: 'sk_1',
    name: 'SK 미래관 1층',
    features: '전원 콘센트는 대부분 미비하며 다소 소음이 발생할 수 있으나, 개방감이 뛰어난 공간 구조가 특징입니다.',
    current_status: '보통',
    prev_status: '보통',
    reports: [],
    last_updated: null
  },
  {
    id: 'sk_3',
    name: 'SK 미래관 3층',
    features: '전원 콘센트가 잘 구비되어 있고 소음이 없어 정숙하며, 조용하면서도 쾌적한 개방감을 제공합니다.',
    current_status: '여유',
    prev_status: '여유',
    reports: [],
    last_updated: null
  },
  {
    id: 'lib_1',
    name: '중앙 도서관 1층',
    features: '전원 콘센트는 이용하기 어려우나 소음이 없어 정숙하며, 일반 열람실과 유사한 면학 분위기가 조성되어 있습니다.',
    current_status: '혼잡',
    prev_status: '보통',
    reports: [],
    last_updated: null
  },
  {
    id: 'west_hall',
    name: '서관',
    features: '전원 콘센트가 미비하고 다소 소음이 발생할 수 있으며, 공간의 규모가 비교적 협소한 편입니다.',
    current_status: '만석',
    prev_status: '혼잡',
    reports: [],
    last_updated: null
  },
  {
    id: 'edu_hall',
    name: '교양관',
    features: '전원 콘센트는 없으나 적당한 소음이 허용되는 공간으로, 그룹 스터디 및 팀 프로젝트 진행에 적합합니다.',
    current_status: '보통',
    prev_status: '보통',
    reports: [],
    last_updated: null
  },
  {
    id: 'media_hall',
    name: '미디어관',
    features: '전원 콘센트가 구비되어 있으며, 다소 소음은 있으나 깔끔하고 현대적인 인테리어가 특징입니다.',
    current_status: '보통',
    prev_status: '혼잡',
    reports: [],
    last_updated: null
  },
  {
    id: 'intl_hall',
    name: '국제관',
    features: '전원 콘센트는 미비하나 적당한 소음이 허용되어, 개인 노트북 작업 및 팀 프로젝트 수행에 용이합니다.',
    current_status: '여유',
    prev_status: '보통',
    reports: [],
    last_updated: null
  },
  {
    id: 'student_union',
    name: '학생회관',
    features: '전원 콘센트는 구비되어 있지 않으나 자유로운 소음이 허용되며, 간단한 취식을 동반한 소통 작업에 적합합니다.',
    current_status: '보통',
    prev_status: '만석',
    reports: [],
    last_updated: null
  }
];

// App State
let state = {
  user: null, // Logged in user info
  lounges: [] // Lounge status data
};

// Key in LocalStorage
const STORAGE_KEY = 'loungefinder_app_state';

// Load State from LocalStorage
function loadState() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    try {
      state = JSON.parse(data);
    } catch (e) {
      console.error('Failed to parse local state, resetting...', e);
      resetToDefaultState();
    }
  } else {
    resetToDefaultState();
  }
}

// Reset State to Default
function resetToDefaultState() {
  state = {
    user: null,
    lounges: JSON.parse(JSON.stringify(INITIAL_LOUNGES))
  };
  saveState();
}

// Save State to LocalStorage
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ================= DOM ELEMENTS =================
const dom = {
  authSection: document.getElementById('auth-section'),
  mainSection: document.getElementById('main-section'),
  loginForm: document.getElementById('login-form'),
  usernameInput: document.getElementById('username'),
  passwordInput: document.getElementById('password'),
  
  displayUsername: document.getElementById('display-username'),
  headerPoints: document.getElementById('header-points'),
  btnLogout: document.getElementById('btn-logout'),
  
  navTabs: document.querySelectorAll('.nav-tab'),
  tabPanes: document.querySelectorAll('.tab-pane'),
  
  systemTime: document.getElementById('system-time'),
  loungeListContainer: document.getElementById('lounge-list-container'),
  
  // Profile
  profileUserid: document.getElementById('profile-userid'),
  profilePoints: document.getElementById('profile-points'),
  profileTabBtns: document.querySelectorAll('.profile-tab-btn'),
  profileSubtabPanes: document.querySelectorAll('.subtab-pane'),
  favListContainer: document.getElementById('fav-list-container'),
  alertListContainer: document.getElementById('alert-list-container'),
  couponListContainer: document.getElementById('coupon-list-container'),
  shopBuyBtns: document.querySelectorAll('.btn-buy'),
  
  // Lounge Modal
  loungeModal: document.getElementById('lounge-modal'),
  modalLoungeName: document.getElementById('modal-lounge-name'),
  modalLoungeFeatures: document.getElementById('modal-lounge-features'),
  modalCurrentBadge: document.getElementById('modal-current-badge'),
  modalPrevBadge: document.getElementById('modal-prev-badge'),
  modalReportCount: document.getElementById('modal-report-count'),
  btnReports: document.querySelectorAll('.btn-report'),
  reportMessage: document.getElementById('report-message'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  
  // Coupon Modal
  couponModal: document.getElementById('coupon-modal'),
  couponDisplayBrand: document.getElementById('coupon-display-brand'),
  couponDisplayName: document.getElementById('coupon-display-name'),
  couponDisplayCode: document.getElementById('coupon-display-code'),
  couponModalClose: document.getElementById('coupon-modal-close'),
  
  // Toast
  toastContainer: document.getElementById('toast-container')
};

// ================= TOAST SYSTEM =================
function showToast(title, desc, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = 'info';
  if (type === 'success') icon = 'check-circle';
  if (type === 'warning') icon = 'alert-triangle';
  if (type === 'danger') icon = 'alert-circle';
  
  toast.innerHTML = `
    <div class="toast-icon"><i data-lucide="${icon}"></i></div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-desc">${desc}</div>
    </div>
    <button class="toast-close">&times;</button>
  `;
  
  dom.toastContainer.appendChild(toast);
  lucide.createIcons();
  
  // Close handler
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    removeToast(toast);
  });
  
  // Auto remove
  setTimeout(() => {
    removeToast(toast);
  }, 5000);
}

function removeToast(toast) {
  toast.classList.add('removing');
  toast.addEventListener('transitionend', () => {
    toast.remove();
  });
}

// ================= AUTHENTICATION LOGIC =================
function initAuth() {
  dom.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = dom.usernameInput.value.trim();
    const password = dom.passwordInput.value.trim();
    
    if (username === 'abcd' && password === '1234') {
      // Login Success
      state.user = {
        id: username,
        points: state.user ? state.user.points : 0,
        favorites: state.user ? state.user.favorites : [],
        alerts: state.user ? state.user.alerts : {}, // { loungeId: threshold_level }
        coupons: state.user ? state.user.coupons : []
      };
      saveState();
      showToast('로그인 성공', 'LoungeFinder에 오신 것을 환영합니다!', 'success');
      showApp();
    } else {
      showToast('로그인 실패', '아이디 또는 비밀번호가 틀렸습니다. (데모 계정: abcd / 1234)', 'danger');
    }
  });
  
  dom.btnLogout.addEventListener('click', () => {
    state.user = null;
    saveState();
    showToast('로그아웃 완료', '안전하게 로그아웃되었습니다.', 'info');
    showAuth();
  });
}

function showAuth() {
  dom.authSection.classList.remove('hidden');
  dom.mainSection.classList.add('hidden');
  dom.usernameInput.value = '';
  dom.passwordInput.value = '';
}

function showApp() {
  dom.authSection.classList.add('hidden');
  dom.mainSection.classList.remove('hidden');
  
  // Bind User Info
  dom.displayUsername.textContent = state.user.id;
  dom.profileUserid.textContent = state.user.id;
  updatePointsDisplay();
  
  // Render views
  renderLoungeList();
  renderProfileSubtabs();
  lucide.createIcons();
}

function updatePointsDisplay() {
  if (!state.user) return;
  dom.headerPoints.innerHTML = `<i data-lucide="award" class="icon-sm"></i> ${state.user.points} PT`;
  dom.profilePoints.textContent = state.user.points;
  lucide.createIcons();
}

// ================= TAB NAVIGATION =================
function initTabs() {
  dom.navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      dom.navTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const targetTab = tab.getAttribute('data-tab');
      dom.tabPanes.forEach(pane => {
        if (pane.id === targetTab) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });
      
      if (targetTab === 'tab-profile') {
        renderProfileSubtabs();
      } else {
        renderLoungeList();
      }
    });
  });
  
  // Profile sub-tabs
  dom.profileTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dom.profileTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const targetSubtab = btn.getAttribute('data-subtab');
      dom.profileSubtabPanes.forEach(pane => {
        if (pane.id === targetSubtab) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });
      
      renderProfileSubtabs();
    });
  });
}

// ================= RENDER VIEWS =================

// Main Lounge Cards
function renderLoungeList() {
  dom.loungeListContainer.innerHTML = '';
  
  // Sort Lounges: Favorites first, then default order
  const sortedLounges = [...state.lounges].sort((a, b) => {
    const aFav = state.user.favorites.includes(a.id) ? 1 : 0;
    const bFav = state.user.favorites.includes(b.id) ? 1 : 0;
    if (aFav !== bFav) return bFav - aFav; // Favorite first
    return 0; // maintain order
  });
  
  sortedLounges.forEach(lounge => {
    const isFav = state.user.favorites.includes(lounge.id);
    const isAlert = lounge.id in state.user.alerts;
    const statusMeta = STATUS_LEVELS[lounge.current_status];
    
    const card = document.createElement('div');
    card.className = `lounge-card ${statusMeta.class}`;
    card.dataset.id = lounge.id;
    
    card.innerHTML = `
      <div class="card-header-row">
        <h3 class="card-title">${lounge.name}</h3>
        <div class="card-actions-top">
          <button class="btn-star ${isFav ? 'active' : ''}" title="즐겨찾기 토글" data-id="${lounge.id}">
            <i data-lucide="star"></i>
          </button>
          <button class="btn-bell ${isAlert ? 'active' : ''}" title="혼잡도 하락 시 알림 받기" data-id="${lounge.id}">
            <i data-lucide="bell"></i>
          </button>
        </div>
      </div>
      
      <div class="status-badge-row">
        <div class="status-badge-container">
          <span class="lbl-badge">현재 혼잡도</span>
          <span class="badge ${statusMeta.class}">${lounge.current_status}</span>
        </div>
        <div class="status-badge-container">
          <span class="lbl-badge">이전 혼잡도</span>
          <span class="badge ${STATUS_LEVELS[lounge.prev_status].class}">${lounge.prev_status}</span>
        </div>
      </div>
      
      <p class="card-desc">${lounge.features}</p>
      
      <div class="card-footer">
        <button class="btn btn-primary btn-block btn-open-detail" data-id="${lounge.id}">
          <i data-lucide="eye"></i> 상세 조회 및 제보
        </button>
      </div>
    `;
    
    dom.loungeListContainer.appendChild(card);
  });
  
  // Attach event listeners
  attachCardEvents();
  lucide.createIcons();
}

function attachCardEvents() {
  // Favorite Button
  document.querySelectorAll('.btn-star').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      toggleFavorite(id);
    });
  });
  
  // Alert Button
  document.querySelectorAll('.btn-bell').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      toggleAlert(id);
    });
  });
  
  // Detail button
  document.querySelectorAll('.btn-open-detail').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      openLoungeDetail(id);
    });
  });
}

// Profile tabs render
function renderProfileSubtabs() {
  if (!state.user) return;
  
  // Favorites
  dom.favListContainer.innerHTML = '';
  const favLounges = state.lounges.filter(l => state.user.favorites.includes(l.id));
  if (favLounges.length === 0) {
    dom.favListContainer.innerHTML = `<p class="item-desc" style="padding: 2rem; text-align: center;">⭐ 즐겨찾기한 라운지가 없습니다. 현황 탭에서 추가해 보세요.</p>`;
  } else {
    favLounges.forEach(l => {
      const item = document.createElement('div');
      item.className = 'fav-item';
      item.innerHTML = `
        <div class="item-info">
          <div class="item-name">${l.name}</div>
          <div class="item-desc">현재 상태: <span class="badge ${STATUS_LEVELS[l.current_status].class}">${l.current_status}</span></div>
        </div>
        <button class="btn btn-outline-danger btn-sm btn-unfav" data-id="${l.id}">해제</button>
      `;
      dom.favListContainer.appendChild(item);
    });
    
    // Unfav handler
    document.querySelectorAll('.btn-unfav').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        toggleFavorite(id);
        renderProfileSubtabs();
      });
    });
  }
  
  // Alerts
  dom.alertListContainer.innerHTML = '';
  const alertIds = Object.keys(state.user.alerts);
  if (alertIds.length === 0) {
    dom.alertListContainer.innerHTML = `<p class="item-desc" style="padding: 2rem; text-align: center;">🔔 등록된 알림이 없습니다. 라운지가 만석/혼잡할 때 알림을 걸어두세요.</p>`;
  } else {
    alertIds.forEach(id => {
      const lounge = state.lounges.find(l => l.id === id);
      if (!lounge) return;
      
      const threshold = state.user.alerts[id];
      const item = document.createElement('div');
      item.className = 'alert-item';
      item.innerHTML = `
        <div class="item-info">
          <div class="item-name">${lounge.name}</div>
          <div class="item-desc">등록 시점 혼잡도: <strong>${threshold}</strong></div>
        </div>
        <div class="item-action-row">
          <span class="alert-trigger-info">${STATUS_LEVELS[threshold].val - 1}단계 이하 대기 중</span>
          <button class="btn btn-outline-danger btn-sm btn-unalert" data-id="${id}">해제</button>
        </div>
      `;
      dom.alertListContainer.appendChild(item);
    });
    
    // Unalert handler
    document.querySelectorAll('.btn-unalert').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        toggleAlert(id);
        renderProfileSubtabs();
      });
    });
  }
  
  // Coupons
  dom.couponListContainer.innerHTML = '';
  if (state.user.coupons.length === 0) {
    dom.couponListContainer.innerHTML = `<p class="item-desc" style="padding: 2rem; text-align: center;">🎟️ 보관 중인 기프티콘 쿠폰이 없습니다. 포인트 상점에서 교환해 보세요.</p>`;
  } else {
    state.user.coupons.forEach(coupon => {
      const card = document.createElement('div');
      card.className = 'coupon-item-card';
      card.addEventListener('click', () => {
        openCouponModal(coupon);
      });
      
      card.innerHTML = `
        <div class="coupon-left">
          <div class="coupon-emoji">${coupon.emoji}</div>
        </div>
        <div class="coupon-right">
          <div>
            <div class="coupon-lbl-brand">${coupon.brand}</div>
            <div class="coupon-lbl-name">${coupon.name}</div>
          </div>
          <div class="coupon-lbl-expiry">유효기간: ${coupon.expiryDate} (사용가능)</div>
        </div>
      `;
      dom.couponListContainer.appendChild(card);
    });
  }
  
  lucide.createIcons();
}

// ================= ACTION UTILITIES =================

// Favorite toggle
function toggleFavorite(id) {
  const index = state.user.favorites.indexOf(id);
  const lounge = state.lounges.find(l => l.id === id);
  
  if (index === -1) {
    state.user.favorites.push(id);
    showToast('즐겨찾기 추가', `${lounge.name} 라운지가 즐겨찾기에 등록되었습니다.`, 'success');
  } else {
    state.user.favorites.splice(index, 1);
    showToast('즐겨찾기 해제', `${lounge.name} 라운지가 즐겨찾기에서 해제되었습니다.`, 'info');
  }
  saveState();
  
  // Refresh views
  renderLoungeList();
}

// Alert toggle
function toggleAlert(id) {
  const lounge = state.lounges.find(l => l.id === id);
  if (!lounge) return;
  
  const isAlert = id in state.user.alerts;
  
  if (isAlert) {
    delete state.user.alerts[id];
    showToast('알림 등록 해제', `${lounge.name}의 혼잡도 모니터링 알림이 비활성화되었습니다.`, 'info');
  } else {
    // If the room is already "Free", warning
    if (lounge.current_status === '여유') {
      showToast('알림 설정 불가', `${lounge.name}는 이미 가장 쾌적한 '여유' 단계이므로 알림을 설정할 필요가 없습니다.`, 'warning');
      return;
    }
    
    // Register alert with current state threshold
    state.user.alerts[id] = lounge.current_status;
    showToast('알림 등록 성공', `${lounge.name}의 혼잡도가 '${lounge.current_status}'보다 낮아지면 알려드릴게요!`, 'success');
  }
  
  saveState();
  renderLoungeList();
}

// ================= CROWD VOTING & ALGORITHM =================

let activeLoungeId = null;

function openLoungeDetail(id) {
  const lounge = state.lounges.find(l => l.id === id);
  if (!lounge) return;
  
  activeLoungeId = id;
  
  // Populate modal
  dom.modalLoungeName.textContent = lounge.name;
  dom.modalLoungeFeatures.textContent = lounge.features;
  
  // Current Badge
  dom.modalCurrentBadge.textContent = lounge.current_status;
  dom.modalCurrentBadge.className = `badge-display badge ${STATUS_LEVELS[lounge.current_status].class}`;
  
  // Prev Badge
  dom.modalPrevBadge.textContent = lounge.prev_status;
  dom.modalPrevBadge.className = `badge-display badge ${STATUS_LEVELS[lounge.prev_status].class}`;
  
  // Report count
  const reportCount = lounge.reports.length;
  dom.modalReportCount.textContent = reportCount;
  
  // Handle maximum reports limit (10)
  if (reportCount >= 10) {
    dom.btnReports.forEach(btn => btn.disabled = true);
    dom.reportMessage.classList.remove('hidden');
  } else {
    dom.btnReports.forEach(btn => btn.disabled = false);
    dom.reportMessage.classList.add('hidden');
  }
  
  dom.loungeModal.classList.remove('hidden');
}

function initLoungeModal() {
  dom.modalCloseBtn.addEventListener('click', () => {
    dom.loungeModal.classList.add('hidden');
    activeLoungeId = null;
  });
  
  dom.loungeModal.addEventListener('click', (e) => {
    if (e.target === dom.loungeModal) {
      dom.loungeModal.classList.add('hidden');
      activeLoungeId = null;
    }
  });
  
  // Submit Report
  dom.btnReports.forEach(btn => {
    btn.addEventListener('click', () => {
      const level = btn.getAttribute('data-level');
      submitReport(activeLoungeId, level);
    });
  });
}

function submitReport(loungeId, level) {
  const lounge = state.lounges.find(l => l.id === loungeId);
  if (!lounge) return;
  
  if (lounge.reports.length >= 10) {
    showToast('제보 마감', '이번 30분 타임의 제보가 마감되었습니다. 다음 타임에 참여해 주세요!', 'warning');
    return;
  }
  
  // Add report
  const newReport = {
    level: level,
    timestamp: Date.now()
  };
  lounge.reports.push(newReport);
  lounge.last_updated = Date.now();
  
  // Update state and calculate new status
  const oldStatus = lounge.current_status;
  const newStatus = calculateMajorityStatus(lounge);
  
  lounge.current_status = newStatus;
  
  // Award point (+1 PT)
  state.user.points += 1;
  saveState();
  
  showToast('제보 완료', `소중한 정보 감사드립니다! 리워드 1 PT가 지급되었습니다.`, 'success');
  updatePointsDisplay();
  
  // Trigger alarm checks if status dropped
  checkAndTriggerAlerts(lounge, oldStatus, newStatus);
  
  // Refresh modal UI
  openLoungeDetail(loungeId);
  // Refresh home lists
  renderLoungeList();
}

// Majority voting tie-break algorithm
function calculateMajorityStatus(lounge) {
  if (lounge.reports.length === 0) {
    return lounge.current_status;
  }
  
  // Count frequency
  const counts = { '여유': 0, '보통': 0, '혼잡': 0, '만석': 0 };
  lounge.reports.forEach(r => {
    counts[r.level]++;
  });
  
  // Find maximum votes
  let maxVotes = 0;
  let candidates = [];
  
  for (const [level, count] of Object.entries(counts)) {
    if (count > maxVotes) {
      maxVotes = count;
      candidates = [level];
    } else if (count === maxVotes && count > 0) {
      candidates.push(level);
    }
  }
  
  // No reports (safety net)
  if (maxVotes === 0) {
    return lounge.current_status;
  }
  
  // If there's a unique winner, return it
  if (candidates.length === 1) {
    return candidates[0];
  }
  
  // TIE-BREAKER RULE: Use the most recently reported state among the tied candidates
  // (가장 최근에 제보된 의견에 더 가중치를 두어 결정)
  let latestTime = 0;
  let winner = candidates[0];
  
  lounge.reports.forEach(r => {
    if (candidates.includes(r.level) && r.timestamp > latestTime) {
      latestTime = r.timestamp;
      winner = r.level;
    }
  });
  
  return winner;
}

// Check and trigger alerts
function checkAndTriggerAlerts(lounge, oldStatus, newStatus) {
  // Convert states to values for comparison
  const oldVal = STATUS_LEVELS[oldStatus].val;
  const newVal = STATUS_LEVELS[newStatus].val;
  
  // Condition: Only if congestion has DECREASED by 1 level or more
  if (newVal < oldVal) {
    // Check if the user has subscribed to this lounge's alert
    if (lounge.id in state.user.alerts) {
      const thresholdStatus = state.user.alerts[lounge.id];
      const thresholdVal = STATUS_LEVELS[thresholdStatus].val;
      
      // Also check if the current state is indeed lower than the registered threshold state
      if (newVal < thresholdVal) {
        showToast(
          '🔔 자리 발생 알림!',
          `즐겨찾기 하신 [${lounge.name}]의 혼잡도가 기존 '${thresholdStatus}' 단계에서 '${newStatus}' 단계로 낮아졌습니다! 지금 방문해 보세요.`,
          'success'
        );
        
        // Remove alert after triggered once
        delete state.user.alerts[lounge.id];
        saveState();
      }
    }
  }
}

// ================= POINT REWARD SHOP =================
const GIFTICON_TEMPLATES = {
  coffee: { brand: '참살이길 커피공방', name: '아이스 아메리카노 EX', emoji: '☕' },
  bread: { brand: '고대빵 본점', name: '입실렌티 크림 단팥빵', emoji: '🐯' },
  hakshik: { brand: '학생회관 식당', name: '학식 1회 이용권 (식권)', emoji: '🍱' }
};

function initShop() {
  dom.shopBuyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const itemKey = btn.getAttribute('data-item');
      const cost = parseInt(btn.getAttribute('data-cost'), 10);
      
      buyGifticon(itemKey, cost);
    });
  });
}

function buyGifticon(itemKey, cost) {
  if (!state.user) return;
  
  if (state.user.points < cost) {
    showToast('포인트 부족', `상품 교환에 필요한 포인트가 부족합니다. (필요: ${cost} PT / 보유: ${state.user.points} PT)`, 'danger');
    return;
  }
  
  // Deduct points
  state.user.points -= cost;
  
  // Create Coupon
  const template = GIFTICON_TEMPLATES[itemKey];
  const pinCode = generatePinCode();
  const expiryDate = calculateExpiryDate(90); // 90 days expiry
  
  const newCoupon = {
    id: 'coupon_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    brand: template.brand,
    name: template.name,
    emoji: template.emoji,
    code: pinCode,
    expiryDate: expiryDate
  };
  
  state.user.coupons.push(newCoupon);
  saveState();
  
  showToast('교환 성공!', `[${template.name}] 기프티콘을 성공적으로 교환했습니다. 쿠폰함을 확인하세요!`, 'success');
  updatePointsDisplay();
  
  // Open the newly purchased voucher immediately
  openCouponModal(newCoupon);
  
  // Refresh subtab views
  renderProfileSubtabs();
}

function generatePinCode() {
  const randBlock = () => Math.floor(1000 + Math.random() * 9000);
  return `${randBlock()} - ${randBlock()} - ${randBlock()}`;
}

function calculateExpiryDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}년 ${String(d.getMonth() + 1).padStart(2, '0')}월 ${String(d.getDate()).padStart(2, '0')}일`;
}

function openCouponModal(coupon) {
  dom.couponDisplayBrand.textContent = coupon.brand;
  dom.couponDisplayName.textContent = coupon.name;
  dom.couponDisplayCode.textContent = coupon.code;
  
  dom.couponModal.classList.remove('hidden');
}

function initCouponModal() {
  dom.couponModalClose.addEventListener('click', () => {
    dom.couponModal.classList.add('hidden');
  });
  dom.couponModal.addEventListener('click', (e) => {
    if (e.target === dom.couponModal) {
      dom.couponModal.classList.add('hidden');
    }
  });
}

// ================= TIME SCHEDULER (30 MIN RESET) =================
let lastResetMinute = -1;

function initScheduler() {
  // Update time display every second
  setInterval(() => {
    const now = new Date();
    
    // Display Time format
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const secs = String(now.getSeconds()).padStart(2, '0');
    dom.systemTime.textContent = `${hrs}:${mins}:${secs}`;
    
    // Check reset conditions: minutes are 00 or 30, and seconds are 00
    const currentMins = now.getMinutes();
    const currentSecs = now.getSeconds();
    
    if ((currentMins === 0 || currentMins === 30) && currentSecs === 0) {
      if (lastResetMinute !== currentMins) {
        trigger30MinReset();
        lastResetMinute = currentMins;
      }
    }
  }, 1000);
}

function trigger30MinReset() {
  state.lounges.forEach(lounge => {
    // 1. Backup current status to prev status
    const oldPrev = lounge.prev_status;
    lounge.prev_status = lounge.current_status;
    
    // 2. Reset reports count
    lounge.reports = [];
    
    // 3. Since reports are empty, the majority calculation will just maintain the current_status
    // But we check alert conditions against the transition
    checkAndTriggerAlerts(lounge, oldPrev, lounge.current_status);
  });
  
  saveState();
  
  // Notify
  showToast(
    '⏱️ 데이터 리셋 알림',
    '30분이 경과하여 실시간 제보 인원이 0명으로 초기화되고, 현 혼잡도가 이전 타임 데이터로 백업되었습니다.',
    'warning'
  );
  
  // Refresh views
  if (state.user) {
    renderLoungeList();
    renderProfileSubtabs();
    // If detail modal is open, refresh report count inside
    if (activeLoungeId) {
      openLoungeDetail(activeLoungeId);
    }
  }
}

// ================= APP INITIALIZATION =================
document.addEventListener('DOMContentLoaded', () => {
  // Load State
  loadState();
  
  // Initialize systems
  initAuth();
  initTabs();
  initLoungeModal();
  initCouponModal();
  initShop();
  initScheduler();
  
  // Decide what to show
  if (state.user) {
    showApp();
  } else {
    showAuth();
  }
});
