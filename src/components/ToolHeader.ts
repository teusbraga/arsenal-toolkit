import { store } from '../app/store';
import { showToast } from './Toast';

const STAR_SVG_INNER = `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`;

export interface ToolHeaderBindingOptions {
  toolId: string;
  backBtnSelector?: string;
  favBtnSelector?: string;
  fallbackHash?: string;
}

/**
 * Gera o HTML padronizado do cabeçalho de ferramenta com botões acessíveis e estado inicial de favorito.
 */
export function renderToolHeaderHtml(opts: {
  toolId: string;
  title: string;
  subtitle?: string;
  backBtnId: string;
  favBtnId: string;
}): string {
  const isFav = store.getState().favorites.includes(opts.toolId);
  return `
    <div class="tool-view-header">
      <div class="tool-header-left">
        <button class="btn-back" id="${opts.backBtnId}" type="button" title="Voltar" aria-label="Voltar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
          </svg>
        </button>
        <div style="min-width: 0;">
          <h2 class="tool-header-title">${opts.title}</h2>
          ${opts.subtitle ? `<span class="tool-header-subtitle">${opts.subtitle}</span>` : ''}
        </div>
      </div>
      <button
        class="btn-favorite ${isFav ? 'active' : ''}"
        id="${opts.favBtnId}"
        type="button"
        title="${isFav ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}"
        aria-label="${isFav ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}"
        aria-pressed="${isFav ? 'true' : 'false'}"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          ${STAR_SVG_INNER}
        </svg>
      </button>
    </div>
  `;
}

function syncFavButtonVisual(btn: HTMLButtonElement, isFav: boolean): void {
  btn.classList.toggle('active', isFav);
  btn.setAttribute('aria-pressed', isFav ? 'true' : 'false');
  const label = isFav ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos';
  btn.title = label;
  btn.setAttribute('aria-label', label);
  const svg = btn.querySelector('svg');
  if (svg) {
    svg.setAttribute('fill', isFav ? 'currentColor' : 'none');
  }
}

/**
 * Conecta automaticamente o rastreamento de recentes, botão Voltar e botão Favoritar em qualquer view.
 */
export function bindToolHeader(container: HTMLElement, opts: ToolHeaderBindingOptions): void {
  const { toolId, backBtnSelector = '.btn-back', favBtnSelector = '.btn-favorite', fallbackHash = '#/' } = opts;

  store.addRecent(toolId);

  const backBtn = container.querySelector(backBtnSelector) as HTMLButtonElement | null;
  if (backBtn) {
    backBtn.setAttribute('type', 'button');
    if (!backBtn.getAttribute('aria-label')) backBtn.setAttribute('aria-label', 'Voltar');
    backBtn.addEventListener('click', () => {
      store.goBack(fallbackHash);
    });
  }

  const favBtn = container.querySelector(favBtnSelector) as HTMLButtonElement | null;
  if (favBtn) {
    favBtn.setAttribute('type', 'button');
    syncFavButtonVisual(favBtn, store.getState().favorites.includes(toolId));

    favBtn.addEventListener('click', () => {
      store.toggleFavorite(toolId);
      const isFav = store.getState().favorites.includes(toolId);
      syncFavButtonVisual(favBtn, isFav);
      showToast(isFav ? 'Adicionado aos Favoritos' : 'Removido dos Favoritos', 'info', 1800);
    });
  }
}
