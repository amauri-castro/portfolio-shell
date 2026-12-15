import { TestBed } from '@angular/core/testing';

import { Experience } from './experience';

describe('Experience', () => {
  it('should present the role and employment period', async () => {
    const fixture = TestBed.createComponent(Experience);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('article h3')?.textContent).toContain(
      'Desenvolvedor Java Full Stack',
    );
    const role = page.querySelector('article h3');
    expect(role?.id).toBeTruthy();
    expect(page.querySelector('article')?.getAttribute('aria-labelledby')).toBe(role?.id);
    expect(page.querySelector('article')?.textContent).toContain('TechDev Brazil');
    expect(page.querySelectorAll('article li')).toHaveLength(3);
    const dates = page.querySelectorAll<HTMLTimeElement>('article time');
    expect(Array.from(dates, (date) => date.dateTime)).toEqual(['2023-09', '2026-12']);
  });
});
