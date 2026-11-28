import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChartData } from '../../../../core/components/chart/chart-data';
import { Chart } from '../../../../core/components/chart/chart.component';
import { Container } from '../../../../core/components/container/container.component';
import { Button } from '../../../../core/modules/form/components/button/button.component';
import { Section } from '../../../../shared/components/section/section.component';
import { TrainingSummary } from '../../interfaces/training';
import { TrainingService } from '../../services/training.service';
import { formatDuration } from '../../utils/duration';

@Component({
  selector: 'app-training-history',
  imports: [Container, Button, Section, Chart, RouterLink, DatePipe],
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

  readonly history = signal<TrainingSummary[]>([]);
  readonly progress = signal<{ exerciseId: string; name: string; data: ChartData[] }[]>([]);

  protected readonly format = formatDuration;
  protected readonly axis = { title: 'Peso (kg)', format: 'number' as const };

  constructor() {
    this.history.set(this.training.history());
    this.progress.set(
      this.training.progress().map((item) => ({
        exerciseId: item.exerciseId,
        name: item.name,
        data: item.points.map((point) => ({
          label: point.label,
          color: '#7CCF00',
          value: point.value,
        })),
      })),
    );
  }
}
