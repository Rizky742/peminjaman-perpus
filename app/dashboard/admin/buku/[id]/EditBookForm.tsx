"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function EditBookForm({ book }: any) {
  const [form, setForm] = useState({
    judul_buku: book.judul_buku || "",
    nama_pengarang: book.nama_pengarang || "",
    nama_penerbit: book.nama_penerbit || "",
    jumlah_buku: book.jumlah_buku || "",
    tgl_terbit: book.tgl_terbit
      ? new Date(book.tgl_terbit).toISOString().split("T")[0]
      : "",
  });

  const router = useRouter();

  const submit = async (e: any) => {
    e.preventDefault();

    const res = await fetch(`/api/buku/${book.id_buku}`, {
      method: "PUT",
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      toast.error("Gagal mengupdate buku");
      return;
    }

    toast.success("Buku berhasil diperbarui");
    router.push("/dashboard/admin/buku");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Buku</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={submit} className="space-y-4">

          <div>
            <Label>Judul Buku</Label>
            <Input
              defaultValue={form.judul_buku}
              onChange={(e) =>
                setForm({ ...form, judul_buku: e.target.value })
              }
            />
          </div>

          <div>
            <Label>Pengarang</Label>
            <Input
              defaultValue={form.nama_pengarang}
              onChange={(e) =>
                setForm({ ...form, nama_pengarang: e.target.value })
              }
            />
          </div>

          <div>
            <Label>Penerbit</Label>
            <Input
              defaultValue={form.nama_penerbit}
              onChange={(e) =>
                setForm({ ...form, nama_penerbit: e.target.value })
              }
            />
          </div>


          <div>
            <Label>Jumlah Buku</Label>
            <Input
              type="number"
              defaultValue={form.jumlah_buku}
              onChange={(e) =>
                setForm({ ...form, jumlah_buku: e.target.value })
              }
            />
          </div>

          <div>
            <Label>Tanggal Terbit</Label>
            <Input
              type="date"
              defaultValue={form.tgl_terbit}
              onChange={(e) =>
                setForm({ ...form, tgl_terbit: e.target.value })
              }
            />
          </div>

          <Button className="w-full">Simpan Perubahan</Button>
        </form>
      </CardContent>
    </Card>
  );
}
