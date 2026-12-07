import { AppState, store } from '../../app/store';
import { TOOLS_LIST, ToolItem } from '../../app/toolsRegistry';

const SUN_ICON = `
  <circle cx="12" cy="12" r="5"/>
  <line x1="12" y1="1" x2="12" y2="3"/>
  <line x1="12" y1="21" x2="12" y2="23"/>
  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
  <line x1="1" y1="12" x2="3" y2="12"/>
  <line x1="21" y1="12" x2="23" y2="12"/>
  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
`;

const MOON_ICON = `
  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
`;

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function filterTools(rawQuery: string): ToolItem[] {
  const q = normalizeText(rawQuery);
  if (!q) return TOOLS_LIST.slice(0, 8);
  return TOOLS_LIST.filter((t) => {
    const haystack = normalizeText(`${t.name} ${t.description} ${t.categoryName}`);
    return haystack.includes(q);
  });
}

function renderSearchItemsHtml(matches: ToolItem[], query: string): string {
  if (matches.length === 0) {
    return `
      <div style="padding: 18px 16px; font-size: 0.85rem; color: var(--text-secondary); text-align: center;">
        Nenhuma ferramenta encontrada para "${query.replace(/[<>&"]/g, '')}".
      </div>
    `;
  }

  return matches
    .map(
      (t) => `
      <button type="button" class="search-item" data-path="${t.path}">
        <div class="search-item-head">
          <span class="search-item-name">${t.name}</span>
          <span class="search-item-cat">${t.categoryName}</span>
        </div>
        <span class="search-item-desc">${t.description}</span>
      </button>
    `
    )
    .join('');
}

