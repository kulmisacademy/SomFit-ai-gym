import type {
  BodypartListResponse,
  ExerciseDetailResponse,
  ExerciseListResponse,
} from "@/types/exercise";

const OSS_BASE = "https://oss.exercisedb.dev";
const RAPIDAPI_HOST =
  "edb-with-gifs-and-images-by-ascendapi.p.rapidapi.com";

function getPrimaryBaseUrl(): string {
  return process.env.EXERCISEDB_BASE_URL ?? OSS_BASE;
}

function getFallbackBaseUrl(): string {
  const primary = getPrimaryBaseUrl();
  return primary.includes("rapidapi.com") ? OSS_BASE : primary;
}

function getHeaders(baseUrl: string): HeadersInit {
  const key = process.env.RAPIDAPI_KEY;
  if (!key || !baseUrl.includes("rapidapi.com")) {
    return { Accept: "application/json" };
  }

  return {
    Accept: "application/json",
    "X-RapidAPI-Key": key,
    "X-RapidAPI-Host": process.env.RAPIDAPI_HOST ?? RAPIDAPI_HOST,
  };
}

async function exercisedbFetch<T>(
  path: string,
  baseUrl = getPrimaryBaseUrl()
): Promise<T> {
  const url = `${baseUrl}${path}`;
  const res = await fetch(url, {
    headers: getHeaders(baseUrl),
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    const fallback = getFallbackBaseUrl();
    if (baseUrl !== fallback) {
      console.warn(
        `ExerciseDB primary failed (${res.status}), falling back to OSS`
      );
      return exercisedbFetch<T>(path, fallback);
    }
    throw new Error(`ExerciseDB API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

export async function fetchBodyparts(): Promise<BodypartListResponse> {
  return exercisedbFetch<BodypartListResponse>("/api/v1/bodyparts");
}

export interface FetchExercisesParams {
  bodyParts?: string;
  name?: string;
  limit?: number;
  after?: string;
  difficulty?: string;
  equipments?: string;
}

export async function fetchExercises(
  params: FetchExercisesParams = {}
): Promise<ExerciseListResponse> {
  const search = new URLSearchParams();
  if (params.bodyParts) search.set("bodyParts", params.bodyParts);
  if (params.name) search.set("name", params.name);
  if (params.difficulty) search.set("difficulty", params.difficulty);
  if (params.equipments) search.set("equipments", params.equipments);
  search.set("limit", String(params.limit ?? 12));
  if (params.after) search.set("after", params.after);

  const qs = search.toString();
  return exercisedbFetch<ExerciseListResponse>(`/api/v1/exercises?${qs}`);
}

export async function fetchExerciseById(
  exerciseId: string
): Promise<ExerciseDetailResponse> {
  return exercisedbFetch<ExerciseDetailResponse>(
    `/api/v1/exercises/${encodeURIComponent(exerciseId)}`
  );
}
