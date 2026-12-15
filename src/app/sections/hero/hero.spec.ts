import { TestBed } from '@angular/core/testing';

import { Hero } from './hero';

describe('Hero', () => {
  it('should introduce the full stack role and link to the GitHub profile', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelectorAll('h1')).toHaveLength(1);
    expect(page.querySelector('a[href="#projects"]')?.textContent).toContain('Explorar projetos');
    expect(page.textContent).toContain('Desenvolvedor Full Stack');
    expect(page.querySelector('a[href="https://github.com/amauri-castro"]')?.textContent).toContain(
      'GitHub',
    );
  });
});
