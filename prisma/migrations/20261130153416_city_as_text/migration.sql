-- White label: cities come from each brand's configuration, so they are stored as plain text.
ALTER TABLE "Listing" ALTER COLUMN "city" TYPE TEXT USING "city"::text;
ALTER TABLE "SearchLog" ALTER COLUMN "city" TYPE TEXT USING "city"::text;
DROP TYPE "City";
