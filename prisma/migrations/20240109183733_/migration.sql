/*
  Warnings:

  - You are about to drop the column `creatorId` on the `Word` table. All the data in the column will be lost.
  - You are about to drop the `RequestWord` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "RequestWord" DROP CONSTRAINT "RequestWord_creatorId_fkey";

-- DropForeignKey
ALTER TABLE "Word" DROP CONSTRAINT "Word_creatorId_fkey";

-- AlterTable
ALTER TABLE "Word" DROP COLUMN "creatorId";

-- DropTable
DROP TABLE "RequestWord";

-- CreateTable
CREATE TABLE "Words" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "creatorId" INTEGER NOT NULL,
    "wordId" INTEGER NOT NULL,
    "status" "Status" NOT NULL,
    "acceptedById" INTEGER,

    CONSTRAINT "Words_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Words_wordId_key" ON "Words"("wordId");

-- AddForeignKey
ALTER TABLE "Words" ADD CONSTRAINT "Words_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Words" ADD CONSTRAINT "Words_wordId_fkey" FOREIGN KEY ("wordId") REFERENCES "Word"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Words" ADD CONSTRAINT "Words_acceptedById_fkey" FOREIGN KEY ("acceptedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
