import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon } from '@ng-icons/core';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MENU_ITEMS } from '../../../constants/menu.constant';

export interface NavItem {
  label: string;
  route: string;
  icon: string;
}

interface DotState {
  transform: string;
  width: string;
  height: string;
}

@Component({
  selector: 'app-menu',
  imports: [RouterLink, RouterLinkActive, NgIcon],
  template: `
    <div class="flex w-full justify-center">
      <nav
        #nav
        class="relative flex justify-between p-2 gap-2 rounded-full card glass text-white w-full"
      >
        <span
          class="dot rounded-full bg-primary pointer-events-none"
          [style.transform]="dotState().transform"
          [style.width]="dotState().width"
          [style.height]="dotState().height"
        ></span>

        @for (item of navItems(); track item.route) {
          <a
            #link
            class="relative size-12 rounded-full flex items-center justify-center text-center z-10"
            [routerLink]="item.route"
            [routerLinkActive]="'text-zinc-900'"
            ariaCurrentWhenActive="location"
          >
            <ng-icon [name]="item.icon" class="text-xl" />
          </a>
        }
      </nav>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .dot {
      position: absolute;
      top: 0;
      left: 0;
      height: 3rem;
      transition:
        transform 400ms cubic-bezier(0.22, 1, 0.36, 1),
        width 400ms cubic-bezier(0.22, 1, 0.36, 1);
      will-change: transform;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Menu {
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  private navRef = viewChild.required<ElementRef<HTMLElement>>('nav');
  private links = viewChildren<ElementRef<HTMLElement>>('link');

  navItems = signal<NavItem[]>(MENU_ITEMS);
  dotState = signal<DotState>({ transform: 'translate(0, 0)', width: '3rem', height: '3rem' });

  constructor() {
    // Recalcular en cada navegación
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.scheduleSync());

    // Recalcular si el nav cambia de tamaño (resize, cambio de fuente, etc.)
    afterNextRender(() => {
      const ro = new ResizeObserver(() => this.scheduleSync());
      ro.observe(this.navRef().nativeElement);
      this.destroyRef.onDestroy(() => ro.disconnect());
      this.scheduleSync();
    });
  }

  private scheduleSync(): void {
    // rAF garantiza que routerLinkActive ya aplicó aria-current
    requestAnimationFrame(() => this.syncDot());
  }

  private syncDot(): void {
    const activeLink = this.links().find(
      (link) => link.nativeElement.getAttribute('aria-current') === 'location',
    );
    if (!activeLink) return;

    const navRect = this.navRef().nativeElement.getBoundingClientRect();
    const targetRect = activeLink.nativeElement.getBoundingClientRect();

    const x = targetRect.left - navRect.left - 1;
    const y = targetRect.top - navRect.top - 1;
    const width = targetRect.width;
    const height = targetRect.height;

    this.dotState.set({
      transform: `translate(${x}px, ${y}px)`,
      width: `${width}px`,
      height: `${height}px`,
    });
  }
}
