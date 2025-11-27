import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const id = (await params).id;
  console.log(id)

  const buku = await prisma.buku.findUnique({
    where: { id_buku: id as string },
  });

  if (!buku) {
    return NextResponse.json(
      { error: "Gagal mengambil data buku" },
      { status: 400 }
    );
  }
  return NextResponse.json({ success: true, buku });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const id = (await params).id;
  const { judul_buku, tgl_terbit, nama_pengarang, nama_penerbit, jumlah_buku } =
    await request.json();
  const buku = await prisma.buku.update({
    where: { id_buku: id },
    data: {
      judul_buku,
      tgl_terbit: new Date(tgl_terbit),
      nama_pengarang,
      nama_penerbit,
      jumlah_buku,
    },
  });

  if (!buku) {
    return NextResponse.json(
      { error: "Gagal memperbarui data buku" },
      { status: 400 }
    );
  }

  return NextResponse.json({ success: true, buku });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const id = (await params).id;
  const buku = await prisma.buku.delete({
    where: { id_buku: id },
  });

  if (!buku) {
    return NextResponse.json(
      { error: "Gagal menghapus data buku" },
      { status: 400 }
    );
  }

  return NextResponse.json({ success: true, buku });
}
