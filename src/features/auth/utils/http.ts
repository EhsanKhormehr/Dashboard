import { NextRequest, NextResponse } from "next/server";
export function authJson(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}
export function isSameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  const expected = process.env.AUTH_ORIGIN || req.nextUrl.origin;
  return origin === expected;
}
export async function readAuthBody(req: NextRequest): Promise<unknown> {
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return null;
  try { return await req.json(); } catch { return null; }
}
