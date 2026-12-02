import { ChangeDetectionStrategy, Component, DestroyRef, effect, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { LayoutService } from '../../../services/layout.service';
import { Menu } from '../menu/menu.component';
import { ModalService } from '../../../modules/modal/services/modal.service';
import { InstallService } from '../../../services/install.service';
import { StorageService } from '../../../services/storage.service';

const INVITE_DISMISSED_KEY = 'install-invite-dismissed';

@Component({
  selector: 'app-base',
  imports: [RouterOutlet, Menu],
  templateUrl: './base.component.html',
  styles: `
    :host {
      display: block;
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Base {
  protected readonly layout = inject(LayoutService);
  protected readonly modal = inject(ModalService);
  private readonly install = inject(InstallService);
  private readonly storage = inject(StorageService);
  private readonly destroyRef = inject(DestroyRef);
  private inviteId = 0;

  constructor() {
    effect(() => {
      if (
        !this.install.canInstall() ||
        this.inviteId ||
        this.storage.getItem<boolean>(INVITE_DISMISSED_KEY)
      ) {
        return;
      }

      this.inviteId = this.modal.open({
        title: 'Instalá la app',
        subtitle: 'Abrila desde tu pantalla de inicio, más rápido y sin conexión.',
        okLabel: 'Instalar',
        closeLabel: 'Ahora no',
      });
    });

    this.modal.action$
      .pipe(
        filter((event) => event.id === this.inviteId),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => {
        if (event.action === 'ok') {
          void this.install.install();
          return;
        }

        this.storage.setItem(INVITE_DISMISSED_KEY, true);
      });
  }
}
