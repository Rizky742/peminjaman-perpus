/*
  Warnings:

  - You are about to drop the column `user_admin` on the `Admin` table. All the data in the column will be lost.
  - You are about to drop the column `user_peminjam` on the `Peminjam` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[email_admin]` on the table `Admin` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[email_peminjam]` on the table `Peminjam` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `email_admin` to the `Admin` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email_peminjam` to the `Peminjam` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Admin_user_admin_key";

-- DropIndex
DROP INDEX "Peminjam_user_peminjam_key";

-- AlterTable
ALTER TABLE "Admin" DROP COLUMN "user_admin",
ADD COLUMN     "email_admin" VARCHAR(100) NOT NULL;

-- AlterTable
ALTER TABLE "Peminjam" DROP COLUMN "user_peminjam",
ADD COLUMN     "email_peminjam" VARCHAR(100) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Admin_email_admin_key" ON "Admin"("email_admin");

-- CreateIndex
CREATE UNIQUE INDEX "Peminjam_email_peminjam_key" ON "Peminjam"("email_peminjam");
