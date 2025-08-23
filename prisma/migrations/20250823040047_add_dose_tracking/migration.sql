-- CreateEnum
CREATE TYPE "public"."DosePeriod" AS ENUM ('Morning', 'Afternoon', 'Evening', 'Night');

-- AlterTable
ALTER TABLE "public"."Medicine" ADD COLUMN     "dosePeriod" "public"."DosePeriod",
ADD COLUMN     "doseTime" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "public"."DoseTracker" (
    "id" SERIAL NOT NULL,
    "medicineId" INTEGER NOT NULL,
    "takenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "DoseTracker_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."DoseTracker" ADD CONSTRAINT "DoseTracker_medicineId_fkey" FOREIGN KEY ("medicineId") REFERENCES "public"."Medicine"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
