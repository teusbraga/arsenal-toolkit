export type ToastType = 'info' | 'success' | 'warning' | 'error';

let toastEl: HTMLDivElement | null = null;
let hideTimer: number | null = null;

/**
 * Exibe uma notificação discreta e não-bloqueante alinhada à identidade visual do app.
 * No mobile, posiciona-se automaticamente acima da barra de navegação inferior.
 */
export function showToast(message: string, type: ToastType = 'info', durationMs = 3000): void {
  if (!toastEl || !document.body.contains(toastEl)) {
    toastEl = document.createElement('div');
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }

  toastEl.className = 'app-toast';
  if (type === 'error') toastEl.classList.add('app-toast--error');
  if (type === 'success') toastEl.classList.add('app-toast--success');
  toastEl.textContent = message;

  // Força reflow para reiniciar animação caso já visível
  void toastEl.offsetWidth;
  toastEl.classList.add('show');

  if (hideTimer !== null) {
    window.clearTimeout(hideTimer);
  }

  hideTimer = window.setTimeout(() => {
    toastEl?.classList.remove('show');
  }, durationMs);
}
