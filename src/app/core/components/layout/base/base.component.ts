import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LayoutService } from '../../../services/layout.service';
import { Menu } from '../menu/menu.component';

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
}
