import { TestBed } from '@angular/core/testing';

import { Experience } from './experience';

describe('Experience', () => {
  let articles: HTMLElement[];

  beforeEach(async () => {
    const fixture = TestBed.createComponent(Experience);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    articles = Array.from(page.querySelectorAll('article'));
  });

  it('should present each role and period in reverse chronological order', () => {
    expect(articles.map((article) => article.querySelector('.company')?.textContent)).toEqual([
      'Projeto Zeus Eternal',
      'RFarias / TechDev',
    ]);
    const periods = articles.map((article) =>
      Array.from(article.querySelectorAll('time'), (date) => date.dateTime),
    );
    expect(periods).toEqual([
      ['2026-10', '2026-12'],
      ['2023-09', '2026-08'],
    ]);
  });

  it('should label each article with its own role heading', () => {
    const ids = new Set<string>();
    for (const article of articles) {
      const role = article.querySelector('h3')!;
      expect(role.textContent).toContain('Desenvolvedor Java Full Stack');
      expect(role.id).toBeTruthy();
      expect(article.getAttribute('aria-labelledby')).toBe(role.id);
      ids.add(role.id);
    }
    expect(ids.size).toBe(2);
  });

  it('should present five Admihair contributions and qualify the login result', () => {
    const admihair = articles[1];
    expect(admihair.textContent).toContain('Admihair');
    const contributions = admihair.querySelectorAll('li');
    expect(contributions).toHaveLength(5);
    expect(contributions[0].textContent).toMatch(/Nos testes, .*login caiu\s+mais de 80%/);
  });
});
