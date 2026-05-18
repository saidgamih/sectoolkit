const INTERNAL_API_URL = process.env.INTERNAL_API_URL || "http://fastapi:8000";
const INTERNAL_API_KEY = process.env.INTERNAL_API_KEY || "internal-secret-key-change-in-production";

export async function internalFetch(path: string, body: unknown) {
  const res = await fetch(`${INTERNAL_API_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Internal-Key": INTERNAL_API_KEY,
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: "Internal error" }));
    throw new Error(error.detail || `API error: ${res.status}`);
  }

  return res.json();
}
