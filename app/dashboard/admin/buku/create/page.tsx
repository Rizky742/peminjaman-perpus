"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function CreateBook() {
  const [form, setForm] = useState({
    judul_buku: "",
    nama_pengarang: "",
    tgl_terbit: "",
    nama_penerbit: "",
    jumlah_buku: 0,
  });

  const submit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/buku", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    console.log(JSON.stringify(form));
    if (!res.ok) {
      toast.error("Gagal menambahkan buku");
      return;
    }
    console.log(res.json());

    toast.success("Buku berhasil ditambahkan");
    window.location.href = "/dashboard/admin/buku";
  };

  return (
    <div className="flex w-full ">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Tambah Buku</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            {/* Judul */}
            <div className="space-y-1">
              <Label>Judul Buku</Label>
              <Input
                required
                placeholder="Judul Buku"
                onChange={(e) =>
                  setForm({ ...form, judul_buku: e.target.value })
                }
              />
            </div>

            {/* Pengarang */}
            <div className="space-y-1">
              <Label>Nama Pengarang</Label>
              <Input
                required
                placeholder="Nama Pengarang"
                onChange={(e) =>
                  setForm({ ...form, nama_pengarang: e.target.value })
                }
              />
            </div>

            {/* Penerbit */}
            <div className="space-y-1">
              <Label>Nama Penerbit</Label>
              <Input
                required
                placeholder="Nama Penerbit"
                onChange={(e) =>
                  setForm({ ...form, nama_penerbit: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Tanggal Terbit</Label>
              <Input
                required
                type="date"
                onChange={(e) =>
                  setForm({ ...form, tgl_terbit: e.target.value })
                }
              />
            </div>
            {/* Jumlah */}
            <div className="space-y-1">
              <Label>Jumlah Buku</Label>
              <Input
                required
                type="number"
                placeholder="Jumlah Buku"
                onChange={(e) =>
                  setForm({ ...form, jumlah_buku: parseInt(e.target.value) })
                }
              />
            </div>

            <Button className="w-full" type="submit">
              Simpan Buku
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
