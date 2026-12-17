/*
  Warnings:

  - You are about to drop the column `locale` on the `AuditLog` table. All the data in the column will be lost.
  - You are about to drop the column `excerpt` on the `NewsTranslation` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "AuditLog" DROP COLUMN "locale";

-- AlterTable
ALTER TABLE "NewsTranslation" DROP COLUMN "excerpt";
