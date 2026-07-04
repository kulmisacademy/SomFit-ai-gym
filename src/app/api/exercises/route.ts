import { NextRequest, NextResponse } from "next/server";
import { fetchExercises } from "@/lib/exercisedb";

export const revalidate = 3600;

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  try {
    const data = await fetchExercises({
      bodyParts: searchParams.get("bodyParts") ?? undefined,
      name: searchParams.get("name") ?? undefined,
      limit: Math.min(Number(searchParams.get("limit") ?? 12), 25),
      after: searchParams.get("after") ?? undefined,
      difficulty: searchParams.get("difficulty") ?? undefined,
      equipments: searchParams.get("equipments") ?? undefined,
    });
    return NextResponse.json(data);
  } catch (error) {
    console.error("Exercises fetch failed:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch exercises" },
      { status: 502 }
    );
  }
}
