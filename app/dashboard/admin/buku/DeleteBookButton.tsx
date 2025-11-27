"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function DeleteBookButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  const deleteBook = async () => {
    setLoading(true);

    const res = await fetch(`/api/buku/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      toast.error("Gagal menghapus buku");
      setLoading(false);
      return;
    }

    toast.success("Buku berhasil dihapus");
    window.location.reload();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive" size="sm">
          Hapus
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Hapus Buku?</DialogTitle>
        </DialogHeader>

        <p>Data buku akan dihapus secara permanen.</p>

        <DialogFooter>
          <Button variant="secondary">Batal</Button>

          <Button variant="destructive" disabled={loading} onClick={deleteBook}>
            {loading ? "Menghapus..." : "Hapus"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
