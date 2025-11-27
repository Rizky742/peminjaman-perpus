/*
  Warnings:

  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "StatusPeminjam" AS ENUM ('aktif', 'tidak_aktif');

-- CreateEnum
CREATE TYPE "StatusPinjam" AS ENUM ('diproses', 'disetujui', 'ditolak', 'selesai');

-- DropTable
DROP TABLE "User";

-- CreateTable
CREATE TABLE "Peminjam" (
    "id" TEXT NOT NULL,
    "nama_peminjam" VARCHAR(150) NOT NULL,
    "tgl_daftar" TIMESTAMP(3) NOT NULL,
    "user_peminjam" VARCHAR(100) NOT NULL,
    "pass_peminjam" VARCHAR(100) NOT NULL,
    "foto_peminjam" VARCHAR(255),
    "status_peminjam" "StatusPeminjam" NOT NULL DEFAULT 'aktif',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Peminjam_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Admin" (
    "id" TEXT NOT NULL,
    "user_admin" VARCHAR(100) NOT NULL,
    "pass_admin" VARCHAR(100) NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Buku" (
    "id_buku" TEXT NOT NULL,
    "judul_buku" VARCHAR(200) NOT NULL,
    "nama_pengarang" VARCHAR(50) NOT NULL,
    "nama_penerbit" VARCHAR(50) NOT NULL,
    "tgl_terbit" DATE NOT NULL,
    "isbn" VARCHAR(50) NOT NULL,
    "jumlah_buku" INTEGER NOT NULL,

    CONSTRAINT "Buku_pkey" PRIMARY KEY ("id_buku")
);

-- CreateTable
CREATE TABLE "Peminjaman" (
    "id_peminjaman" TEXT NOT NULL,
    "id_peminjam" VARCHAR(100) NOT NULL,
    "id_buku" VARCHAR(100) NOT NULL,
    "tgl_pesan" DATE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tgl_ambil" DATE NOT NULL,
    "tgl_wajibkembali" DATE NOT NULL,
    "tgl_kembali" DATE NOT NULL,
    "status_pinjam" "StatusPinjam" NOT NULL DEFAULT 'diproses',

    CONSTRAINT "Peminjaman_pkey" PRIMARY KEY ("id_peminjaman")
);

-- CreateTable
CREATE TABLE "Detil_Peminjam" (
    "id_detil_peminjam" VARCHAR(100) NOT NULL,
    "id_buku" VARCHAR(100) NOT NULL,

    CONSTRAINT "Detil_Peminjam_pkey" PRIMARY KEY ("id_detil_peminjam","id_buku")
);

-- CreateIndex
CREATE UNIQUE INDEX "Peminjam_user_peminjam_key" ON "Peminjam"("user_peminjam");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_user_admin_key" ON "Admin"("user_admin");
