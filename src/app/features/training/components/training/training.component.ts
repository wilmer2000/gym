import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { Container } from '../../../../core/components/container/container.component';
import { Button } from '../../../../core/modules/form/components/button/button.component';
import { ModalService } from '../../../../core/modules/modal/services/modal.service';
import { Section } from '../../../../shared/components/section/section.component';
import { DashboardService } from '../../../dashboard/services/dashboard.service';
import { TrainingExerciseRow, TrainingSession } from '../../interfaces/training';
import { TrainingService } from '../../services/training.service';
import { TrainingStack } from '../training-stack/training-stack.component';

@Component({
  selector: 'app-training',
  imports: [Container, Button, Section, RouterLink, DatePipe, TrainingStack],
  templateUrl: './training.component.html',
  styles: `
    :host {
      display: block;
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrainingPage {
  private readonly training = inject(TrainingService);
  private readonly modal = inject(ModalService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly today = inject(DashboardService).rows;

  readonly session = signal<TrainingSession | null>(null);
  readonly rows = signal<TrainingExerciseRow[]>([]);

  constructor() {
    this.load();
  }

  protected start(planId: number): void {
    if (this.training.start(planId) !== null) {
      this.load();
    }
  }

  protected begin(row: TrainingExerciseRow): void {
    this.training.begin(row.id);
    this.load();
  }

  protected complete(row: TrainingExerciseRow, weight: number | null): void {
    this.training.complete(row.id, weight);
    this.load();
  }

  protected drop(event: CdkDragDrop<TrainingExerciseRow[]>): void {
    const row = event.item.data as TrainingExerciseRow;

    this.complete(row, row.weight);
  }

  protected finish(): void {
    const session = this.session();

    if (!session) {
      return;
    }

    const pending = this.rows().filter((row) => row.completedAt === null).length;
    const modalId = this.modal.open({
      title: 'Terminar entrenamiento',
      subtitle: pending
        ? `Quedan ${pending} ejercicio${pending === 1 ? '' : 's'} sin completar.`
        : 'Se guardará la sesión en el historial.',
      okLabel: 'Terminar',
    });

    this.modal.action$
      .pipe(
        filter((event) => event.id === modalId && event.action === 'ok'),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.training.finish(session.id);
        void this.router.navigate(['/training/history']);
      });
  }

  private load(): void {
    const session = this.training.current();

    this.session.set(session);
    this.rows.set(session ? this.training.rows(session.id) : []);
  }
}
