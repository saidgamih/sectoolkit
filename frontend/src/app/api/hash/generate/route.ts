import { NextRequest, NextResponse } from "next/server";
import { internalFetch } from "@/lib/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.text || typeof body.text !== "string") {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    if (body.text.length > 10000) {
      return NextResponse.json({ error: "Text too long (max 10000 chars)" }, { status: 400 });
    }

    const algorithm = ["md5", "sha1", "sha256", "sha512"].includes(body.algorithm)
      ? body.algorithm
      : "sha256";

    const result = await internalFetch("/api/internal/hash/generate", {
      text: body.text,
      algorithm,
    });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate hash" },
      { status: 500 }
    );
  }
}
