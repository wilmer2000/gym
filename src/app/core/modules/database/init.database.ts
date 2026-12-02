import { inject } from '@angular/core';
import { MainSqlService } from './services/main-sql.service';

// The exercise catalog lives in @bryllim/workout-guide, so only the user DB is opened.
const LEGACY_EXERCISE_DB = 'gym_exercises';

export async function intiDatabase() {
  const main = inject(MainSqlService);

  await main.init();
  // Drops the binary of the exercises DB retired when the catalog moved to the library.
  await main.deleteStored(LEGACY_EXERCISE_DB);
}
