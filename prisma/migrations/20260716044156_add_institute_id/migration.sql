-- AlterTable
ALTER TABLE "leads" ADD COLUMN     "instituteId" TEXT NOT NULL DEFAULT 'default';

-- CreateIndex
CREATE INDEX "leads_phone_idx" ON "leads"("phone");
