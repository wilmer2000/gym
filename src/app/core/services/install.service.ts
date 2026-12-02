import { Injectable, signal } from '@angular/core';

interface InstallPrompt extends Event {
  prompt(): Promise<void>;
}

/** Captura el prompt de instalación de la PWA, que el navegador emite una sola vez. */
@Injectable({ providedIn: 'root' })
export class InstallService {
  readonly canInstall = signal(false);
  private prompt?: InstallPrompt;

  constructor() {
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      this.prompt = event as InstallPrompt;
      this.canInstall.set(true);
    });

    window.addEventListener('appinstalled', () => {
      this.prompt = undefined;
      this.canInstall.set(false);
    });
  }

  async install(): Promise<void> {
    await this.prompt?.prompt();
    this.prompt = undefined;
    this.canInstall.set(false);
  }
}
