import { Injectable, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import {
  Exercise,
  ExerciseSearchFilters,
  exercises,
  getAssetUrl,
  getExercise,
  searchExercises,
} from '@bryllim/workout-guide';

// The catalog lives in the library; ids are normalized to its slugs so plans
// and training rows written before keep resolving (getExercise accepts both).
const CATALOG: Exercise[] = exercises.map((exercise) => ({ ...exercise, id: exercise.slug }));

const normalize = (exercise: Exercise): Exercise => ({ ...exercise, id: exercise.slug });

@Injectable({ providedIn: 'root' })
export class ExercisesService {
  private readonly document = inject(DOCUMENT);
  readonly list = CATALOG;

  find(id: string): Exercise | undefined {
    return getExercise(id) ?? undefined;
  }

  search(query = '', filters?: ExerciseSearchFilters): Exercise[] {
    return searchExercises(query, filters).map(normalize);
  }

  readonly imagesProgress = signal({ done: 0, total: 0 });

  // Warms the service worker cache with the frame the UI shows. Failures count
  // as done so the caller is never left waiting; the image loads when viewed.
  async prefetchImages(): Promise<void> {
    const urls = this.list
      .map((exercise) => getAssetUrl(exercise.id, 1, { baseUrl: this.document.baseURI }))
      .filter((url): url is string => !!url);

    this.imagesProgress.set({ done: 0, total: urls.length });

    for (let index = 0; index < urls.length; index += 8) {
      await Promise.allSettled(urls.slice(index, index + 8).map((url) => fetch(url)));

      this.imagesProgress.update(({ done, total }) => ({
        done: Math.min(done + 8, total),
        total,
      }));
    }
  }
}
