import { NextResponse } from "next/server";
import { fetchBodyparts } from "@/lib/exercisedb";

export const revalidate = 3600;

export async function GET() {
  try {
    const data = await fetchBodyparts();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Bodyparts fetch failed:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch bodyparts" },
      { status: 502 }
    );
  }
}
