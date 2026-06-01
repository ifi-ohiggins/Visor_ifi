export function initSidebarUI(map) {
  // SIDEBAR IZQUIERDO COLAPSABLE (DESKTOP)
  const sidebarLeft = document.getElementById('sidebarLeft');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const mainLayout = document.querySelector('.main-layout');
  const savedCollapsed = localStorage.getItem('woll-left-collapsed') === 'true';

  if (savedCollapsed && sidebarLeft && mainLayout) {
    sidebarLeft.classList.add('collapsed');
    mainLayout.classList.add('left-collapsed');
    const toggleIcon = document.getElementById('sidebarToggleIcon');
    if (toggleIcon) toggleIcon.textContent = 'chevron_right';
  }

  if (sidebarToggle && sidebarLeft) {
    sidebarToggle.setAttribute('title', 'Colapsar panel');
    sidebarToggle.addEventListener('click', function () {
      const isCollapsed = sidebarLeft.classList.toggle('collapsed');
      if (mainLayout) mainLayout.classList.toggle('left-collapsed', isCollapsed);
      localStorage.setItem('woll-left-collapsed', isCollapsed);
      const toggleIcon = document.getElementById('sidebarToggleIcon');
      if (toggleIcon) {
        toggleIcon.textContent = isCollapsed ? 'chevron_right' : 'chevron_left';
      }
      sidebarToggle.setAttribute('title', isCollapsed ? 'Expandir panel' : 'Colapsar panel');
    });
  }

  // TABS DEL SIDEBAR DERECHO
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = {
    leyenda: document.getElementById('tab-leyenda'),
    graficos: document.getElementById('tab-graficos'),
  };

  function switchTab(tabId) {
    tabButtons.forEach(function (btn) {
      const isActive = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('tab-btn--active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    Object.keys(tabContents).forEach(function (id) {
      if (tabContents[id]) {
        tabContents[id].classList.toggle('active', id === tabId);
      }
    });
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const tabId = btn.getAttribute('data-tab');
      if (tabId && tabContents[tabId]) switchTab(tabId);
    });
  });
  switchTab('leyenda');

  // SIDEBAR INFO (POPUPS ALTERNATIVOS)
  const sidebarInfo = document.getElementById('sidebarInfo');
  const closeSidebarInfoBtn = document.getElementById('closeSidebarInfoBtn');

  if (closeSidebarInfoBtn && sidebarInfo) {
    closeSidebarInfoBtn.addEventListener('click', () => {
      sidebarInfo.classList.remove('active');
    });
  }
  
  if (map) {
    map.on('click', () => {
      if (sidebarInfo && sidebarInfo.classList.contains('active')) {
        sidebarInfo.classList.remove('active');
      }
    });
  }
}
