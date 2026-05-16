/*
  Warnings:

  - Added the required column `total` to the `Record` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Record" ADD COLUMN     "total" INTEGER NOT NULL;
