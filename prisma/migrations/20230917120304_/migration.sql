/*
  Warnings:

  - Changed the type of `status` on the `RequestWord` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "Status" AS ENUM ('PENDING', 'ACEPTED', 'DENIED');

-- AlterTable
ALTER TABLE "RequestWord" DROP COLUMN "status",
ADD COLUMN     "status" "Status" NOT NULL;
