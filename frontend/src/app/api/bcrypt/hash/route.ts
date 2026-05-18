import { NextRequest, NextResponse } from "next/server";
import { internalFetch } from "@/lib/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.password || typeof body.password !== "string") {
      return NextResponse.json({ error: "Password is required" }, { status: 400 });
    }

    if (body.password.length > 72) {
      return NextResponse.json({ error: "Password too long (max 72 chars)" }, { status: 400 });
    }

    const rounds = Math.min(Math.max(body.rounds || 12, 4), 16);

    const result = await internalFetch("/api/internal/bcrypt/hash", {
      password: body.password,
      rounds,
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to hash password" },
      { status: 500 }
    );
  }
}
