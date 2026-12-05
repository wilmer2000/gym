# gym

Hybrid application (web/PWA) built with **Angular 21** (standalone components,
signals-based architecture). UI text is in Spanish.

## Stack

- **Angular 21**: standalone components, `OnPush`, inline
  `template:`/`styles:` (larger markup uses a sibling `.html` with
  `templateUrl`), `app.config.ts` (no `.module` files).
- **Tailwind v4** via `@tailwindcss/postcss`: utility classes without the
  `u-` prefix (`w-56`, `py-8`, `bg-gray-950`); theme tokens live in
  `src/styles.css`.
- **SQLite** (`sql.js`), executed in the browser and persisted as a binary
  in IndexedDB (`sqlite_store`). The wasm is copied to `db/` at build time
  (`angular.json` asset and `npm run build-sql`).
- Additional dependencies: `@bryllim/workout-guide` (exercise catalog and
  assets), `@angular/cdk` (drag & drop), `@angular/service-worker`,
  `@ng-icons/core` + `@ng-icons/huge-icons` (icon set, registered via
  `provideIcons`), `chart.js` (via `core/components/chart`), `rxjs`,
  `sql.js` and `puppeteer` (screenshots).

## Features

The app currently has six features in `src/app/features/`: **dashboard**,
**exercises**, **onboarding**, **plans**, **profile** and **training** (each
with its own `<name>.route.ts`). The menu is extensible and its items live in
`core/constants/menu.constant.ts`.

Routes: `/` shows the landing (an installed PWA is sent straight to `/app`),
`/onboarding` collects the initial profile, and `/app` runs behind
`onboardingGuard` inside the base layout; `/app` redirects to the dashboard.

## Structure

```
src/app/
├── app.component.ts      # Router outlet
├── app.config.ts         # App configuration and initialization
├── app.routes.ts         # Landing, onboarding and /app shell
├── core/
│   ├── components/       # chart, container, landing, layout (base, menu),
│   │                     # page-base, pwa-update
│   ├── constants/        # menu.constant.ts
│   ├── guards/           # installed.guard.ts
│   ├── modules/          # config, database, filters, form, icons, modal, table
│   ├── services/         # install, layout, storage
│   └── utils/            # date.util.ts
├── features/             # dashboard, exercises, onboarding, plans, profile, training
│   └── <name>/           # components/ + <name>.route.ts; plus constants/,
│                         # guards/, interfaces/, pipes/, repositories/,
│                         # schema.ts, services/, utils/ as needed
└── shared/
    └── components/       # aurora-background, badge, disc, drag-list,
                          # pill-tabs, section, week
```

## Data model

- **`SqlDatabase`** (`core/modules/database/services/sql-database.ts`) keeps
  one SQLite `Database` per connection in memory, persisted as a binary in
  IndexedDB (`sqlite_store`) under its `dbKey`; the wasm module is loaded
  once and shared.
- **`MainSqlService`** is the only connection: `gym_main`, whose schema is
  `MAIN_SCHEMA` (`features/plans/schema.ts`) + `PROFILE_SCHEMA`
  (`features/profile/schema.ts`) + `TRAINING_SCHEMA`
  (`features/training/schema.ts`), seeded with `PROFILE_SEED`.
- The exercise catalog is not stored in SQLite: it comes from
  `@bryllim/workout-guide` and `ExercisesService` normalizes it to Spanish
  names. The legacy `gym_exercises` database is deleted on startup by
  `intiDatabase` (sic).
- Migrations are declared next to the schema (e.g.
  `PLAN_EXERCISES_SETS_MIGRATION`) and applied in `MainSqlService.migrate`.
- Repositories extend `RepositoryBase<T>` (in
  `core/modules/database/repository/`) and declare only: table, default
  order, id column and row conversions (`toRow()`/`fromRow()`); SQL
  generation, bulk save and persistence live in the base.
- `app.config.ts` initializes the database at startup with `intiDatabase`
  (sic).
- `ConfigService` is the documented exception: it calls `MainSqlService`
  directly for usage and backup/restore of the binary.

