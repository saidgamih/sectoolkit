import { NextRequest, NextResponse } from "next/server";
import { internalFetch } from "@/lib/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.token || typeof body.token !== "string") {
      return NextResponse.json({ error: "Token is required" }, { status: 400 });
    }

    if (body.token.length > 10000) {
      return NextResponse.json({ error: "Token too long" }, { status: 400 });
    }

    const result = await internalFetch("/api/internal/jwt/decode", {
      token: body.token,
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to decode JWT" },
      { status: 500 }
    );
  }
}
