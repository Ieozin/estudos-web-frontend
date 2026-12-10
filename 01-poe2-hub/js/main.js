// Camada 4: JavaScript completo (Abas acessiveis, Countdown 11/12 ao vivo,
// Checklist de Perdiveis com localStorage, Filtro de Builds e Copiar Pix)

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sistema de Abas Acessivel (clique + atalhos do header + setas do teclado)
  const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
  const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  const navTabLinks = document.querySelectorAll('[data-tab-link]');

  function activateTab(targetPanelId, shouldFocusTab = false) {
    tabButtons.forEach((button) => {
      const isTarget = button.dataset.tab === targetPanelId;
      button.setAttribute('aria-selected', String(isTarget));
      if (isTarget && shouldFocusTab) {
        button.focus();
      }
    });

    tabPanels.forEach((panel) => {
      panel.hidden = panel.id !== targetPanelId;
    });
  }

  tabButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      activateTab(button.dataset.tab);
    });

    button.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
        return;
      }
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const nextIndex = (index + direction + tabButtons.length) % tabButtons.length;
      activateTab(tabButtons[nextIndex].dataset.tab, true);
    });
  });

  navTabLinks.forEach((link) => {
    link.addEventListener('click', () => {
      activateTab(link.dataset.tabLink);
    });
  });

  // 2. Contador Regressivo ao Vivo para PoE 2 1.0 (11 Dez 2026 as 16:00 BRT)
  const countdownBox = document.getElementById('countdown-box');
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const countdownNote = document.querySelector('.countdown-note');

  if (countdownBox && daysEl && hoursEl && minutesEl && secondsEl) {
    const targetMs = Date.parse(countdownBox.dataset.target || '2026-12-11T16:00:00-03:00');
    let timerId = null;

    function updateCountdown() {
      const nowMs = Date.now();
      const diffMs = targetMs - nowMs;

      if (Number.isNaN(targetMs) || diffMs <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        countdownBox.classList.add('is-live');
        if (countdownNote) {
          countdownNote.textContent = 'Path of Exile 2 1.0 esta NO AR! Bom League Start, Exilado!';
        }
        if (timerId) {
          clearInterval(timerId);
        }
        return;
      }

      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      daysEl.textContent = String(days).padStart(2, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minutesEl.textContent = String(minutes).padStart(2, '0');
      secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    timerId = setInterval(updateCountdown, 1000);
  }

  // 3. Checklist de Perdiveis salvo no localStorage + barra de progresso
  const STORAGE_KEY = 'exileHubPoe2_missables_v1';
  const missableChecks = Array.from(document.querySelectorAll('.missable-check'));
  const progressCounter = document.getElementById('progress-counter');
  const progressBarFill = document.getElementById('missables-progress-bar');
  const resetMissablesBtn = document.getElementById('reset-missables');

  function loadSavedMissables() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveMissablesState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Silencioso caso o navegador bloqueie storage em modo privado restrito
    }
  }

  function syncMissablesUI() {
    const total = missableChecks.length;
    let done = 0;

    missableChecks.forEach((checkbox) => {
      const itemLabel = checkbox.closest('.missable-item');
      if (checkbox.checked) {
        done += 1;
      }
      if (itemLabel) {
        itemLabel.classList.toggle('is-done', checkbox.checked);
      }
    });

    if (progressCounter) {
      progressCounter.textContent = `${done} / ${total}`;
    }

    if (progressBarFill && total > 0) {
      const percent = Math.round((done / total) * 100);
      progressBarFill.style.width = `${percent}%`;
    }
  }

  if (missableChecks.length > 0) {
    const savedState = loadSavedMissables();

    missableChecks.forEach((checkbox) => {
      const buffId = checkbox.dataset.buff;
      if (buffId && savedState[buffId]) {
        checkbox.checked = true;
      }

      checkbox.addEventListener('change', () => {
        const nextState = loadSavedMissables();
        if (buffId) {
          nextState[buffId] = checkbox.checked;
        }
        saveMissablesState(nextState);
        syncMissablesUI();
      });
    });

    if (resetMissablesBtn) {
      resetMissablesBtn.addEventListener('click', () => {
        missableChecks.forEach((checkbox) => {
          checkbox.checked = false;
        });
        saveMissablesState({});
        syncMissablesUI();
      });
    }

    syncMissablesUI();
  }

  // 4. Filtro Dinamico do Seletor de Builds
  const filterClassSelect = document.getElementById('filter-class');
  const filterFocusSelect = document.getElementById('filter-focus');
  const buildCards = Array.from(document.querySelectorAll('#builds-list .build-card'));
  const buildsCountEl = document.getElementById('builds-count');
  const buildsEmptyEl = document.getElementById('builds-empty');
  const resetBuildsBtn = document.getElementById('reset-builds-filter');

  function applyBuildFilters() {
    if (!filterClassSelect || !filterFocusSelect) {
      return;
    }

    const selectedClass = filterClassSelect.value;
    const selectedFocus = filterFocusSelect.value;
    let visibleCount = 0;

    buildCards.forEach((card) => {
      const matchesClass = selectedClass === 'all' || card.dataset.class === selectedClass;
      const matchesFocus = selectedFocus === 'all' || card.dataset.focus === selectedFocus;
      const isVisible = matchesClass && matchesFocus;

      card.hidden = !isVisible;
      if (isVisible) {
        visibleCount += 1;
      }
    });

    if (buildsCountEl) {
      buildsCountEl.textContent = `Mostrando ${visibleCount} de ${buildCards.length} builds para a 1.0`;
    }

    if (buildsEmptyEl) {
      buildsEmptyEl.hidden = visibleCount > 0;
    }
  }

  if (filterClassSelect && filterFocusSelect) {
    filterClassSelect.addEventListener('change', applyBuildFilters);
    filterFocusSelect.addEventListener('change', applyBuildFilters);

    if (resetBuildsBtn) {
      resetBuildsBtn.addEventListener('click', () => {
        filterClassSelect.value = 'all';
        filterFocusSelect.value = 'all';
        applyBuildFilters();
      });
    }

    applyBuildFilters();
  }

  // 5. Botao de Copiar Chave Pix com 1 clique (na aba Quem Somos & Cafe e no Footer)
  const copyPixButtons = document.querySelectorAll('.btn-copy-pix');

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Segue para o fallback abaixo
      }
    }

    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'absolute';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }

    document.body.removeChild(tempInput);
    return copied;
  }

  copyPixButtons.forEach((button) => {
    const defaultLabel = button.textContent.trim();
    let feedbackTimer = null;

    button.addEventListener('click', async () => {
      const pixKey = button.dataset.pix;
      if (!pixKey) {
        return;
      }

      const copied = await copyTextToClipboard(pixKey);
      const pixContainer = button.closest('.pix-box') || button.closest('.footer-support');
      const feedbackEl = pixContainer ? pixContainer.querySelector('.copy-feedback') : null;

      button.textContent = copied ? 'Chave Pix copiada!' : 'Selecione a chave acima';
      if (feedbackEl) {
        feedbackEl.textContent = copied
          ? 'Chave Pix copiada! Obrigado pelo cafe, Exilado.'
          : 'Nao foi possivel copiar automaticamente; copie a chave acima.';
      }

      if (feedbackTimer) {
        clearTimeout(feedbackTimer);
      }

      feedbackTimer = setTimeout(() => {
        button.textContent = defaultLabel;
        if (feedbackEl) {
          feedbackEl.textContent = '';
        }
      }, 2500);
    });
  });
});
