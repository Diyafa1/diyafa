-- Long-term rents in Makkah / Madinah go back to Saudi riyals (halalas), Morocco stays in euro cents.
-- Undo the previous euro conversion for Saudi listings (× 4.2), rounded to the nearest 100 SAR.
UPDATE "Listing"
SET "pricePerYear" = ROUND("pricePerYear" * 4.2 / 10000.0) * 10000
WHERE "pricePerYear" IS NOT NULL AND "city" IN ('MAKKAH', 'MADINAH');
