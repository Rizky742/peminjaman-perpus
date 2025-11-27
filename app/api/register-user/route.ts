import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { name, email, password } = await req.json();

  const exist = await prisma.peminjam.findUnique({
    where: { email_peminjam: email },
  });

  if (exist)
    return NextResponse.json(
      { error: "Email sudah digunakan" },
      { status: 400 }
    );

    

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.peminjam.create({
    data: {
      nama_peminjam: name,
      email_peminjam: email,
      pass_peminjam: hashed,
      tgl_daftar: new Date(),
    },
  });

  return NextResponse.json({ success: true, user });
}
