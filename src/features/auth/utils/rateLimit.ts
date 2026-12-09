import { prisma } from "@/lib/prisma";
import { createHash } from "node:crypto";

// Fixed-window counters shared by all application instances.
export async function allowAuthAttempt(scope: string, key: string, max: number) {
  const id = createHash("sha256").update(`${scope}:${key}`).digest("hex");
  const rows = await prisma.$queryRaw<{ count: number }[]>`
    INSERT INTO "AuthRateLimit" ("key", "count", "expiresAt")
    VALUES (${id}, 1, NOW() + INTERVAL '15 minutes')
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN "AuthRateLimit"."expiresAt" <= NOW() THEN 1
                     ELSE LEAST("AuthRateLimit"."count" + 1, ${max + 1}) END,
      "expiresAt" = CASE WHEN "AuthRateLimit"."expiresAt" <= NOW()
                          THEN NOW() + INTERVAL '15 minutes' ELSE "AuthRateLimit"."expiresAt" END
    RETURNING "count"`;
  return rows[0].count <= max;
}
