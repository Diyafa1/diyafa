-- CreateTable
CREATE TABLE "DemoVisitor" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "company" TEXT,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastSeenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DemoVisitor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DemoEvent" (
    "id" TEXT NOT NULL,
    "visitorId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "path" TEXT,
    "detail" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DemoEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "DemoEvent_visitorId_createdAt_idx" ON "DemoEvent"("visitorId", "createdAt");

-- AddForeignKey
ALTER TABLE "DemoEvent" ADD CONSTRAINT "DemoEvent_visitorId_fkey" FOREIGN KEY ("visitorId") REFERENCES "DemoVisitor"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Same protection as the other tables (never readable with Supabase public keys)
ALTER TABLE "DemoVisitor" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "DemoEvent" ENABLE ROW LEVEL SECURITY;
