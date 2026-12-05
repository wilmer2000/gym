import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterOutlet,
  TitleStrategy,
} from '@angular/router';
import { filter, map } from 'rxjs';
import { PillTab, PillTabs } from '../../../shared/components/pill-tabs/pill-tabs.component';
import { Container } from '../container/container.component';

// Page shell with pill-tab navigation: title comes from the active route, children render in the outlet.
@Component({
  selector: 'app-page-base',
  imports: [Container, PillTabs, RouterOutlet],
  template: `
    <app-container [title]="title()">
      <app-pill-tabs [tabs]="tabs" />
      <div class="flex flex-col h-full w-full">
        <router-outlet />
      </div>
    </app-container>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageBase {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly titleStrategy = inject(TitleStrategy);

  readonly tabs: PillTab[] = this.route.snapshot.data['tabs'] ?? [];
  readonly title = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.titleStrategy.buildTitle(this.router.routerState.snapshot)),
    ),
    { initialValue: this.titleStrategy.buildTitle(this.router.routerState.snapshot) },
  );
}
