import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Container } from '../../../../components/container/container.component';
import { Section } from '../../../../../shared/components/section/section.component';
import { DatabaseSection } from '../sections/database-section/database-section.component';
import { DeleteAccountSection } from '../sections/delete-account-section/delete-account-section.component';

@Component({
  selector: 'app-config',
  imports: [Container, DatabaseSection, DeleteAccountSection, Section],
  templateUrl: './config.component.html',
  styles: `
    :host {
      display: block;
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Config {
  private readonly router = inject(Router);

  startOnboarding(): void {
    void this.router.navigate(['/onboarding']);
  }
}
