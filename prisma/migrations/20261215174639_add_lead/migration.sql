-- CreateEnum
CREATE TYPE "LeadInterest" AS ENUM ('apartment', 'parking');

-- CreateEnum
CREATE TYPE "LeadEntry" AS ENUM ('callback', 'consultation', 'offer', 'parking');

-- CreateEnum
CREATE TYPE "LeadPurpose" AS ENUM ('living', 'investment');

-- CreateEnum
CREATE TYPE "LeadCallTime" AS ENUM ('any', '09-12', '12-15', '15-19');

-- CreateEnum
CREATE TYPE "DeliveryStatus" AS ENUM ('pending', 'sending', 'sent', 'failed');

-- CreateTable
CREATE TABLE "Lead" (
    "id" UUID NOT NULL DEFAULT uuidv7(),
    "firstName" TEXT NOT NULL,
    "lastName" TEXT,
    "phone" TEXT NOT NULL,
    "callTime" "LeadCallTime" NOT NULL,
    "purpose" "LeadPurpose" NOT NULL,
    "interest" "LeadInterest" NOT NULL,
    "entry" "LeadEntry" NOT NULL,
    "locale" VARCHAR(8) NOT NULL,
    "pageUrl" TEXT,
    "utmSource" TEXT,
    "utmMedium" TEXT,
    "utmCampaign" TEXT,
    "utmContent" TEXT,
    "utmTerm" TEXT,
    "crmStatus" "DeliveryStatus" NOT NULL DEFAULT 'pending',
    "crmAttempts" INTEGER NOT NULL DEFAULT 0,
    "crmAttemptedAt" TIMESTAMPTZ(3),
    "crmLastError" TEXT,
    "mailStatus" "DeliveryStatus" NOT NULL DEFAULT 'pending',
    "mailAttempts" INTEGER NOT NULL DEFAULT 0,
    "mailAttemptedAt" TIMESTAMPTZ(3),
    "mailLastError" TEXT,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Lead_crmStatus_idx" ON "Lead"("crmStatus");

-- CreateIndex
CREATE INDEX "Lead_mailStatus_idx" ON "Lead"("mailStatus");
