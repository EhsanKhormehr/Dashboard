CREATE TYPE "BannerType" AS ENUM ('HERO', 'PROMO');

CREATE TABLE "Banner" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "linkUrl" TEXT NOT NULL DEFAULT '/products',
    "type" "BannerType" NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Banner_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Banner_type_isActive_sortOrder_idx"
ON "Banner"("type", "isActive", "sortOrder");

INSERT INTO "Banner" ("id", "title", "imageUrl", "linkUrl", "type", "sortOrder", "isActive", "updatedAt")
VALUES
    ('seed_hero_banner_1', 'Main Banner 1', '/banner-1.png', '/products', 'HERO', 1, true, CURRENT_TIMESTAMP),
    ('seed_hero_banner_2', 'Main Banner 2', '/banner-2.png', '/products', 'HERO', 2, true, CURRENT_TIMESTAMP),
    ('seed_promo_banner_1', 'Promo Banner 1', '/promo-1.png', '/products', 'PROMO', 1, true, CURRENT_TIMESTAMP),
    ('seed_promo_banner_2', 'Promo Banner 2', '/promo-2.png', '/products', 'PROMO', 2, true, CURRENT_TIMESTAMP);
