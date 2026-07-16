-- CreateEnum
CREATE TYPE "LeadStatus" AS ENUM ('NEW', 'CONTACTED', 'DEMO_BOOKED', 'FOLLOW_UP', 'ADMISSION_DONE', 'LOST');

-- CreateEnum
CREATE TYPE "Exam" AS ENUM ('SSC_CGL', 'SSC_CHSL', 'BANKING', 'RAILWAY', 'STATE_PSC');

-- CreateEnum
CREATE TYPE "PreferredBatch" AS ENUM ('MORNING', 'EVENING', 'WEEKEND');

-- CreateTable
CREATE TABLE "leads" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "exam" "Exam" NOT NULL,
    "preferredBatch" "PreferredBatch" NOT NULL,
    "city" TEXT,
    "message" TEXT,
    "source" TEXT,
    "assignedCounselor" TEXT,
    "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "leads_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "leads_status_idx" ON "leads"("status");

-- CreateIndex
CREATE INDEX "leads_exam_idx" ON "leads"("exam");

-- CreateIndex
CREATE INDEX "leads_createdAt_idx" ON "leads"("createdAt");
