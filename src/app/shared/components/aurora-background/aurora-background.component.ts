import {
  Component,
  ElementRef,
  afterNextRender,
  input,
  viewChild,
  DestroyRef,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';

@Component({
  selector: 'app-aurora-background',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #auroraCanvas class="w-full h-full block"></canvas>`,
  host: {
    class: 'absolute inset-0 pointer-events-none overflow-hidden block -z-10',
  },
})
export class AuroraBackgroundComponent {
  readonly auroraColor = input<string>('#D5FF60');
  readonly bgColor = input<string>('#18181B');

  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('auroraCanvas');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const canvas = this.canvasRef().nativeElement;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let animationFrameId: number;
      let width = 0;
      let height = 0;
      let time = 0;

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
      resize();

      const hexToRgba = (hex: string, alpha: number): string => {
        const clean = hex.replace('#', '');
        const r = parseInt(clean.substring(0, 2), 16) || 213;
        const g = parseInt(clean.substring(2, 4), 16) || 255;
        const b = parseInt(clean.substring(4, 6), 16) || 96;
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      };

      const render = () => {
        // Velocidad un poco más fluida
        time += 0.0055;

        const primary = this.auroraColor();
        const bg = this.bgColor();
        const baseRadius = Math.max(width, height);

        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);

        // 5 círculos difusos de distintos tamaños anclados y proyectándose desde top-right
        const orbs = [
          {
            // 1. Foco principal grande en la esquina
            x: width * 0.99 + Math.sin(time * 0.9) * (width * 0.015),
            y: height * 0.01 + Math.cos(time * 0.8) * (height * 0.015),
            r: baseRadius * 0.36,
            a0: 0.36,
            a1: 0.13,
          },
          {
            // 2. Núcleo pequeño e intenso bien pegado al borde superior derecho
            x: width * 0.94 + Math.cos(time * 1.3) * (width * 0.025),
            y: height * 0.04 + Math.sin(time * 1.2) * (height * 0.02),
            r: baseRadius * 0.15,
            a0: 0.32,
            a1: 0.09,
          },
          {
            // 3. Círculo mediano desplazándose hacia la izquierda
            x: width * 0.84 + Math.sin(time * 0.75) * (width * 0.045),
            y: height * 0.09 + Math.cos(time * 0.85) * (height * 0.03),
            r: baseRadius * 0.27,
            a0: 0.19,
            a1: 0.055,
          },
          {
            // 4. Satélite pequeño más ágil debajo del foco
            x: width * 0.91 + Math.cos(time * 1.15) * (width * 0.035),
            y: height * 0.18 + Math.sin(time * 1.05) * (height * 0.03),
            r: baseRadius * 0.13,
            a0: 0.2,
            a1: 0.04,
          },
          {
            // 5. Halo amplio y muy tenue que envuelve la proyección
            x: width * 0.75 + Math.sin(time * 0.6) * (width * 0.05),
            y: height * 0.17 + Math.cos(time * 0.65) * (height * 0.035),
            r: baseRadius * 0.32,
            a0: 0.09,
            a1: 0.02,
          },
        ];

        for (const orb of orbs) {
          const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
          grad.addColorStop(0, hexToRgba(primary, orb.a0));
          grad.addColorStop(0.45, hexToRgba(primary, orb.a1));
          grad.addColorStop(1, 'transparent');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Disipación suave para mantenerse contenido en la mitad superior
        const bottomFade = ctx.createLinearGradient(0, height * 0.22, 0, height * 0.62);
        bottomFade.addColorStop(0, 'transparent');
        bottomFade.addColorStop(1, bg);

        ctx.fillStyle = bottomFade;
        ctx.fillRect(0, height * 0.22, width, height * 0.45);

        animationFrameId = requestAnimationFrame(render);
      };

      render();

      this.destroyRef.onDestroy(() => {
        cancelAnimationFrame(animationFrameId);
        observer.disconnect();
      });
    });
  }
}
