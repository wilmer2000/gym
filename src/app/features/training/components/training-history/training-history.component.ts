import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { Container } from '../../../../core/components/container/container.component';
import { Button } from '../../../../core/modules/form/components/button/button.component';
import { ModalService } from '../../../../core/modules/modal/services/modal.service';
import { Section } from '../../../../shared/components/section/section.component';
import { TrainingExerciseRow, TrainingSummary } from '../../interfaces/training';
import { TrainingService } from '../../services/training.service';
import { formatDuration } from '../../utils/duration';

interface HistoryEntry {
  summary: TrainingSummary;
  rows: TrainingExerciseRow[];
}

@Component({
  selector: 'app-training-history',
  imports: [Container, Button, Section, RouterLink, DatePipe],
  templateUrl: './training-history.component.html',
  styles: `
    :host {
      display: block;
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrainingHistoryPage {
  private readonly training = inject(TrainingService);
  private readonly modal = inject(ModalService);
  private readonly destroyRef = inject(DestroyRef);

  readonly history = signal<HistoryEntry[]>([]);
  protected readonly format = formatDuration;

  constructor() {
    this.load();
  }

  protected remove(id: number): void {
    const modalId = this.modal.open({
      title: 'Eliminar entrenamiento',
      subtitle: 'Se eliminará el entrenamiento del historial de forma permanente.',
      type: 'error',
      okLabel: 'Eliminar',
    });

    this.modal.action$
      .pipe(
        filter((event) => event.id === modalId && event.action === 'ok'),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.training.remove(id);
        this.load();
      });
  }

  private load(): void {
    this.history.set(
      this.training.history().map((summary) => ({
        summary,
        rows: this.training.rows(summary.session.id),
      })),
    );
  }
}
