import { TestBed } from '@angular/core/testing';
import { Badge } from './badge.component';

describe('Badge', () => {
  it('renders the label with the default color', async () => {
    const fixture = TestBed.createComponent(Badge);
    fixture.componentRef.setInput('label', 'Fuerza');

    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Fuerza');
    expect(el.querySelector('p')?.className).toContain('bg-gray-600/30');
  });

  it('drops the background when clean is set', async () => {
    const fixture = TestBed.createComponent(Badge);
    fixture.componentRef.setInput('label', 'Fuerza');
    fixture.componentRef.setInput('clean', true);

    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('p')?.className).not.toContain('bg-gray-600/30');
  });
});
