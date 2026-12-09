import { signUpSchema } from "@/features/auth/signup/types/schema";
import { hashPassword } from "@/features/auth/utils/password";
import { prisma } from "@/lib/prisma";
import { Prisma } from "../../../../../generated/prisma/client";
import type { NextRequest } from "next/server";
import { authJson, isSameOrigin, readAuthBody } from "@/features/auth/utils/http";
import { allowAuthAttempt } from "@/features/auth/utils/rateLimit";

export async function POST(req: NextRequest) {
  try {
    if (!isSameOrigin(req)) return authJson({ message: "Forbidden" }, 403);
    const parsed = signUpSchema.safeParse(await readAuthBody(req));
    if (!parsed.success) return authJson({ message: "Invalid form data" }, 400);
    const { email, userName, password } = parsed.data;
    if (!(await allowAuthAttempt("signup", email, 5)))
      return authJson({ message: "Too many attempts. Try again later." }, 429);
    const user = await prisma.user.create({
      data: {
        email,
        userName,
        password: await hashPassword(password),
        role: "USER",
      },
      select: { id: true, email: true, userName: true, role: true },
    });
    return authJson({ message: "Account created successfully", user }, 201);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return authJson({ message: "Email is already registered" }, 409);
    }
    console.error("SIGNUP_ERROR", error);
    return authJson({ message: "Something went wrong" }, 500);
  }
}
