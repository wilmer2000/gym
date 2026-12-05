import { ModalEvent } from '../interfaces/modal.interface';
import { ModalService } from './modal.service';

describe('ModalService', () => {
  let service: ModalService;

  beforeEach(() => {
    service = new ModalService();
  });

  it('opens with the default state', () => {
    const id = service.open();

    expect(service.modal()).toEqual({
      id,
      title: 'Aviso',
      subtitle: '',
      type: 'info',
      buttons: { okButton: true, closeButton: true, backButton: false },
      okLabel: 'Aceptar',
      closeLabel: 'Cerrar',
      data: undefined,
      component: undefined,
    });
  });

  it('stacks modals and reveals the previous one when the top closes', () => {
    const first = service.open({ title: 'Uno' });
    const second = service.open({ title: 'Dos' });

    expect(service.modal()?.id).toBe(second);

    service.close(second);

    expect(service.modal()?.id).toBe(first);
  });

  it('emits the action and closes the modal', () => {
    const events: ModalEvent[] = [];
    service.action$.subscribe((event) => events.push(event));

    const id = service.open();
    service.trigger('ok');

    expect(events).toEqual([{ id, action: 'ok' }]);
    expect(service.modal()).toBeNull();
  });

  it('blocks ok while the guard returns false', () => {
    const events: ModalEvent[] = [];
    service.action$.subscribe((event) => events.push(event));

    const id = service.open();
    let canClose = false;
    service.guard(id, () => canClose);

    service.trigger('ok');

    expect(events).toEqual([]);
    expect(service.modal()?.id).toBe(id);

    canClose = true;
    service.trigger('ok');

    expect(events).toEqual([{ id, action: 'ok' }]);
    expect(service.modal()).toBeNull();
  });

  it('ignores actions for an unknown modal id', () => {
    service.open();

    service.trigger('ok', 99);

    expect(service.modal()).not.toBeNull();
  });

  it('closes every modal and emits each id', () => {
    const closed: number[] = [];
    service.closed$.subscribe((id) => closed.push(id));

    const first = service.open();
    const second = service.open();

    service.closeAll();

    expect(service.modal()).toBeNull();
    expect(closed).toEqual([second, first]);
  });
});
