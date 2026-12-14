import { TestBed } from '@angular/core/testing';

import { Projects } from './projects';

describe('Projects', () => {
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
    }).compileComponents();

    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    page = fixture.nativeElement;
  });

  it('should render each project with a heading, status and technologies', () => {
    const articles = page.querySelectorAll('article');
    expect(articles).toHaveLength(2);
    for (const article of articles) {
      const heading = article.querySelector('h3');
      expect(heading?.textContent).toBeTruthy();
      expect(article.getAttribute('aria-labelledby')).toBe(heading?.id);
      expect(article.querySelector('.status')?.textContent).toBeTruthy();
      expect(article.querySelectorAll('li').length).toBeGreaterThan(0);
    }
  });

  it('should link to the portfolio repository and published site', () => {
    const portfolio = page.querySelector('article[aria-labelledby="portfolio-shell"]');
    expect(portfolio?.textContent).toContain('Publicado');
    expect(
      portfolio?.querySelector('a[href="https://github.com/amauri-castro/portfolio-shell"]'),
    ).toBeTruthy();
    expect(portfolio?.querySelector('a[href="https://amauricastro.dev.br/"]')).toBeTruthy();
  });

  it('should show only the repository when the station has no demo', () => {
    const station = page.querySelector('article[aria-labelledby="estacao-meteorologica"]');
    expect(station?.textContent).toContain('Em desenvolvimento');
    expect(station?.querySelectorAll('a')).toHaveLength(1);
    expect(station?.querySelector('a')?.getAttribute('href')).toBe(
      'https://github.com/amauri-castro/estacao-meteorologica',
    );
  });
});
