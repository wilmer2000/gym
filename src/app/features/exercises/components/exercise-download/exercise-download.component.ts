import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { ModalService } from '../../../../core/modules/modal/services/modal.service';
import { ExercisesService } from '../../services/exercises.service';

// Hosted by the modal from the exercise list the first time it is opened.
@Component({
  selector: 'app-exercise-download',
  template: `
    <div class="flex flex-col gap-3">
      <p class="text-sm text-gray-400">
        Descargando información de ejercicios… Espera a que termine.
      </p>
      <div class="h-2 w-full overflow-hidden rounded-full bg-gray-700">
        <div class="h-full bg-primary transition-all" [style.width.%]="percent()"></div>
      </div>
      <p class="text-sm text-gray-400">{{ progress().done }} / {{ progress().total }}</p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExerciseDownload {
  private readonly modal = inject(ModalService);
  private readonly catalog = inject(ExercisesService);

  protected readonly progress = this.catalog.imagesProgress;
  protected readonly percent = computed(() => {
    const { done, total } = this.progress();

    return total ? (done / total) * 100 : 0;
  });

  constructor() {
    void this.catalog.prefetchImages();

    effect(() => {
      const id = this.modal.modal()?.id;

      if (id === undefined) {
        return;
      }

      this.modal.guard(id, () => {
        const { done, total } = this.progress();

        return total > 0 && done >= total;
      });
    });
  }
}
