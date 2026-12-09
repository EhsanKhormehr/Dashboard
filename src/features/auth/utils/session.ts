import { prisma } from "@/lib/prisma";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME } from "./constants";
export { AUTH_COOKIE_NAME } from "./constants";

export const hashSessionToken = (token: string) =>
  createHash("sha256").update(token).digest("hex");
export const generateSessionToken = () => randomBytes(32).toString("hex");
export const getSessionExpiresAt = () => new Date(Date.now() + 7 * 86400_000);
export const isSessionToken = (token: string | undefined): token is string =>
  typeof token === "string" && /^[a-f0-9]{64}$/.test(token);

export async function createSession(userId: string) {
  const store = await cookies();
  const previous = store.get(AUTH_COOKIE_NAME)?.value;
  const token = generateSessionToken();
  const expiresAt = getSessionExpiresAt();
  await prisma.$transaction(async (tx) => {
    if (isSessionToken(previous)) {
      await tx.session.deleteMany({
        where: { token: hashSessionToken(previous) },
      });
    }
    await tx.session.create({
      data: { token: hashSessionToken(token), userId, expiresAt },
    });
  });
  store.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(AUTH_COOKIE_NAME)?.value;
  if (isSessionToken(token)) {
    await prisma.session.deleteMany({
      where: { token: hashSessionToken(token) },
    });
  }
  store.delete(AUTH_COOKIE_NAME);
}