export function renderHeader(container: HTMLElement): void {
  const initialTheme = store.getState().theme;

  container.innerHTML = `
    <header class="app-header">
      <div class="header-left">
        <a href="#/" class="logo-badge mobile-brand-link" aria-label="Arsenal PDF - Início">
          <img src="/logo.svg" alt="Arsenal PDF" class="logo-icon-svg" />
          <span>Arsenal PDF</span>
        </a>
      </div>

      <div class="header-right">
        <!-- Busca Global Desktop -->
        <div class="search-box" id="global-search-container">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input type="text" id="global-search-input" placeholder="Buscar ferramentas..." autocomplete="off" aria-label="Buscar ferramentas" />
          <span class="search-shortcut" aria-hidden="true">⌘K</span>

          <div id="search-results-dropdown" class="search-results-dropdown" role="listbox"></div>
        </div>

        <!-- Busca Global Mobile -->
        <button
          type="button"
          id="mobile-search-btn"
          class="header-icon-btn mobile-search-trigger"
          title="Buscar ferramentas"
          aria-label="Buscar ferramentas"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </button>

        <!-- Alternador de Tema -->
        <button
          type="button"
          id="btn-theme-toggle"
          class="header-icon-btn"
          title="${initialTheme === 'dark' ? 'Mudar para Tema Claro' : 'Mudar para Tema Escuro'}"
          aria-label="${initialTheme === 'dark' ? 'Mudar para Tema Claro' : 'Mudar para Tema Escuro'}"
          aria-pressed="${initialTheme === 'dark' ? 'true' : 'false'}"
        >
          <svg id="theme-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            ${initialTheme === 'dark' ? SUN_ICON : MOON_ICON}
          </svg>
        </button>
      </div>
    </header>
  `;

  // Modal de busca global (anexado ao body para ficar acima de qualquer sticky header)
  let modalBackdrop = document.getElementById('global-search-modal') as HTMLElement | null;
  if (!modalBackdrop) {
    modalBackdrop = document.createElement('div');
    modalBackdrop.id = 'global-search-modal';
    modalBackdrop.className = 'search-modal-backdrop';
    modalBackdrop.setAttribute('role', 'dialog');
    modalBackdrop.setAttribute('aria-modal', 'true');
    modalBackdrop.setAttribute('aria-label', 'Busca global de ferramentas');
    modalBackdrop.innerHTML = `
      <div class="search-modal">
        <div class="search-modal-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--text-secondary); flex-shrink: 0;">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input type="text" id="modal-search-input" placeholder="Buscar entre ${TOOLS_LIST.length} ferramentas (PDF, DWG, Calc, Dev)..." autocomplete="off" />
          <button type="button" id="modal-search-close" class="btn-secondary btn-sm">Fechar</button>
        </div>
        <div id="modal-search-results" class="search-modal-results"></div>
      </div>
    `;
    document.body.appendChild(modalBackdrop);
  }

  const searchInput = container.querySelector('#global-search-input') as HTMLInputElement;
  const searchResults = container.querySelector('#search-results-dropdown') as HTMLElement;
  const mobileSearchBtn = container.querySelector('#mobile-search-btn') as HTMLButtonElement;
  const themeBtn = container.querySelector('#btn-theme-toggle') as HTMLButtonElement;

  const modalInput = modalBackdrop.querySelector('#modal-search-input') as HTMLInputElement;
  const modalResults = modalBackdrop.querySelector('#modal-search-results') as HTMLElement;
  const modalCloseBtn = modalBackdrop.querySelector('#modal-search-close') as HTMLButtonElement;

  themeBtn.addEventListener('click', () => {
    store.toggleTheme();
  });

  function bindResultClicks(rootEl: HTMLElement, onNavigate: () => void) {
    rootEl.querySelectorAll<HTMLElement>('.search-item').forEach((item) => {
      item.addEventListener('click', () => {
        const path = item.getAttribute('data-path');
        if (path) {
          window.location.hash = path;
          onNavigate();
        }
      });
    });
  }

  function performDesktopSearch() {
    const query = searchInput.value.trim();
    if (!query) {
      searchResults.style.display = 'none';
      return;
    }

    const matches = filterTools(query);
    searchResults.innerHTML = renderSearchItemsHtml(matches, query);
    bindResultClicks(searchResults, () => {
      searchResults.style.display = 'none';
      searchInput.value = '';
    });
    searchResults.style.display = 'block';
  }

  function performModalSearch() {
    const query = modalInput.value.trim();
    const matches = filterTools(query);
    modalResults.innerHTML = renderSearchItemsHtml(matches, query);
    bindResultClicks(modalResults, closeSearchModal);
  }

  function openSearchModal() {
    modalBackdrop?.classList.add('open');
    modalInput.value = '';
    performModalSearch();
    window.setTimeout(() => modalInput.focus(), 30);
  }

  function closeSearchModal() {
    modalBackdrop?.classList.remove('open');
  }

  mobileSearchBtn.addEventListener('click', openSearchModal);
  modalCloseBtn.addEventListener('click', closeSearchModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeSearchModal();
  });
  modalInput.addEventListener('input', performModalSearch);

  searchInput.addEventListener('input', performDesktopSearch);
  searchInput.addEventListener('focus', performDesktopSearch);

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const desktopSearchVisible = window.getComputedStyle(container.querySelector('#global-search-container')!).display !== 'none';
      if (desktopSearchVisible) {
        searchInput.focus();
      } else {
        openSearchModal();
      }
    } else if (e.key === 'Escape') {
      searchResults.style.display = 'none';
      closeSearchModal();
    }
  });

  document.addEventListener('click', (e) => {
    if (!container.querySelector('#global-search-container')?.contains(e.target as Node)) {
      searchResults.style.display = 'none';
    }
  });
}

export function updateHeaderState(container: HTMLElement, state: AppState): void {
  const themeBtn = container.querySelector('#btn-theme-toggle') as HTMLButtonElement | null;
  const themeIcon = container.querySelector('#theme-icon');
  if (!themeBtn || !themeIcon) return;

  const isDark = state.theme === 'dark';
  const label = isDark ? 'Mudar para Tema Claro' : 'Mudar para Tema Escuro';
  themeBtn.title = label;
  themeBtn.setAttribute('aria-label', label);
  themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
  themeIcon.innerHTML = isDark ? SUN_ICON : MOON_ICON;
}
