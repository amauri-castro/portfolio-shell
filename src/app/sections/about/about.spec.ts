import { TestBed } from '@angular/core/testing';

import { About } from './about';

describe('About', () => {
  it('should introduce the developer under a section heading', async () => {
    const fixture = TestBed.createComponent(About);
    await fixture.whenStable();
    const section = fixture.nativeElement as HTMLElement;

    expect(section.querySelector('h2')?.textContent).toContain('Sobre');
    expect(section.querySelectorAll('p')).toHaveLength(2);
    expect(section.querySelector('p')?.textContent?.trim()).toBeTruthy();
    expect(Array.from(section.querySelectorAll('h3'), (heading) => heading.textContent)).toEqual([
      'Formação',
      'Cursos',
    ]);
    expect(section.querySelectorAll('li')).toHaveLength(4);
  });
});
