export interface MediaUrls {
  "360p"?: string;
  "480p"?: string;
  "720p"?: string;
  "1080p"?: string;
}

export interface Exercise {
  exerciseId: string;
  name: string;
  gifUrl?: string;
  gifUrls?: MediaUrls;
  imageUrl?: string;
  imageUrls?: MediaUrls;
  bodyParts: string[];
  equipments: string[];
  targetMuscles: string[];
  secondaryMuscles?: string[];
  exerciseTypes?: string[];
  difficulty?: string;
  instructions?: string[];
  overview?: string;
}

export interface Bodypart {
  name: string;
  imageUrl?: string;
}

export interface ExerciseListMeta {
  total: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  nextCursor?: string;
  previousCursor?: string;
}

export interface ExerciseListResponse {
  success: boolean;
  meta: ExerciseListMeta;
  data: Exercise[];
}

export interface BodypartListResponse {
  success: boolean;
  data: Bodypart[];
}

export interface ExerciseDetailResponse {
  success: boolean;
  data: Exercise;
}

export function getExerciseGifUrl(exercise: Exercise): string | undefined {
  if (exercise.gifUrl) return exercise.gifUrl;
  if (exercise.gifUrls) {
    return (
      exercise.gifUrls["480p"] ??
      exercise.gifUrls["360p"] ??
      exercise.gifUrls["720p"] ??
      Object.values(exercise.gifUrls).find(Boolean)
    );
  }
  if (exercise.imageUrl) return exercise.imageUrl;
  if (exercise.imageUrls) {
    return (
      exercise.imageUrls["480p"] ??
      exercise.imageUrls["360p"] ??
      Object.values(exercise.imageUrls).find(Boolean)
    );
  }
  return undefined;
}

export function formatBodypart(name: string): string {
  return name
    .toLowerCase()
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function formatExerciseName(name: string): string {
  return name
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
