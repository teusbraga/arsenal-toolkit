import { AppState, store } from '../../app/store';

function getActiveSection(route: string): 'pdf' | 'utils' | 'favorites' {
  if (route === '#/favoritos') return 'favorites';
  if (
    route === '#/' ||
    route === '' ||
    route === '#/categoria/pdf' ||
    route.startsWith('#/pdf/')
  ) {
    return 'pdf';
  }
  return 'utils';
}

export function renderSidebar(container: HTMLElement): void {
  const state = store.getState();

  container.innerHTML = `
    <aside class="app-sidebar" id="main-sidebar" aria-label="Navegação principal">
      <div class="sidebar-header">
        <a href="#/" class="logo-badge">
          <img src="/logo.svg" alt="Arsenal PDF" class="logo-icon-svg" />
          <span>Arsenal PDF</span>
        </a>
      </div>

      <nav class="sidebar-nav">
        <a href="#/" class="nav-item" data-nav="pdf">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          <span>Arsenal PDF</span>
        </a>

        <a href="#/utilitarios" class="nav-item" data-nav="utils">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
          <span>Utilitários do Arsenal</span>
        </a>

        <a href="#/favoritos" class="nav-item" data-nav="favorites">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          <span>Favoritos</span>
        </a>
      </nav>

      <div class="sidebar-footer">
        <div class="sidebar-status-box">
          <span class="status-dot ${state.isOnline ? '' : 'offline'}" id="sidebar-status-dot"></span>
          <div class="user-info">
            <span class="user-name">100% Client-Side</span>
            <span class="user-role" id="sidebar-status-text">${state.isOnline ? 'Pronto para Uso Offline' : 'Modo Offline Ativo'}</span>
          </div>
        </div>
      </div>
    </aside>
  `;

  updateSidebarState(container, state);
}

export function updateSidebarState(container: HTMLElement, state: AppState): void {
  const activeSection = getActiveSection(state.currentRoute);

  container.querySelectorAll<HTMLElement>('.nav-item').forEach((item) => {
    const key = item.getAttribute('data-nav');
    item.classList.toggle('active', key === activeSection);
  });

  const dot = container.querySelector('#sidebar-status-dot');
  const txt = container.querySelector('#sidebar-status-text');
  if (dot) dot.classList.toggle('offline', !state.isOnline);
  if (txt) txt.textContent = state.isOnline ? 'Pronto para Uso Offline' : 'Modo Offline Ativo';
}
