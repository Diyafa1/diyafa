-- Short stays: whole home (guests alone) or private room in a shared home
ALTER TABLE "Listing" ADD COLUMN "entirePlace" BOOLEAN NOT NULL DEFAULT true;
