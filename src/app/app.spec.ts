import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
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
