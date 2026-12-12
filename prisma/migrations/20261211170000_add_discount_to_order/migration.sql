-- Store the applied discount as an order snapshot.
-- Historical orders remain correct even if a discount code is edited or deleted.
ALTER TABLE "Order"
ADD COLUMN "discountCode" TEXT,
ADD COLUMN "discountAmount" INTEGER NOT NULL DEFAULT 0;
