import { TestBed } from '@angular/core/testing';
import { ModalService } from '../../../../core/modules/modal/services/modal.service';
import { MeasurementInput } from '../../interfaces/profile';
import { MeasurementForm } from './measurement-form.component';

describe('MeasurementForm', () => {
  it('writes the edited values into the row the opener keeps', async () => {
    const modal = TestBed.inject(ModalService);
    const row: MeasurementInput = {
      profileId: 1,
      date: '2026-12-05',
      weight: 0,
      bodyFat: null,
      notes: null,
    };

    const id = modal.open({ component: MeasurementForm, data: { row } });
    const fixture = TestBed.createComponent(MeasurementForm);
    fixture.componentRef.setInput('data', { row });

    await fixture.whenStable();

    const form = fixture.componentInstance as unknown as {
      weight: { set(value: string): void };
    };
    form.weight.set('80');
    fixture.detectChanges();
    await fixture.whenStable();

    modal.trigger('ok', id);

    expect(row.weight).toBe(80);
  });
});
