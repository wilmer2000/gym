import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DatabaseSection } from '../sections/database-section/database-section.component';
import { DeleteAccountSection } from '../sections/delete-account-section/delete-account-section.component';

@Component({
  selector: 'app-config',
  imports: [DatabaseSection, DeleteAccountSection],
  templateUrl: './config.component.html',
  host: {
    class: 'block w-full',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Config {}