```mermaid
erDiagram
    plans ||--o{ plan_exercises : "contiene"
    plans ||--o{ plan_weekdays : "programa"
    profile ||--o{ measurements : "registra"
    training_sessions ||--o{ training_exercises : "incluye"
    training_exercises ||--o{ training_sets : "desglosa"
    plans ||..o{ training_sessions : "plan_id (sin FK)"

    plans {
        INTEGER id PK
        TEXT name
        TEXT description
        INTEGER active
        INTEGER created_at
        INTEGER updated_at
    }

    plan_exercises {
        INTEGER id PK
        INTEGER plan_id FK
        TEXT exercise_id "slug de la librería"
        INTEGER reps
        INTEGER sets
        INTEGER sort_order
    }

    plan_weekdays {
        INTEGER id PK
        INTEGER plan_id FK
        INTEGER day_of_week
    }

    profile {
        INTEGER id PK "fila única"
        TEXT name
        TEXT surname
        TEXT birth_date
        TEXT sex
        REAL height
        TEXT goal
        TEXT experience_level
        INTEGER training_days_per_week
        REAL target_weight
        INTEGER target_calories
        INTEGER target_protein
    }

    measurements {
        INTEGER id PK
        INTEGER profile_id FK
        TEXT date
        REAL weight
        REAL body_fat
        TEXT notes
    }

    training_sessions {
        INTEGER id PK
        INTEGER plan_id "plan_id al iniciar, sin FK"
        TEXT plan_name
        INTEGER started_at
        INTEGER finished_at
        REAL body_weight
        TEXT notes
    }

    training_exercises {
        INTEGER id PK
        INTEGER session_id FK
        TEXT exercise_id "slug de la librería"
        INTEGER reps
        INTEGER sets
        INTEGER sort_order
        REAL weight
        INTEGER started_at
        INTEGER completed_at
    }

    training_sets {
        INTEGER id PK
        INTEGER training_exercise_id FK
        INTEGER set_index
        REAL weight
        INTEGER completed_at
    }
```

`exercise_id` references the `@bryllim/workout-guide` catalog, not another
SQLite table.

## Requirements

- Use the **core** components and modules (see `src/app/core/`) instead of
  creating or installing equivalents.
- Features follow the structure of `src/app/features/`: one folder per
  feature with its `*.route.ts` and the folders it needs (components,
  services, repositories, schema, pipes, guards, utils).
- Use the **core modules** (`config`, `database`, `filters`, `form`, `icons`,
  `modal`, `table`) with their conventions.
- Forms use the wrappers of `core/modules/form/`; tables use
  `Table`/`TablePager` (or `RecordsTable`/`Pager`) from `core/modules/table/`
  with `Filter[]` from `core/modules/filters/`.
- Add tables in the feature's `schema.ts`, include it in
  `MainSqlService.schema`, and add migrations in `MainSqlService.migrate`.
- Reusable presentational components go in `src/app/shared/components/`
  (e.g. `app-badge` for icon + label chips:
  `<app-badge [icon]="…" [label]="…" [color]="…" />`, color defaults to
  `bg-gray-600/30`).
- Feature pipes live in `features/<name>/pipes/` (standalone, one file per
  concern; e.g. `exercise.pipe.ts` exports `exerciseType`,
  `exerciseTypeIcon`, `exerciseEquipment` and `exerciseEquipmentIcon`).

## Development

- `npm install` to install dependencies.
- `npm start` (or `ng serve`) runs the dev server (default
  `http://localhost:4200`).
- `npm run build-sql` copies `sql-wasm.wasm` from `node_modules/sql.js/dist/`
  to `db/`; it is not required for the dev server, which serves the wasm via
  the `angular.json` asset.
- `npm test` runs Vitest (`@angular/build:unit-test`); `pretest` runs
  `build-sql`. Specs are co-located as `*.spec.ts`, and database tests import
  `fake-indexeddb/auto`.

## Build

- Production builds (`npm run build`) register an Angular service worker
  (`ngsw-config.json`); `PwaUpdate` (`core/components/pwa-update/`) asks the
  user to reload when a new version is ready.
- Output goes to `dist/gym/browser`; `wrangler.jsonc` is configured to deploy
  that folder as a single-page application.
