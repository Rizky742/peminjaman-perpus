import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { judul_buku, tgl_terbit, nama_pengarang, nama_penerbit, jumlah_buku } =
    await req.json();

  //   const exist = await prisma.peminjam.findUnique({
  //     where: { email_peminjam: email },
  //   });

  //   if (exist)
  //     return NextResponse.json(
  //       { error: "Email sudah digunakan" },
  //       { status: 400 }
  //     );

  const date = new Date(tgl_terbit);
  if (isNaN(date.getTime())) {
    return new Response("Tanggal tidak valid", { status: 400 });
  }
  const buku = await prisma.buku.create({
    data: {
      judul_buku,
      tgl_terbit: date,
      nama_pengarang,
      nama_penerbit,
      jumlah_buku,
    },
  });

  console.log(buku);

  if (!buku) {
    return NextResponse.json(
      { error: "Gagal menambahkan buku" },
      { status: 400 }
    );
  }

  return NextResponse.json({ success: true, buku });
}

export async function GET(req: Request) {
  const buku = await prisma.buku.findMany();

  //   console.log(buku)
  if (!buku) {
    return NextResponse.json(
      { error: "Gagal mendapatkan data buku" },
      { status: 400 }
    );
  }

  return NextResponse.json({ success: true, buku });
}
