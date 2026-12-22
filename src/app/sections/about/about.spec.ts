import { TestBed } from '@angular/core/testing';

import { About } from './about';

describe('About', () => {
  it('should introduce the developer under a section heading', async () => {
    const fixture = TestBed.createComponent(About);
    await fixture.whenStable();
    const section = fixture.nativeElement as HTMLElement;

    expect(section.querySelector('h2')?.textContent).toContain('Sobre');
    const paragraphs = section.querySelectorAll('p');
    expect(paragraphs).toHaveLength(3);
    expect(paragraphs[0].textContent).toContain('mais de três anos');
    expect(paragraphs[1].textContent).toContain('regras de negócio');
    expect(paragraphs[2].textContent).toContain('reviso o código gerado');
    expect(Array.from(section.querySelectorAll('h3'), (heading) => heading.textContent)).toEqual([
      'Formação',
      'Cursos',
    ]);
    expect(section.querySelectorAll('li')).toHaveLength(4);
  });
});
