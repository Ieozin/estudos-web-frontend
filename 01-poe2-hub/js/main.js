// Camada 3: Alternancia acessivel das Abas (Classes Novas 1.0, Perdiveis, Builds e Liga 1.0)
// Na Camada 4 adicionaremos:
// 1. Contador regressivo ao vivo ate 11/12/2026 as 16:00 BRT
// 2. Salvamento dos checkboxes de Perdiveis em localStorage + barra de progresso
// 3. Filtro dinamico no Seletor de Builds para o Maxroll

document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('[role="tab"]');
  const tabPanels = document.querySelectorAll('[role="tabpanel"]');
  const navTabLinks = document.querySelectorAll('[data-tab-link]');

  function activateTab(targetPanelId) {
    tabButtons.forEach((button) => {
      const isTarget = button.dataset.tab === targetPanelId;
      button.setAttribute('aria-selected', String(isTarget));
    });

    tabPanels.forEach((panel) => {
      panel.hidden = panel.id !== targetPanelId;
    });
  }

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activateTab(button.dataset.tab);
    });
  });

  navTabLinks.forEach((link) => {
    link.addEventListener('click', () => {
      activateTab(link.dataset.tabLink);
    });
  });
});
