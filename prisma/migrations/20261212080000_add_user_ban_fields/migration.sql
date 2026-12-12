ALTER TABLE "User"
ADD COLUMN "isBanned" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "bannedAt" TIMESTAMP(3),
ADD COLUMN "banReason" TEXT;

CREATE INDEX "User_isBanned_idx" ON "User"("isBanned");
CREATE INDEX "User_role_idx" ON "User"("role");
