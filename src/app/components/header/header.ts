import { afterNextRender, Component, signal } from '@angular/core';

type Theme = 'system' | 'light' | 'dark';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly theme = signal<Theme | null>(null);

  constructor() {
    afterNextRender(() => {
      const initial = document.documentElement.dataset['theme'];
      this.theme.set(initial === 'light' || initial === 'dark' ? initial : 'system');
    });
  }

  protected changeTheme(theme: string): void {
    if (theme !== 'system' && theme !== 'light' && theme !== 'dark') return;

    this.theme.set(theme);
    const root = document.documentElement;
    root.style.colorScheme = theme === 'system' ? '' : theme;
    if (theme === 'system') {
      delete root.dataset['theme'];
    } else {
      root.dataset['theme'] = theme;
    }

    const scheme = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (scheme) scheme.content = theme === 'system' ? 'light dark' : theme;

    for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
      const mode = meta.dataset['mode'];
      meta.media =
        theme === 'system' ? `(prefers-color-scheme: ${mode})` : mode === theme ? 'all' : 'not all';
    }

    try {
      if (theme === 'system') {
        localStorage.removeItem('theme');
      } else {
        localStorage.setItem('theme', theme);
      }
    } catch {
      // A escolha continua válida nesta página mesmo sem persistência.
    }
  }
}
