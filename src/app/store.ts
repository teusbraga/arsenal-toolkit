export interface AppState {
  theme: 'light' | 'dark';
  currentRoute: string;
  previousRoute: string | null;
  searchQuery: string;
  favorites: string[];
  recentTools: string[];
  isOnline: boolean;
}

type Listener = (state: AppState) => void;

function parseStoredArray(raw: string | null, fallback: string[]): string[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

class Store {
  private state: AppState;
  private listeners: Set<Listener> = new Set();

  constructor() {
    const savedFavorites = localStorage.getItem('bp_favorites');
    const savedRecents = localStorage.getItem('bp_recents');
    const savedTheme = (localStorage.getItem('bp_theme') as 'light' | 'dark') || 'light';

    // Migra ID legado 'pdf-editor' -> 'pdf-edit' caso salvo anteriormente
    const parsedFavorites = parseStoredArray(savedFavorites, ['tax-calc', 'currency-converter', 'pdf-edit'])
      .map((id) => (id === 'pdf-editor' ? 'pdf-edit' : id));
    const uniqueFavorites = Array.from(new Set(parsedFavorites));

    this.state = {
      theme: savedTheme === 'dark' ? 'dark' : 'light',
      currentRoute: window.location.hash || '#/',
      previousRoute: null,
      searchQuery: '',
      favorites: uniqueFavorites,
      recentTools: parseStoredArray(savedRecents, ['salary-calc', 'units-converter']),
      isOnline: navigator.onLine,
    };

    window.addEventListener('online', () => this.setOnline(true));
    window.addEventListener('offline', () => this.setOnline(false));
  }

  public getState(): AppState {
    return { ...this.state };
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    const snapshot = this.getState();
    this.listeners.forEach((listener) => listener(snapshot));
  }

  public setRoute(route: string) {
    const normalized = route || '#/';
    if (this.state.currentRoute !== normalized) {
      this.state.previousRoute = this.state.currentRoute;
      this.state.currentRoute = normalized;
    }
    this.notify();
  }

  public goBack(fallback: string = '#/') {
    const prev = this.state.previousRoute;
    if (prev && prev !== this.state.currentRoute) {
      window.location.hash = prev;
    } else {
      window.location.hash = fallback;
    }
  }

  public setSearchQuery(query: string) {
    this.state.searchQuery = query;
    this.notify();
  }

  public toggleFavorite(toolId: string) {
    const isFav = this.state.favorites.includes(toolId);
    if (isFav) {
      this.state.favorites = this.state.favorites.filter((id) => id !== toolId);
    } else {
      this.state.favorites = [...this.state.favorites, toolId];
    }
    localStorage.setItem('bp_favorites', JSON.stringify(this.state.favorites));
    this.notify();
  }

  public addRecent(toolId: string) {
    const filtered = this.state.recentTools.filter((id) => id !== toolId);
    this.state.recentTools = [toolId, ...filtered].slice(0, 10);
    localStorage.setItem('bp_recents', JSON.stringify(this.state.recentTools));
  }

  public toggleTheme() {
    const newTheme = this.state.theme === 'light' ? 'dark' : 'light';
    this.state.theme = newTheme;
    localStorage.setItem('bp_theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    this.notify();
  }

  public setOnline(isOnline: boolean) {
    this.state.isOnline = isOnline;
    this.notify();
  }
}

export const store = new Store();
