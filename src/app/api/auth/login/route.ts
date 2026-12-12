import { loginSchema } from "@/features/auth/login/types/schema";
import { authJson, isSameOrigin, readAuthBody } from "@/features/auth/utils/http";
import { verifyPassword } from "@/features/auth/utils/password";
import { allowAuthAttempt } from "@/features/auth/utils/rateLimit";
import { createSession } from "@/features/auth/utils/session";

import { prisma } from "@/lib/prisma";
import type { NextRequest } from "next/server";
const DUMMY_HASH =
  "$2b$12$nbeX2mAsLDk2u7KVvY6Qj.smoAGNlHT8ZPYL3Vae0XB/N7R3uxeVi";

export async function POST(req: NextRequest) {
  try {
    if (!isSameOrigin(req)) return authJson({ message: "Forbidden" }, 403);
    const parsed = loginSchema.safeParse(await readAuthBody(req));
    if (!parsed.success) return authJson({ message: "Invalid form data" }, 400);
    const { email, password } = parsed.data;
    if (!(await allowAuthAttempt("login", email, 10)))
      return authJson({ message: "Too many attempts. Try again later." }, 429);
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        userName: true,
        email: true,
        role: true,
        password: true,
        isBanned: true,
      },
    });
    const valid = await verifyPassword(password, user?.password ?? DUMMY_HASH);
    if (!user || !valid)
      return authJson({ message: "Invalid email or password" }, 401);
    if (user.isBanned)
      return authJson(
        { message: "Your account has been suspended. Please contact support." },
        403,
      );
    await createSession(user.id);
    return authJson({
      message: "Logged in successfully",
      user: {
        id: user.id,
        userName: user.userName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("LOGIN_ERROR", error);
    return authJson({ message: "Something went wrong" }, 500);
  }
}
