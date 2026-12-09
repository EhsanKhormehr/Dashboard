import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { AUTH_COOKIE_NAME, hashSessionToken, isSessionToken } from "./session";

export const getCurrentUser = async () => {
  const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value;
  if (!isSessionToken(token)) return null;
  const session = await prisma.session.findUnique({
    where: { token: hashSessionToken(token), expiresAt: { gt: new Date() } },
    select: {
      user: { select: { id: true, email: true, userName: true, role: true } },
    },
  });
  return session?.user ?? null;
};
