import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export interface PillTab {
  id: string;
  label: string;
  link: string;
}

interface PillState {
  transform: string;
  width: string;
  height: string;
}

@Component({
  selector: 'app-pill-tabs',
  imports: [RouterLink],
  template: `
    <div class="flex w-full justify-center">
      <nav #nav class="relative flex p-2 gap-2 rounded-full card glass text-white w-full">
        <span
          class="pill rounded-full bg-primary pointer-events-none"
          [style.transform]="pillState().transform"
          [style.width]="pillState().width"
          [style.height]="pillState().height"
        ></span>

        @for (tab of tabs(); track tab.id) {
          <a
            #tab
            class="relative flex-1 h-12 px-3 rounded-full flex items-center justify-center text-center z-10 text-sm truncate"
            [class.text-zinc-900]="selectedId() === tab.id"
            [attr.aria-current]="selectedId() === tab.id ? 'location' : null"
            [attr.tabindex]="tab.link ? null : 0"
            [routerLink]="tab.link || null"
            (click)="select(tab)"
            (keydown.enter)="select(tab)"
            (keydown.space)="$event.preventDefault(); select(tab)"
          >
            {{ tab.label }}
          </a>
        }
      </nav>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .pill {
      position: absolute;
      top: 0;
      left: 0;
      transition:
        transform 400ms cubic-bezier(0.22, 1, 0.36, 1),
        width 400ms cubic-bezier(0.22, 1, 0.36, 1);
      will-change: transform;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PillTabs {
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  private navRef = viewChild.required<ElementRef<HTMLElement>>('nav');
  private links = viewChildren<ElementRef<HTMLElement>>('tab');

  tabs = input<PillTab[]>([]);
  onSelect = output<string>();
  selectedId = signal('');
  pillState = signal<PillState>({ transform: 'translate(0, 0)', width: '0', height: '3rem' });

  constructor() {
    // Sincronizar tras cada navegación (incluye atrás/adelante del navegador).
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.selectedId.set(this.activeId());
        this.scheduleSync();
      });

    // Recalcular si cambian los tabs o su contenido.
    effect(() => {
      this.selectedId.set(this.activeId());
      this.scheduleSync();
    });

    // Recalcular si el nav cambia de tamaño (resize, cambio de fuente, etc.)
    afterNextRender(() => {
      const ro = new ResizeObserver(() => this.scheduleSync());
      ro.observe(this.navRef().nativeElement);
      this.destroyRef.onDestroy(() => ro.disconnect());
      this.scheduleSync();
    });
  }

  select(tab: PillTab): void {
    // Con link, el router navega y NavigationEnd actualiza el activo.
    if (tab.link) return;

    this.selectedId.set(tab.id);
    this.scheduleSync();
    this.onSelect.emit(tab.id);
  }

  private activeId(): string {
    return (
      this.tabs().find(
        (tab) =>
          tab.link &&
          this.router.isActive(tab.link, {
            paths: 'subset',
            queryParams: 'ignored',
            fragment: 'ignored',
            matrixParams: 'ignored',
          }),
      )?.id ?? ''
    );
  }

  private scheduleSync(): void {
    // rAF garantiza que aria-current ya se aplicó al DOM
    requestAnimationFrame(() => this.syncPill());
  }

  private syncPill(): void {
    const activeLink = this.links().find(
      (link) => link.nativeElement.getAttribute('aria-current') === 'location',
    );
    if (!activeLink) {
      this.pillState.set({ transform: 'translate(0, 0)', width: '0', height: '3rem' });
      return;
    }

    const navRect = this.navRef().nativeElement.getBoundingClientRect();
    const targetRect = activeLink.nativeElement.getBoundingClientRect();

    this.pillState.set({
      transform: `translate(${targetRect.left - navRect.left - 1}px, ${targetRect.top - navRect.top - 1}px)`,
      width: `${targetRect.width}px`,
      height: `${targetRect.height}px`,
    });
  }
}
