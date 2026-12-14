import { TestBed } from '@angular/core/testing';

import { Header } from './header';

describe('Header', () => {
  it('should provide a route back to the top and a named navigation landmark', async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('header > a[href="#"]')?.textContent).toContain('Amauri Castro');
    expect(page.querySelector('nav')?.getAttribute('aria-label')).toBe('Navegação principal');
  });
});
