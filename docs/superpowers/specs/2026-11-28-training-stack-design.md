# Pila vertical de entrenamiento — diseño

## Intención

La pantalla de entrenamiento hoy es una lista plana de ejercicios. Queremos que los
ejercicios de la sesión se vean como una pila de tarjetas vertical en abanico (cover-flow
vertical): el ejercicio activo delante y los pendientes asomando hacia arriba. Arrastrar
la tarjeta activa la completa y pasa al siguiente. El gesto llama al servicio; la pila no
sabe de persistencia.

## Objetivos

- Pila vertical en abanico con Angular CDK (`cdkDropList` + `cdkDrag`).
- El frente es el primer ejercicio pendiente; los completados se van al fondo de la pila
  (arriba) y siguen visibles.
- Arrastrar la tarjeta frontal emite **solo** el evento de drop; la página decide y llama
  a `TrainingService`.
- Reutilizar `app-training-item` tal cual (botones Empezar / Completar siguen).
- UI en español, componente standalone con `OnPush`, Tailwind sin prefijo `u-`.

## No objetivos

- No reordenar ejercicios a mano: el orden es el del plan.
- No tocar `schema.ts`, repositorios ni `TrainingService`.
- No añadir dependencias ni animaciones GSAP; solo transiciones CSS.

## Restricciones

- Capas (`AGENTS.md`): componente → servicio. La pila no importa repositorios ni SQL.
- `@angular/cdk` ya está instalado y en uso (`app-drag-list`).
- El repo **no tiene runner de tests** (sin karma/jest, `skipTests: true` en
  `angular.json`). Ver "Decisión pendiente".

## Enfoques considerados

1. **Reutilizar `app-drag-list`** — descartado: reordena el modelo con
   `moveItemInArray`, no hace abanico ni progresión, y su API (`items` como `model`)
   no encaja con filas derivadas del servicio.
2. **Posicionamiento absoluto con cálculo manual de alturas** — descartado: las tarjetas
   tienen altura variable (el input de peso) y habría que medir cada una.
3. **Elegido: grid apilado + variable CSS por índice.** Todas las tarjetas comparten la
   misma celda del grid; el índice alimenta `--i`, y el CSS aplica el desplazamiento y la
   escala del abanico. Alturas naturales, transición CSS gratis y muy poco código.

## Cómo funciona

Componente nuevo `features/training/components/training-stack/`:

```ts
readonly rows = input.required<TrainingExerciseRow[]>();
readonly dropped = output<CdkDragEnd<TrainingExerciseRow>>();
readonly begin = output<TrainingExerciseRow>();
readonly complete = output<{ row: TrainingExerciseRow; weight: number | null }>();
```

- **Orden de render**: pendientes en su orden, después completados. Índice 0 = frente.
- **Estructura por tarjeta** (el `cdkDrag` va dentro, para que CDK no pise con su
  `transform` inline el del abanico):

  ```html
  <div class="slot" [style.--i]="i" [style.z-index]="count - i">
    <div cdkDrag [cdkDragDisabled]="i > 0">
      <div cdkDragHandle class="handle"></div>
      <!-- solo i === 0 -->
      <app-training-item [row]="row" ... />
    </div>
  </div>
  ```

- **CSS**: `.slot { grid-area: 1 / 1; transform: translateY(calc(var(--i) * -2.5rem))
scale(calc(1 - var(--i) * 0.04)); transform-origin: bottom center;
transition: transform .25s; }`. El contenedor reserva arriba `(n - 1) * 2.5rem` para
  que el abanico no se salga.
- **Solo la tarjeta frontal es arrastrable** (`cdkDragDisabled` en el resto).
- **Asa de arrastre** en la frontal: sin ella, arrastrar dentro del input de peso
  rompería la selección de texto. Es una barra CSS, sin icono nuevo.
- **Al soltar**: la pila no reordena nada. Se escucha `cdkDragEnded` y se exige un
  arrastre vertical de al menos 120 px (`event.distance.y`): por debajo, la tarjeta
  vuelve sola y no pasa nada. Por encima, emite `dropped` con el `CdkDragEnd`. La
  página hace `complete(row, row.weight)` y `load()`. Al cambiar las filas, el índice
  de cada tarjeta cambia y la transición CSS anima el abanico: la completada pasa al
  fondo y la siguiente ocupa el frente.
- La tarjeta completada **permanece** visible en la pila, marcada por `app-training-item`.

## Página (`training.component`)

Se sustituye el `@for` de `app-section title="Ejercicios"` por:

```html
<app-training-stack
  [rows]="rows()"
  (begin)="begin($event)"
  (complete)="complete($event.row, $event.weight)"
  (dropped)="drop($event)"
/>
```

y se añade el handler:

```ts
protected drop(event: CdkDragEnd<TrainingExerciseRow>): void {
  const row = event.source.data as TrainingExerciseRow;

  this.complete(row, row.weight);
}
```

## Lo que queda al builder

- Valores exactos del abanico (offset, escala, opacidad) y del asa.
- Nombre del selector (`app-training-stack`) y si el asa lleva `aria-label`.
- El peso al arrastrar es el ya guardado en la fila (`null` si nunca se completó); el
  botón "Completar" sigue siendo la vía para registrar un peso nuevo. Si se quiere el
  peso tecleado también al arrastrar, se añade después un output de peso en
  `app-training-item`.

## Decisión pendiente: tests

No hay runner de tests en el repo. Opciones:

- (a) Añadir karma/jasmine: dependencias nuevas, contradice `AGENTS.md`.
- (b) Verificar con `ng build` y una captura Puppeteer de la pantalla (recomendada).
- (c) Test aislado sin framework (asserts sobre lógica pura): solo cubriría el orden de
  las filas, no el drag & drop.
