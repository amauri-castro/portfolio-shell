import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should give each internal link a unique destination', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    for (const link of page.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not([href="#"])')) {
      expect(page.querySelectorAll(link.hash)).toHaveLength(1);
    }
  });

  it('should render the hero heading', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Amauri Castro');
  });

  it('should let keyboard users skip navigation and reach the main content', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const firstLink = page.querySelector('a');
    const main = page.querySelector('main');

    expect(main?.id).toBeTruthy();
    expect(firstLink?.getAttribute('href')).toBe(`#${main?.id}`);
    expect(main?.getAttribute('tabindex')).toBe('-1');
  });

  it('should link both project shortcuts to the projects section', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('nav a[href="#projects"]')).toBeTruthy();
    expect(page.querySelector('app-hero a[href="#projects"]')).toBeTruthy();
    expect(page.querySelector('main section#projects h2')?.textContent).toContain('Projetos');
  });

  it('should number the four sections without changing their accessible headings', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const headings = page.querySelectorAll('main section > h2');
    expect(
      Array.from(headings, (h) => h.querySelector('[aria-hidden="true"]')?.textContent),
    ).toEqual(['01 /', '02 /', '03 /', '04 /']);
    expect(Array.from(headings, (h) => h.lastChild?.textContent?.trim())).toEqual([
      'Projetos',
      'Sobre',
      'Experiência',
      'Contato',
    ]);
  });

  it('should link the navigation to the professional sections', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    for (const id of ['about', 'experience', 'contact']) {
      expect(page.querySelector(`nav a[href="#${id}"]`)).toBeTruthy();
      expect(page.querySelector(`main section#${id} h2`)?.textContent).toBeTruthy();
    }
  });
});
