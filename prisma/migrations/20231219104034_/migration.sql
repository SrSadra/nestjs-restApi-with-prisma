/*
  Warnings:

  - You are about to drop the column `wordId` on the `RequestWord` table. All the data in the column will be lost.
  - Added the required column `creatorId` to the `Word` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "RequestWord" DROP CONSTRAINT "RequestWord_wordId_fkey";

-- DropIndex
DROP INDEX "RequestWord_wordId_key";

-- AlterTable
ALTER TABLE "RequestWord" DROP COLUMN "wordId";

-- AlterTable
ALTER TABLE "Word" ADD COLUMN     "creatorId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "Word" ADD CONSTRAINT "Word_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
