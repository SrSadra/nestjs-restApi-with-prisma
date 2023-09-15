-- AlterTable
ALTER TABLE "User" ADD COLUMN     "role" TEXT NOT NULL DEFAULT 'User';

-- CreateTable
CREATE TABLE "Word" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "word" TEXT NOT NULL,

    CONSTRAINT "Word_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Translate" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "translate" TEXT NOT NULL,
    "wordId" INTEGER NOT NULL,

    CONSTRAINT "Translate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Example" (
    "id" SERIAL NOT NULL,
    "sentence" TEXT NOT NULL,
    "translateSentence" TEXT NOT NULL,
    "translateId" INTEGER NOT NULL,

    CONSTRAINT "Example_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Translate_wordId_key" ON "Translate"("wordId");

-- CreateIndex
CREATE UNIQUE INDEX "Example_translateId_key" ON "Example"("translateId");

-- AddForeignKey
ALTER TABLE "Translate" ADD CONSTRAINT "Translate_wordId_fkey" FOREIGN KEY ("wordId") REFERENCES "Word"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Example" ADD CONSTRAINT "Example_translateId_fkey" FOREIGN KEY ("translateId") REFERENCES "Translate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
