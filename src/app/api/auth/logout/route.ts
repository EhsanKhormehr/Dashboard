import { authJson, isSameOrigin } from "@/features/auth/utils/http";
import { destroySession } from "@/features/auth/utils/session";
import type { NextRequest } from "next/server";
export async function POST(req: NextRequest) {
  try {
    if (!isSameOrigin(req)) return authJson({ message: "Forbidden" }, 403);
    await destroySession();
    return authJson({ message: "Logged out successfully" });
  } catch (error) {
    console.error("LOGOUT_ERROR", error);
    return authJson({ message: "Something went wrong" }, 500);
  }
}
