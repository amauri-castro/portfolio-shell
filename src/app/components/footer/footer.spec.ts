import { TestBed } from '@angular/core/testing';

import { Footer } from './footer';

describe('Footer', () => {
  it('should identify the author in the footer', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('footer')?.textContent).toContain('Amauri Castro · 2026');
  });
});
