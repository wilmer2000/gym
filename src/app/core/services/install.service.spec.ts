import { InstallService } from './install.service';

type PromptEvent = Event & { prompt: ReturnType<typeof vi.fn> };

function beforeInstallPrompt(): PromptEvent {
  const event = new Event('beforeinstallprompt', { cancelable: true }) as PromptEvent;
  event.prompt = vi.fn().mockResolvedValue(undefined);

  return event;
}

describe('InstallService', () => {
  it('enables install when the browser fires the prompt', () => {
    const service = new InstallService();
    const event = beforeInstallPrompt();

    window.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(service.canInstall()).toBe(true);
  });

  it('calls the browser prompt and clears the state', async () => {
    const service = new InstallService();
    const event = beforeInstallPrompt();
    window.dispatchEvent(event);

    await service.install();

    expect(event.prompt).toHaveBeenCalledTimes(1);
    expect(service.canInstall()).toBe(false);
  });

  it('does nothing when there is no pending prompt', async () => {
    const service = new InstallService();

    await expect(service.install()).resolves.toBeUndefined();
    expect(service.canInstall()).toBe(false);
  });

  it('clears the state when the app is installed', () => {
    const service = new InstallService();
    window.dispatchEvent(beforeInstallPrompt());

    window.dispatchEvent(new Event('appinstalled'));

    expect(service.canInstall()).toBe(false);
  });
});
