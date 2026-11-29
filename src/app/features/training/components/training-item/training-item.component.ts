import { ChangeDetectionStrategy, Component, input, linkedSignal, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Input } from '../../../../core/modules/form/components/input/input.component';
import { Badge } from '../../../../shared/components/badge/badge.component';
import { TrainingExerciseRow } from '../../interfaces/training';
import { formatDuration } from '../../utils/duration';

@Component({
  selector: 'app-training-item',
  imports: [Input, Badge, FormsModule],
  template: `
    <div class="flex flex-col gap-2 rounded-2xl bg-gray-700/30 p-3 h-full">
      <div class="flex items-center justify-between gap-2">
        <p class="font-medium">{{ row().name }}</p>
        <app-badge [label]="row().sets + ' × ' + row().reps" />
      </div>

      @if (row().completedAt) {
        <div class="flex items-center justify-between gap-2 text-sm text-gray-500">
          <span>{{ row().weight === null ? 'Sin peso' : row().weight + ' kg' }}</span>
          <span>{{ duration() }}</span>
        </div>
      } @else {
        <p class="text-sm text-gray-500">
          Último peso: {{ row().lastWeight === null ? '—' : row().lastWeight + ' kg' }}
        </p>

        <div class="flex items-end gap-2">
          <div class="grow">
            <app-input
              [id]="'training-weight-' + row().id"
              label="Peso (kg)"
              type="number"
              min="0"
              inputmode="decimal"
              [ngModel]="weight()"
              (ngModelChange)="weight.set($event)"
            />
          </div>

          @if (row().startedAt) {
            <button type="button" class="w-auto" (click)="submit()">Completar</button>
          } @else {
            <button type="button" class="w-auto" (click)="begin.emit()">Empezar</button>
          }
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrainingItem {
  readonly row = input.required<TrainingExerciseRow>();
  readonly begin = output<void>();
  readonly complete = output<number | null>();

  // Keyed on the row id so a reload keeps what the user typed.
  protected readonly weight = linkedSignal({
    source: () => this.row().id,
    computation: () => {
      const lastWeight = this.row().lastWeight;

      return lastWeight === null ? '' : String(lastWeight);
    },
  });

  protected duration(): string {
    const row = this.row();

    return row.startedAt === null || row.completedAt === null
      ? ''
      : formatDuration(row.completedAt - row.startedAt);
  }

  protected submit(): void {
    const raw = this.weight().trim();
    const weight = raw === '' ? null : Number(raw);

    if (weight !== null && (!Number.isFinite(weight) || weight < 0)) {
      return;
    }

    this.complete.emit(weight);
  }
}
