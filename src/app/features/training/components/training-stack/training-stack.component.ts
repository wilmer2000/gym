import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Input } from '../../../../core/modules/form/components/input/input.component';
import { Badge } from '../../../../shared/components/badge/badge.component';
import { exerciseImage } from '../../../exercises/constants/exercises.constant';
import { TrainingExerciseRow } from '../../interfaces/training';

// One card per exercise: the first pending one is the front card and the rest
// peek out behind it. Advancing is the Siguiente button, not a gesture.
@Component({
  selector: 'app-training-stack',
  imports: [Input, Badge, FormsModule],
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
  readonly rows = input.required<TrainingExerciseRow[]>();
  readonly complete = output<number>();

  // Only what is left: index 0 is the front card.
  protected readonly pending = computed(() =>
    this.rows().filter((row) => row.completedAt === null),
  );

  protected readonly front = computed(() => this.pending()[0] ?? null);

  // Keyed on the front row so the next card starts with its own last weight.
  protected readonly weight = linkedSignal({
    source: () => this.front()?.id,
    computation: () => {
      const last = this.front()?.lastWeight;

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
    return exerciseImage(id);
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
    if (this.invalid()) {
      return;
    }

    this.complete.emit(Number(this.weight()));
  }
}
