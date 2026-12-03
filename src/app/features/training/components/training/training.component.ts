import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { filter, interval } from 'rxjs';
import { Container } from '../../../../core/components/container/container.component';
import { Button } from '../../../../core/modules/form/components/button/button.component';
import { ModalService } from '../../../../core/modules/modal/services/modal.service';
import { LayoutService } from '../../../../core/services/layout.service';
import { Section } from '../../../../shared/components/section/section.component';
import { DashboardService } from '../../../dashboard/services/dashboard.service';
import { exerciseImage } from '../../../exercises/constants/exercises.constant';
import { TrainingExerciseRow, TrainingPreview, TrainingSession } from '../../interfaces/training';
import { TrainingService } from '../../services/training.service';
import { formatClock } from '../../utils/duration';
import { TrainingStack } from '../training-stack/training-stack.component';

@Component({
  selector: 'app-training',
  imports: [Container, Button, Section, RouterLink, TrainingStack],
  templateUrl: './training.component.html',
  styles: `
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrainingPage {
  private readonly training = inject(TrainingService);
  private readonly modal = inject(ModalService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly layout = inject(LayoutService);
  private readonly document = inject(DOCUMENT);

  protected readonly today = inject(DashboardService).rows;

  readonly session = signal<TrainingSession | null>(null);
  readonly rows = signal<TrainingExerciseRow[]>([]);
  readonly preview = signal<TrainingPreview | null>(null);

  private readonly tick = toSignal(interval(1000), { initialValue: 0 });

  protected readonly clock = computed(() => {
    this.tick();

    const session = this.session();

    return formatClock(session ? Date.now() - session.startedAt : 0);
  });
  protected readonly title = computed(() => this.session()?.planName ?? 'Entrenamiento');
  protected readonly completed = computed(
    () => this.rows().filter((row) => row.completedAt !== null).length,
  );

  constructor() {
    this.load();

    // Coming from a plan detail: show that plan's summary, even if it is not scheduled today.
    const planId = Number(this.route.snapshot.queryParamMap.get('plan'));

    if (planId) {
      this.select(planId);
    }

    this.destroyRef.onDestroy(() => this.layout.menuHidden.set(false));
  }

  protected select(planId: number): void {
    this.preview.set(this.training.preview(planId));
  }

  protected cancelPreview(): void {
    this.preview.set(null);
  }

  protected start(): void {
    const preview = this.preview();

    if (!preview) {
      return;
    }

    if (this.training.start(preview.planId) !== null) {
      this.load();
    }
  }

  protected completeSet(event: { setId: number; weight: number }): void {
    this.training.completeSet(event.setId, event.weight);
    this.load();
  }

  protected completeExercise(id: number): void {
    this.training.complete(id);
    this.load();
  }

  protected finish(): void {
    const session = this.session();

    if (!session) {
      return;
    }

    this.training.finish(session.id);
    this.session.set(null);
    this.rows.set([]);
    this.layout.menuHidden.set(false);
    void this.router.navigate(['/app/training/history']);
  }

  protected askCancel(): void {
    const modalId = this.modal.open({
      title: 'Cancelar entrenamiento',
      subtitle: 'Se cancelará el entrenamiento y no se guardará el progreso actual.',
      type: 'error',
      okLabel: 'Cancelar entrenamiento',
    });

    this.modal.action$
      .pipe(
        filter((event) => event.id === modalId && event.action === 'ok'),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        const session = this.session();

        if (session) {
          this.training.remove(session.id);
        }

        this.load();
      });
  }

  protected image(id: string): string {
    return exerciseImage(id, this.document);
  }

  private load(): void {
    const session = this.training.current();

    this.preview.set(null);
    this.session.set(session);
    this.rows.set(session ? this.training.rows(session.id) : []);
    this.layout.menuHidden.set(session !== null);
  }
}
