import { NextRequest, NextResponse } from "next/server";
import { internalFetch } from "@/lib/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const length = Math.min(Math.max(body.length || 16, 4), 128);

    const result = await internalFetch("/api/internal/password/generate", {
      length,
      uppercase: body.uppercase ?? true,
      lowercase: body.lowercase ?? true,
      numbers: body.numbers ?? true,
      symbols: body.symbols ?? true,
      passphrase: body.passphrase ?? false,
      word_count: Math.min(Math.max(body.word_count || 4, 3), 10),
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate password" },
      { status: 500 }
    );
  }
}
