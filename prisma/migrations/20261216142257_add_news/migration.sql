-- CreateEnum
CREATE TYPE "PublishStatus" AS ENUM ('draft', 'published');

-- CreateTable
CREATE TABLE "NewsType" (
    "id" UUID NOT NULL DEFAULT uuidv7(),
    "slug" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdById" UUID,
    "updatedById" UUID,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "NewsType_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NewsTypeTranslation" (
    "typeId" UUID NOT NULL,
    "locale" VARCHAR(8) NOT NULL,
    "name" CITEXT NOT NULL,

    CONSTRAINT "NewsTypeTranslation_pkey" PRIMARY KEY ("typeId","locale")
);

-- CreateTable
CREATE TABLE "News" (
    "id" UUID NOT NULL DEFAULT uuidv7(),
    "slug" TEXT,
    "status" "PublishStatus" NOT NULL DEFAULT 'draft',
    "typeId" UUID,
    "publishedOn" DATE,
    "draft" JSONB,
    "version" INTEGER NOT NULL DEFAULT 0,
    "firstPublishedAt" TIMESTAMPTZ(3),
    "publishedAt" TIMESTAMPTZ(3),
    "createdById" UUID,
    "updatedById" UUID,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "News_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NewsTranslation" (
    "newsId" UUID NOT NULL,
    "locale" VARCHAR(8) NOT NULL,
    "title" TEXT NOT NULL,
    "excerpt" TEXT,
    "body" JSONB,

    CONSTRAINT "NewsTranslation_pkey" PRIMARY KEY ("newsId","locale")
);

-- CreateTable
CREATE TABLE "NewsMedia" (
    "id" UUID NOT NULL DEFAULT uuidv7(),
    "newsId" UUID NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "publicId" TEXT NOT NULL,
    "width" INTEGER NOT NULL,
    "height" INTEGER NOT NULL,

    CONSTRAINT "NewsMedia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NewsMediaTranslation" (
    "mediaId" UUID NOT NULL,
    "locale" VARCHAR(8) NOT NULL,
    "accessibleText" TEXT NOT NULL,

    CONSTRAINT "NewsMediaTranslation_pkey" PRIMARY KEY ("mediaId","locale")
);

-- CreateIndex
CREATE UNIQUE INDEX "NewsType_slug_key" ON "NewsType"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "NewsTypeTranslation_locale_name_key" ON "NewsTypeTranslation"("locale", "name");

-- CreateIndex
CREATE UNIQUE INDEX "News_slug_key" ON "News"("slug");

-- AddForeignKey
ALTER TABLE "NewsType" ADD CONSTRAINT "NewsType_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "AdminUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NewsType" ADD CONSTRAINT "NewsType_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "AdminUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NewsTypeTranslation" ADD CONSTRAINT "NewsTypeTranslation_typeId_fkey" FOREIGN KEY ("typeId") REFERENCES "NewsType"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "News" ADD CONSTRAINT "News_typeId_fkey" FOREIGN KEY ("typeId") REFERENCES "NewsType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "News" ADD CONSTRAINT "News_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "AdminUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "News" ADD CONSTRAINT "News_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "AdminUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NewsTranslation" ADD CONSTRAINT "NewsTranslation_newsId_fkey" FOREIGN KEY ("newsId") REFERENCES "News"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NewsMedia" ADD CONSTRAINT "NewsMedia_newsId_fkey" FOREIGN KEY ("newsId") REFERENCES "News"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NewsMediaTranslation" ADD CONSTRAINT "NewsMediaTranslation_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "NewsMedia"("id") ON DELETE CASCADE ON UPDATE CASCADE;
