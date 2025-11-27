/*
  Warnings:

  - You are about to drop the `Detil_Peminjam` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "Detil_Peminjam";

-- CreateTable
CREATE TABLE "Detil_Peminjaman" (
    "id_detil_peminjam" VARCHAR(100) NOT NULL,
    "id_buku" VARCHAR(100) NOT NULL,

    CONSTRAINT "Detil_Peminjaman_pkey" PRIMARY KEY ("id_detil_peminjam","id_buku")
);

-- AddForeignKey
ALTER TABLE "Peminjaman" ADD CONSTRAINT "Peminjaman_id_peminjam_fkey" FOREIGN KEY ("id_peminjam") REFERENCES "Peminjam"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Peminjaman" ADD CONSTRAINT "Peminjaman_id_buku_fkey" FOREIGN KEY ("id_buku") REFERENCES "Buku"("id_buku") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Detil_Peminjaman" ADD CONSTRAINT "Detil_Peminjaman_id_detil_peminjam_fkey" FOREIGN KEY ("id_detil_peminjam") REFERENCES "Peminjam"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Detil_Peminjaman" ADD CONSTRAINT "Detil_Peminjaman_id_buku_fkey" FOREIGN KEY ("id_buku") REFERENCES "Buku"("id_buku") ON DELETE RESTRICT ON UPDATE CASCADE;
