import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import DeleteBookButton from "./DeleteBookButton";
// import DeleteBookButton from "./DeleteBookButton";

export default async function BukuPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/buku`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return (
      <Card className="p-6">
        <CardTitle className="text-red-600">
          Gagal memuat data buku
        </CardTitle>
      </Card>
    );
  }

  const data = await res.json();
  const buku = data?.buku || [];
  console.log(buku)

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle>Manajemen Buku</CardTitle>

        <Link href="/dashboard/admin/buku/create">
          <Button>+ Tambah Buku</Button>
        </Link>
      </CardHeader>

      <CardContent>
        {buku.length === 0 ? (
          <div className="p-4 text-center text-muted-foreground">
            Belum ada data buku.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Judul</TableHead>
                <TableHead>Pengarang</TableHead>
                <TableHead>Penerbit</TableHead>
                <TableHead>Jumlah</TableHead>
                <TableHead className="text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {buku.map((b: any) => (
                <TableRow key={b.id_buku}>
                  <TableCell>{b.judul_buku}</TableCell>
                  <TableCell>{b.nama_pengarang}</TableCell>
                  <TableCell>{b.nama_penerbit}</TableCell>
                  <TableCell>{b.jumlah_buku}</TableCell>

                  <TableCell className="flex gap-2 justify-center">
                    {/* EDIT BUTTON */}
                    <Link href={`/dashboard/admin/buku/${b.id_buku}`}>
                      <Button variant="secondary" size="sm">
                        Edit
                      </Button>
                    </Link>

                    {/* DELETE BUTTON */}
                    <DeleteBookButton id={b.id_buku} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
