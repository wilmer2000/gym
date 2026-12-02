import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InstallService } from '../../services/install.service';

@Component({
  selector: 'app-landing',
  imports: [RouterLink],
  template: `
    <main class="flex min-h-svh flex-col items-center justify-center gap-10 p-8 text-center">
      <div class="flex flex-col gap-3">
        <h1 class="text-4xl">GymPlan</h1>
        <p class="max-w-sm text-neutral-400">
          Tus planes, tus entrenamientos y tu progreso. Instalá la app para abrirla desde tu
          pantalla de inicio.
        </p>
      </div>

      @if (install.canInstall()) {
        <button
          type="button"
          (click)="install.install()"
          class="rounded-4xl bg-primary px-8 py-4 text-lg font-medium text-neutral-950"
        >
          Descargar la app
        </button>
      } @else if (ios) {
        <p class="max-w-xs text-sm text-neutral-400">
          Para instalar en iOS: tocá <span class="text-gray-200">Compartir</span> y elegí
          <span class="text-gray-200">Añadir a pantalla de inicio</span>.
        </p>
      }

      <a routerLink="/app" class="text-sm text-primary underline">Entrar</a>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Landing {
  protected readonly install = inject(InstallService);
  protected readonly ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
}
