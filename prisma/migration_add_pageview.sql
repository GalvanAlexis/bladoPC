-- Referencia de migración histórica para PageView y endurecimiento RLS en public (Supabase)
-- La gestión del esquema principal se realiza con Prisma (`prisma/schema.prisma`).

ALTER TABLE "Visitor" ADD COLUMN IF NOT EXISTS "lastSeenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

CREATE TABLE IF NOT EXISTS "PageView" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "path" TEXT NOT NULL,
    "title" TEXT,
    "duration" INTEGER,
    "visitorId" TEXT NOT NULL,
    CONSTRAINT "PageView_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "PageView_visitorId_idx" ON "PageView"("visitorId");
CREATE INDEX IF NOT EXISTS "PageView_path_idx" ON "PageView"("path");
CREATE INDEX IF NOT EXISTS "PageView_createdAt_idx" ON "PageView"("createdAt");

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'PageView_visitorId_fkey'
    ) THEN
        ALTER TABLE "PageView"
            ADD CONSTRAINT "PageView_visitorId_fkey"
            FOREIGN KEY ("visitorId") REFERENCES "Visitor"("id")
            ON DELETE RESTRICT ON UPDATE CASCADE;
    END IF;
END $$;

-- RLS obligatorio en tablas del esquema expuesto `public` (sin políticas públicas: solo acceso servidor)
ALTER TABLE "Visitor" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PageView" ENABLE ROW LEVEL SECURITY;
