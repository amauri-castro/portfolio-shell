import { TestBed } from '@angular/core/testing';

import { About } from './about';

describe('About', () => {
  it('should introduce the developer under a section heading', async () => {
    const fixture = TestBed.createComponent(About);
    await fixture.whenStable();
    const section = fixture.nativeElement as HTMLElement;

    expect(section.querySelector('h2')?.textContent).toContain('Sobre mim');
    expect(section.querySelector('p')?.textContent?.trim()).toBeTruthy();
  });
});
