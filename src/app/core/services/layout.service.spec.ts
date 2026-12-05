import { LayoutService } from './layout.service';

describe('LayoutService', () => {
  it('keeps the menu visible by default and lets screens hide it', () => {
    const service = new LayoutService();

    expect(service.menuHidden()).toBe(false);

    service.menuHidden.set(true);

    expect(service.menuHidden()).toBe(true);
  });
});
