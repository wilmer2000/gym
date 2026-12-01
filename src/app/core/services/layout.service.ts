import { Injectable, signal } from '@angular/core';

// Shared layout state: a screen flags when the main menu must stay out of the way.
@Injectable({ providedIn: 'root' })
export class LayoutService {
  readonly menuHidden = signal(false);
}
