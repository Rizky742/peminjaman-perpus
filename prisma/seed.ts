import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

async function main() {
  const admins = [
    {
      name: "Admin Satu",
      email: "admin1@gmail.com",
    },
    {
      name: "Admin Dua",
      email: "admin2@gmail.com",
    },
    {
      name: "Admin Tiga",
      email: "admin3@gmail.com",
    },
    {
      name: "Admin Empat",
      email: "admin4@gmail.com",
    },
    {
      name: "Admin Lima",
      email: "admin5@gmail.com",
    },
  ];

  const passwordHash = await bcrypt.hash("Admin123!", 10); // Password default sama

  for (const admin of admins) {
    await prisma.admin.upsert({
      where: { email_admin: admin.email },
      update: {},
      create: {
        nama_admin: admin.name,
        email_admin: admin.email,
        pass_admin: passwordHash,
      },
    });
  }

  console.log("5 admin berhasil dibuat!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
