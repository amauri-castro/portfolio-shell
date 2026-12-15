import { TestBed } from '@angular/core/testing';

import { Contact } from './contact';

describe('Contact', () => {
  it('should link to the professional profiles and announce new tabs', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const section = fixture.nativeElement as HTMLElement;
    const links = section.querySelectorAll('a');

    expect(Array.from(links, (link) => link.href)).toEqual([
      'https://www.linkedin.com/in/amauri-castro/',
      'https://github.com/amauri-castro',
    ]);
    for (const link of links) {
      expect(link.relList.contains('noopener')).toBe(true);
      expect(link.relList.contains('noreferrer')).toBe(true);
      expect(link.target).toBe('_blank');
      expect(link.getAttribute('aria-label')).toContain('abre em nova aba');
    }
  });
});
