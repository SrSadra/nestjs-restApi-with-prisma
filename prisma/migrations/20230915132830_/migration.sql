-- DropIndex
DROP INDEX "Example_translateId_key";

-- DropIndex
DROP INDEX "Translate_wordId_key";

-- CreateTable
CREATE TABLE "RequestWord" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "wordId" INTEGER NOT NULL,
    "creatorId" INTEGER NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "RequestWord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "RequestWord_wordId_key" ON "RequestWord"("wordId");

-- AddForeignKey
ALTER TABLE "RequestWord" ADD CONSTRAINT "RequestWord_wordId_fkey" FOREIGN KEY ("wordId") REFERENCES "Word"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RequestWord" ADD CONSTRAINT "RequestWord_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
