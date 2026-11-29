import { CdkDrag, CdkDragDrop, CdkDragHandle, CdkDropList } from '@angular/cdk/drag-drop';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TrainingExerciseRow } from '../../interfaces/training';
import { TrainingItem } from '../training-item/training-item.component';

// Vertical card stack: the first pending exercise is the front card, the
// completed ones fan upward behind it. Dropping the front card only reports
// the drop; the page decides what to persist.
@Component({
  selector: 'app-training-stack',
  imports: [CdkDrag, CdkDropList, CdkDragHandle, TrainingItem],
  template: `
    <div
      class="stack"
      cdkDropList
      [cdkDropListSortingDisabled]="true"
      [style.paddingBottom.px]="(sorted().length - 1) * 30"
      (cdkDropListDropped)="dropped.emit($event)"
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
          >
            @if (i === 0 && row.completedAt === null) {
              <app-training-item
                class="w-full h-full"
                cdkDragHandle
                [row]="row"
                (begin)="begin.emit(row)"
                (complete)="complete.emit({ row, weight: $event })"
              />
            } @else {
              <app-training-item
                class="w-full h-full"
                [row]="row"
                (begin)="begin.emit(row)"
                (complete)="complete.emit({ row, weight: $event })"
              />
            }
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
      transform-origin: top center;
      transition: transform 300ms ease;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrainingStack {
  readonly rows = input.required<TrainingExerciseRow[]>();
  readonly dropped = output<CdkDragDrop<TrainingExerciseRow[]>>();
  readonly begin = output<TrainingExerciseRow>();
  readonly complete = output<{ row: TrainingExerciseRow; weight: number | null }>();

  // Pending first: index 0 is the front card.
  protected readonly sorted = computed(() => [
    ...this.rows().filter((row) => row.completedAt === null),
    ...this.rows().filter((row) => row.completedAt !== null),
  ]);

  protected transform(index: number): string {
    return `translateY(${index * 36}px) scale(${1 - index * 0.04})`;
  }
}
