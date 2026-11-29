import { CdkDrag, CdkDragEnd, CdkDragHandle, CdkDropList } from '@angular/cdk/drag-drop';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TrainingExerciseRow } from '../../interfaces/training';
import { TrainingItem } from '../training-item/training-item.component';

// Vertical card stack: the first pending exercise is the front card, the
// completed ones fan behind it. Pulling the front card far enough only
// reports the gesture; the page decides what to persist.
@Component({
  selector: 'app-training-stack',
  imports: [CdkDrag, CdkDropList, CdkDragHandle, TrainingItem],
  template: `
    <div
      class="stack"
      cdkDropList
      [cdkDropListSortingDisabled]="true"
      [style.paddingBottom.px]="(sorted().length - 1) * 30"
    >
      @for (row of sorted(); track row.id; let i = $index) {
        <div
          class="card h-100"
          [style.transform]="transform(i)"
          [style.zIndex]="sorted().length - i"
        >
          <div
            cdkDrag
            [cdkDragData]="row"
            [cdkDragDisabled]="i > 0 || row.completedAt !== null"
            class="flex flex-col h-full"
            (cdkDragEnded)="end($event)"
          >
            <app-training-item
              cdkDragHandle
              [row]="row"
              (begin)="begin.emit(row)"
              (complete)="complete.emit({ row, weight: $event })"
            />
          </div>
        </div>
      }
    </div>
  `,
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
      border-radius: 1rem;
      background: var(--color-app);
      transform-origin: bottom center;
      transition: transform 300ms ease;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrainingStack {
  readonly rows = input.required<TrainingExerciseRow[]>();
  readonly dropped = output<CdkDragEnd<TrainingExerciseRow>>();
  readonly begin = output<TrainingExerciseRow>();
  readonly complete = output<{ row: TrainingExerciseRow; weight: number | null }>();

  // The card has to be pulled this far (vertically) before the gesture counts,
  // so a short accidental drag does not complete the exercise.
  private static readonly pullDistance = 120;

  // Pending first: index 0 is the front card.
  protected readonly sorted = computed(() => [
    ...this.rows().filter((row) => row.completedAt === null),
    ...this.rows().filter((row) => row.completedAt !== null),
  ]);

  protected end(event: CdkDragEnd<TrainingExerciseRow>): void {
    if (Math.abs(event.distance.y) < TrainingStack.pullDistance) {
      return;
    }

    this.dropped.emit(event);
  }

  protected transform(index: number): string {
    return `translateY(${index * 36}px) scale(${1 - index * 0.04})`;
  }
}
