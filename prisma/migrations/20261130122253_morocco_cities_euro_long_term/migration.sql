-- Morocco: new cities
ALTER TYPE "City" ADD VALUE IF NOT EXISTS 'TANGIER';
ALTER TYPE "City" ADD VALUE IF NOT EXISTS 'AGADIR';
ALTER TYPE "City" ADD VALUE IF NOT EXISTS 'MARRAKECH';
ALTER TYPE "City" ADD VALUE IF NOT EXISTS 'TETOUAN';

-- Long-term rents move from Saudi riyals (halalas) to euros (cents).
-- Approximate rate 1 € ≈ 4.2 SAR, rounded to the nearest 10 € — the owner checks these listings afterwards.
UPDATE "Listing"
SET "pricePerYear" = ROUND("pricePerYear" / 4.2 / 1000.0) * 1000
WHERE "pricePerYear" IS NOT NULL;
