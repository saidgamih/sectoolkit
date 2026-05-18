import { NextRequest, NextResponse } from "next/server";
import { internalFetch } from "@/lib/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.password || typeof body.password !== "string") {
      return NextResponse.json({ error: "Password is required" }, { status: 400 });
    }

    if (!body.hash || typeof body.hash !== "string") {
      return NextResponse.json({ error: "Hash is required" }, { status: 400 });
    }

    const result = await internalFetch("/api/internal/bcrypt/verify", {
      password: body.password,
      hash: body.hash,
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to verify" },
      { status: 500 }
    );
  }
}
