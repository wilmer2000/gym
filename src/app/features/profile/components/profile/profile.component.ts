import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PillTab, PillTabs } from '../../../../shared/components/pill-tabs/pill-tabs.component';

@Component({
  selector: 'app-profile',
  imports: [RouterOutlet, PillTabs],
  template: `
    <div class="flex w-full flex-col gap-6">
      <app-pill-tabs [tabs]="tabs" />
      <router-outlet />
    </div>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePage {
  readonly tabs: PillTab[] = [
    { id: 'profile', label: 'Perfil', link: '/app/profile/profile' },
    { id: 'config', label: 'Config', link: '/app/profile/config' },
  ];
}
