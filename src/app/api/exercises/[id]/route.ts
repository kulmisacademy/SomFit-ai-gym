import { NextRequest, NextResponse } from "next/server";
import { fetchExerciseById } from "@/lib/exercisedb";

export const revalidate = 3600;

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const data = await fetchExerciseById(id);
    return NextResponse.json(data);
  } catch (error) {
    console.error("Exercise detail fetch failed:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch exercise" },
      { status: 502 }
    );
  }
}
