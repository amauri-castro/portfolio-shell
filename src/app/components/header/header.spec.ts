import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Header } from './header';

describe('Header', () => {
  async function render() {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  function choose(select: HTMLSelectElement, value: string) {
    select.value = value;
    select.dispatchEvent(new Event('change'));
  }

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.removeItem('theme');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.style.colorScheme = '';
  });

  it('should provide a named link back to the top and a named navigation landmark', async () => {
    const page = await render();
    const brand = page.querySelector('header > a[href="#"]');
    expect(brand?.textContent).toBe('ac.');
    expect(brand?.getAttribute('aria-label')).toBe('Amauri Castro');
    expect(page.querySelector('nav')?.getAttribute('aria-label')).toBe('Navegação principal');
  });

  it('should expose a labeled theme selector that follows the system by default', async () => {
    const select = (await render()).querySelector('select')!;
    expect(select.labels?.[0].textContent).toContain('Tema');
    expect(select.disabled).toBe(false);
    expect(select.value).toBe('system');
    expect(Array.from(select.options, (option) => option.text)).toEqual([
      'Sistema',
      'Claro',
      'Escuro',
    ]);
  });

  it('should reflect the preference applied before hydration', async () => {
    document.documentElement.dataset['theme'] = 'dark';
    expect((await render()).querySelector('select')?.value).toBe('dark');
  });

  it('should persist manual choices and remove the override on return to system', async () => {
    const select = (await render()).querySelector('select')!;
    const root = document.documentElement;
    for (const theme of ['dark', 'light']) {
      choose(select, theme);
      expect(root.dataset['theme']).toBe(theme);
      expect(root.style.colorScheme).toBe(theme);
      expect(localStorage.getItem('theme')).toBe(theme);
    }
    choose(select, 'system');
    expect(root.hasAttribute('data-theme')).toBe(false);
    expect(root.style.colorScheme).toBe('');
    expect(localStorage.getItem('theme')).toBeNull();
  });

  it('should allow a temporary choice when storage is blocked', async () => {
    const select = (await render()).querySelector('select')!;
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage blocked', 'SecurityError');
    });
    choose(select, 'dark');
    expect(document.documentElement.style.colorScheme).toBe('dark');
    expect(localStorage.getItem('theme')).toBeNull();
  });
});
