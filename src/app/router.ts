import { store } from './store';
import { renderDashboard } from '../features/dashboard/dashboard.view';
import { renderTaxCalculator } from '../features/calculator/tax.view';
import { renderSalaryCalculator } from '../features/calculator/salary.view';
import { renderPercentageCalculator } from '../features/calculator/percentage.view';
import { renderBasicCalculator } from '../features/calculator/basic.view';
import { renderRuleOfThree } from '../features/calculator/ruleOfThree.view';
import { renderCurrencyConverter } from '../features/converters/currency.view';
import { renderUnitsConverter } from '../features/converters/units.view';
import { renderPdfMerge } from '../features/pdf/pdf-merge.view';
import { renderPdfExtract } from '../features/pdf/pdf-extract.view';
import { renderPdfOrganize } from '../features/pdf/pdf-organize.view';
import { renderPdfToImage } from '../features/pdf/pdf-to-image.view';
import { renderImageToPdf } from '../features/pdf/image-to-pdf.view';
import { renderPdfMetadata } from '../features/pdf/pdf-metadata.view';
import { renderPdfCompress } from '../features/pdf/pdf-compress.view';
import { renderPdfEdit } from '../features/pdf/pdf-edit.view';
import { renderPdfToText } from '../features/pdf/pdf-to-text.view';
import { renderPdfToExcel } from '../features/pdf/pdf-to-excel.view';
import { renderPdfUnlock } from '../features/pdf/pdf-unlock.view';
import { renderPdfLock } from '../features/pdf/pdf-lock.view';
import { renderPdfCompare } from '../features/pdf/pdf-compare.view';
import { renderPdfToWord } from '../features/pdf/pdf-to-word.view';
import { renderPdfToPptx } from '../features/pdf/pdf-to-pptx.view';
import { renderPdfToDwg } from '../features/pdf/pdf-to-dwg.view';
import { renderDwgToPdf } from '../features/pdf/dwg-to-pdf.view';
import { renderWordToPdf } from '../features/pdf/word-to-pdf.view';
import { renderTextToPdf } from '../features/pdf/text-to-pdf.view';
import { renderExcelToPdf } from '../features/pdf/excel-to-pdf.view';
import { renderImageCompress } from '../features/image/image-compress.view';
import { renderImageConvert } from '../features/image/image-convert.view';
import { renderImageResize } from '../features/image/image-resize.view';
import { renderImageBase64 } from '../features/image/image-base64.view';
import { renderImageThumbnails } from '../features/image/image-thumbnails.view';
import { renderFileChecksum } from '../features/files/file-checksum.view';
import { renderFileAnalyzer } from '../features/files/file-analyzer.view';
import { renderMiniExcel } from '../features/excel/mini-excel.view';
import { renderDocumentsGenerator } from '../features/documents/documents.view';
import { renderScientificCalculator } from '../features/calculator/scientific.view';
import { renderFractionsCalculator } from '../features/calculator/fractions.view';
import { renderEquationsCalculator } from '../features/calculator/equations.view';
import { renderStatisticsCalculator } from '../features/calculator/statistics.view';
import { renderMatricesCalculator } from '../features/calculator/matrices.view';
import { renderGraphPlotter } from '../features/calculator/graphPlotter.view';
import { renderDatesCalculator } from '../features/converters/dates.view';
import { renderFitnessCalculator } from '../features/fitness/fitness.view';
import { renderCompoundInterest } from '../features/financial/compoundInterest.view';
import { renderFinancingCalculator } from '../features/financial/financing.view';
import { renderCashVsInstallment } from '../features/financial/cashVsInstallment.view';
import { renderBillSplit } from '../features/financial/billSplit.view';
import { renderTextView } from '../features/text/text.view';
import { renderDevTools } from '../features/devtools/devtools.view';
import { renderGeneratorsView } from '../features/generators/generators.view';
import { renderColorsView } from '../features/colors/colors.view';
import { renderCategoryView } from '../features/categories/category.view';
import { CATEGORIES_LIST, TOOLS_LIST } from './toolsRegistry';

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const DEFAULT_CAT_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`;

function getCategoryIcon(categoryId: string): string {
  return CATEGORIES_LIST.find((c) => c.id === categoryId)?.icon || DEFAULT_CAT_ICON;
}

export function initRouter(appContainer: HTMLElement): void {
  function handleRoute() {
    const hash = window.location.hash || '#/';
    store.setRoute(hash);

    appContainer.innerHTML = '';
    window.scrollTo(0, 0);

    if (hash === '#/' || hash === '' || hash === '#/pdf' || hash === '#/categoria/pdf') {
      renderDashboard(appContainer);
    } else if (hash === '#/calculadora-impostos') {
      renderTaxCalculator(appContainer);
    } else if (hash === '#/calculadora-salario') {
      renderSalaryCalculator(appContainer);
    } else if (hash === '#/calculadora-porcentagem') {
      renderPercentageCalculator(appContainer);
    } else if (hash === '#/calculadora-basica') {
      renderBasicCalculator(appContainer);
    } else if (hash === '#/regra-de-tres') {
      renderRuleOfThree(appContainer);
    } else if (hash === '#/conversor-moedas') {
      renderCurrencyConverter(appContainer);
    } else if (hash === '#/conversor-unidades') {
      renderUnitsConverter(appContainer);
    } else if (hash === '#/pdf/juntar') {
      renderPdfMerge(appContainer);
    } else if (hash === '#/pdf/extrair') {
      renderPdfExtract(appContainer);
    } else if (hash === '#/pdf/organizar') {
      renderPdfOrganize(appContainer);
    } else if (hash === '#/pdf/para-imagem') {
      renderPdfToImage(appContainer);
    } else if (hash === '#/pdf/imagem-para-pdf') {
      renderImageToPdf(appContainer);
    } else if (hash === '#/pdf/metadados') {
      renderPdfMetadata(appContainer);
    } else if (hash === '#/pdf/comprimir') {
      renderPdfCompress(appContainer);
    } else if (hash === '#/pdf/editor') {
      renderPdfEdit(appContainer);
    } else if (hash === '#/pdf/para-texto') {
      renderPdfToText(appContainer);
    } else if (hash === '#/pdf/para-word') {
      renderPdfToWord(appContainer);
    } else if (hash === '#/pdf/para-excel') {
      renderPdfToExcel(appContainer);
    } else if (hash === '#/pdf/para-pptx') {
      renderPdfToPptx(appContainer);
    } else if (hash === '#/pdf/para-dwg') {
      renderPdfToDwg(appContainer);
    } else if (hash === '#/pdf/word-para-pdf') {
      renderWordToPdf(appContainer);
    } else if (hash === '#/pdf/texto-para-pdf') {
      renderTextToPdf(appContainer);
    } else if (hash === '#/pdf/excel-para-pdf') {
      renderExcelToPdf(appContainer);
    } else if (hash === '#/pdf/dwg-para-pdf') {
      renderDwgToPdf(appContainer);
    } else if (hash === '#/pdf/desbloquear') {
      renderPdfUnlock(appContainer);
    } else if (hash === '#/pdf/bloquear') {
      renderPdfLock(appContainer);
    } else if (hash === '#/pdf/comparar') {
      renderPdfCompare(appContainer);
    } else if (hash === '#/imagem/comprimir') {
      renderImageCompress(appContainer);
    } else if (hash === '#/imagem/converter') {
      renderImageConvert(appContainer);
    } else if (hash === '#/imagem/redimensionar') {
      renderImageResize(appContainer);
    } else if (hash === '#/imagem/base64') {
      renderImageBase64(appContainer);
    } else if (hash === '#/imagem/thumbnails') {
      renderImageThumbnails(appContainer);
    } else if (hash === '#/arquivo/checksum') {
      renderFileChecksum(appContainer);
    } else if (hash === '#/arquivo/analisador') {
      renderFileAnalyzer(appContainer);
    } else if (hash === '#/excel/mini-planilha') {
      renderMiniExcel(appContainer);
    } else if (hash === '#/gerador-documentos') {
      renderDocumentsGenerator(appContainer);
    } else if (hash === '#/calculadora-cientifica') {
      renderScientificCalculator(appContainer);
    } else if (hash === '#/fracoes-mdc-mmc') {
      renderFractionsCalculator(appContainer);
    } else if (hash === '#/equacoes') {
      renderEquationsCalculator(appContainer);
    } else if (hash === '#/estatistica') {
      renderStatisticsCalculator(appContainer);
    } else if (hash === '#/matrizes') {
      renderMatricesCalculator(appContainer);
    } else if (hash === '#/graficos-funcoes') {
      renderGraphPlotter(appContainer);
    } else if (hash === '#/calculadora-datas') {
      renderDatesCalculator(appContainer);
    } else if (hash === '#/fitness') {
      renderFitnessCalculator(appContainer);
    } else if (hash === '#/juros-compostos') {
      renderCompoundInterest(appContainer);
    } else if (hash === '#/financiamento') {
      renderFinancingCalculator(appContainer);
    } else if (hash === '#/a-vista-vs-parcelado') {
      renderCashVsInstallment(appContainer);
    } else if (hash === '#/divisao-conta') {
      renderBillSplit(appContainer);
    } else if (hash === '#/texto') {
      renderTextView(appContainer);
    } else if (hash === '#/dev-tools') {
      renderDevTools(appContainer);
    } else if (hash === '#/geradores') {
      renderGeneratorsView(appContainer);
    } else if (hash === '#/cores-css') {
      renderColorsView(appContainer);
    } else if (hash.startsWith('#/categoria/')) {
      const catId = hash.replace('#/categoria/', '');
      renderCategoryView(appContainer, catId);
    } else if (hash === '#/utilitarios') {
      renderUtilitariosView(appContainer);
    } else if (hash === '#/favoritos') {
      renderFavoritesView(appContainer);
    } else {
      renderDashboard(appContainer);
    }
  }

  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}

function renderUtilitariosView(container: HTMLElement): void {
  const utilCategories = CATEGORIES_LIST.filter((c) => c.id !== 'pdf').filter((c) =>
    TOOLS_LIST.some((t) => t.category === c.id)
  );
  const utilTools = TOOLS_LIST.filter((t) => t.category !== 'pdf');

  container.innerHTML = `
    <div class="pdf-hub-container" style="gap: 24px;">
      <section class="pdf-hub-hero" style="padding: 24px;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 10px;">
          <button type="button" class="btn-back" id="util-btn-back" title="Voltar" aria-label="Voltar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
            </svg>
          </button>
          <div style="min-width: 0;">
            <h1 class="hero-title" style="margin-bottom: 2px;">Utilitários do Arsenal</h1>
            <p class="hero-subtitle">${utilTools.length} ferramentas organizadas em ${utilCategories.length} categorias, 100% no navegador.</p>
          </div>
        </div>

        <div class="pdf-hub-search-wrapper">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input type="text" id="util-search-input" placeholder="Buscar entre os ${utilTools.length} utilitários..." autocomplete="off" aria-label="Buscar utilitários" />
        </div>
      </section>

      <!-- Chips de Filtro por Categoria -->
      <nav class="pdf-theme-nav" id="util-cat-chips" aria-label="Filtrar utilitários por categoria">
        <button type="button" class="pdf-nav-chip active" data-cat="all">
          <span>Todas</span>
          <span class="chip-count">${utilTools.length}</span>
        </button>
        ${utilCategories.map((cat) => {
          const count = utilTools.filter((t) => t.category === cat.id).length;
          return `
            <button type="button" class="pdf-nav-chip" data-cat="${cat.id}">
              <span>${cat.name}</span>
              <span class="chip-count">${count}</span>
            </button>
          `;
        }).join('')}
      </nav>

      <!-- Seções Agrupadas por Categoria -->
      <div id="util-sections-wrapper" style="display: flex; flex-direction: column; gap: 28px; min-width: 0;">
        ${utilCategories.map((cat) => {
          const tools = utilTools.filter((t) => t.category === cat.id);
          return `
            <section class="util-category-section" data-cat-section="${cat.id}" style="display: flex; flex-direction: column; gap: 14px; min-width: 0;">
              <header style="display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 8px; border-bottom: 1px solid var(--border-color); flex-wrap: wrap;">
                <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
                  <div class="category-icon-box" style="width: 34px; height: 34px;">
                    ${cat.icon}
                  </div>
                  <div style="min-width: 0;">
                    <h2 style="font-size: 1.02rem; font-weight: 700; color: var(--text-main); margin: 0;">${cat.name}</h2>
                    <p style="font-size: 0.78rem; color: var(--text-secondary); margin: 0;">${cat.desc}</p>
                  </div>
                </div>
                <span class="pdf-hub-badge">${tools.length} ${tools.length === 1 ? 'item' : 'itens'}</span>
              </header>

              <div class="featured-grid">
                ${tools.map((tool) => `
                  <a href="${tool.path}" class="tool-card util-tool-card" data-search="${normalizeText(`${tool.name} ${tool.description} ${cat.name}`)}">
                    <div class="tool-card-content">
                      <div class="tool-icon-box">
                        ${cat.icon}
                      </div>
                      <div class="tool-card-info">
                        <span class="tool-card-name">${tool.name}</span>
                        <span class="tool-card-desc">${tool.description}</span>
                      </div>
                    </div>
                    <svg class="chevron-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </a>
                `).join('')}
              </div>
            </section>
          `;
        }).join('')}
      </div>

      <div id="util-empty-state" class="pdf-search-empty" style="display: none;">
        <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 4px;">Nenhum utilitário encontrado</h3>
        <p style="font-size: 0.85rem; color: var(--text-secondary); margin: 0;">Altere o filtro de categoria ou limpe a busca.</p>
      </div>
    </div>
  `;

  container.querySelector('#util-btn-back')?.addEventListener('click', () => {
    store.goBack('#/');
  });

  let activeCat = 'all';
  const searchInput = container.querySelector('#util-search-input') as HTMLInputElement;
  const emptyState = container.querySelector('#util-empty-state') as HTMLElement;
  const sections = container.querySelectorAll<HTMLElement>('.util-category-section');
  const chips = container.querySelectorAll<HTMLButtonElement>('#util-cat-chips .pdf-nav-chip');

  function applyUtilFilters() {
    const query = normalizeText(searchInput.value.trim());
    let totalVisible = 0;

    sections.forEach((sec) => {
      const secCat = sec.getAttribute('data-cat-section');
      const catMatches = activeCat === 'all' || secCat === activeCat;
      if (!catMatches) {
        sec.style.display = 'none';
        return;
      }

      let secVisible = 0;
      sec.querySelectorAll<HTMLElement>('.util-tool-card').forEach((card) => {
        const haystack = card.getAttribute('data-search') || '';
        const match = !query || haystack.includes(query);
        card.style.display = match ? 'flex' : 'none';
        if (match) {
          secVisible++;
          totalVisible++;
        }
      });

      sec.style.display = secVisible === 0 ? 'none' : 'flex';
    });

    emptyState.style.display = totalVisible === 0 ? 'block' : 'none';
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCat = chip.getAttribute('data-cat') || 'all';
      chips.forEach((c) => c.classList.toggle('active', c === chip));
      applyUtilFilters();
    });
  });

  searchInput.addEventListener('input', applyUtilFilters);
}

function renderFavoritesView(container: HTMLElement): void {
  const state = store.getState();
  const favTools = TOOLS_LIST.filter((t) => state.favorites.includes(t.id));
  const recentTools = state.recentTools
    .map((id) => TOOLS_LIST.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  container.innerHTML = `
    <div class="pdf-hub-container" style="gap: 24px;">
      <div class="dashboard-hero" style="margin-bottom: 0;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
          <button type="button" class="btn-back" id="fav-btn-back" title="Voltar" aria-label="Voltar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
            </svg>
          </button>
          <div style="min-width: 0;">
            <h1 class="hero-title" style="margin-bottom: 2px;">Meus Favoritos</h1>
            <p class="hero-subtitle">Acesso rápido às suas ferramentas marcadas com estrela.</p>
          </div>
        </div>
      </div>

      ${favTools.length === 0 ? `
        <div style="padding: 36px 24px; text-align: center; color: var(--text-secondary); background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-md);">
          <p style="margin-bottom: 16px;">Nenhuma ferramenta favoritada ainda. Clique no ícone de estrela (☆) no topo de qualquer ferramenta para fixá-la aqui.</p>
          <a href="#/" class="btn-primary" style="width: auto; display: inline-flex;">Explorar Ferramentas PDF</a>
        </div>
      ` : `
        <div class="grid-cards-auto">
          ${favTools.map((tool) => `
            <a href="${tool.path}" class="tool-card">
              <div class="tool-card-content">
                <div class="tool-icon-box">
                  ${getCategoryIcon(tool.category)}
                </div>
                <div class="tool-card-info">
                  <span class="tool-card-name">${tool.name}</span>
                  <span class="tool-card-desc">${tool.description}</span>
                </div>
              </div>
              <svg class="chevron-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </a>
          `).join('')}
        </div>
      `}

      ${recentTools.length > 0 ? `
        <section style="margin-top: 8px;">
          <h2 class="section-title" style="margin: 8px 0 14px 0;">Acessadas Recentemente</h2>
          <div class="grid-cards-auto">
            ${recentTools.slice(0, 6).map((tool) => `
              <a href="${tool.path}" class="tool-card">
                <div class="tool-card-content">
                  <div class="tool-icon-box">
                    ${getCategoryIcon(tool.category)}
                  </div>
                  <div class="tool-card-info">
                    <span class="tool-card-name">${tool.name}</span>
                    <span class="tool-card-desc">${tool.categoryName}</span>
                  </div>
                </div>
                <svg class="chevron-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </a>
            `).join('')}
          </div>
        </section>
      ` : ''}
    </div>
  `;

  const btnBack = container.querySelector('#fav-btn-back') as HTMLButtonElement | null;
  btnBack?.addEventListener('click', () => { store.goBack('#/'); });
}
