/*
  Warnings:

  - Added the required column `nama_admin` to the `Admin` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Admin" ADD COLUMN     "nama_admin" VARCHAR(50) NOT NULL;
