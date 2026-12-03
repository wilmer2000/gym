import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Input } from '../../../../core/modules/form/components/input/input.component';
import { Badge } from '../../../../shared/components/badge/badge.component';
import { exerciseImage } from '../../../exercises/constants/exercises.constant';
import { TrainingExerciseRow, TrainingSetRow } from '../../interfaces/training';
import { Button } from '../../../../core/modules/form/components/button/button.component';

// One card per exercise: the first pending one is the front card and the rest
// peek out behind it. Advancing is the Siguiente button, not a gesture.
@Component({
  selector: 'app-training-stack',
  imports: [Input, Badge, FormsModule, Button],
  templateUrl: './training-stack.component.html',
  styles: `
    :host {
      display: block;
    }

    .stack {
      display: grid;
    }

    .card {
      grid-area: 1 / 1;
      align-self: start;
      transform-origin: top center;
      transition: transform 300ms ease;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrainingStack {
  private readonly document = inject(DOCUMENT);
  readonly rows = input.required<TrainingExerciseRow[]>();
  readonly setComplete = output<{ setId: number; weight: number }>();
  readonly exerciseComplete = output<number>();

  // Only what is left: index 0 is the front card.
  protected readonly pending = computed(() =>
    this.rows().filter((row) => row.completedAt === null),
  );

  protected readonly front = computed(() => this.pending()[0] ?? null);

  // First set without a weight is the one being done.
  protected readonly currentSet = computed(() => this.nextSet(this.front()));

  protected nextSet(row: TrainingExerciseRow | null): TrainingSetRow | null {
    return row?.setRows.find((set) => set.weight === null) ?? null;
  }

  protected isDone(row: TrainingExerciseRow): boolean {
    return row.setRows.every((set) => set.weight !== null);
  }

  // Keyed on the set so each one starts with its own last weight.
  protected readonly weight = linkedSignal({
    source: () => this.currentSet()?.id,
    computation: () => {
      const last = this.currentSet()?.lastWeight;

      return last === null || last === undefined ? '' : String(last);
    },
  });

  protected readonly invalid = computed(() => {
    const raw = this.weight().trim();
    const value = Number(raw);

    return raw === '' || !Number.isFinite(value) || value < 0;
  });

  protected readonly offset = computed(
    () => Math.min(Math.max(this.pending().length - 1, 0), 3) * 36,
  );

  protected image(id: string): string {
    return exerciseImage(id, this.document);
  }

  protected transform(index: number): Record<string, string> {
    const depth = Math.min(index, 4);

    return {
      transform: `translateY(${depth * 36}px) scale(${1 - depth * 0.03})`,
      filter: `blur(${depth * 0.8}px)`,
      opacity: String(1 - depth * 0.22),
    };
  }

  protected submit(): void {
    const set = this.currentSet();

    if (this.invalid() || !set) {
      return;
    }

    this.setComplete.emit({ setId: set.id, weight: Number(this.weight()) });
  }

  protected next(): void {
    const front = this.front();

    if (front) {
      this.exerciseComplete.emit(front.id);
    }
  }
}
