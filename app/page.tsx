"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Clock, UserCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 bg-gradient-to-b from-blue-50 to-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-blue-700">
          Sistem Peminjaman Buku Perpustakaan
        </h1>

        <p className="text-gray-600 max-w-2xl text-lg mb-8">
          Pinjam buku dengan mudah, cepat, dan praktis. Kelola peminjaman Anda langsung melalui aplikasi.
        </p>

        <div className="flex gap-4">
          <a href="/register">
            <Button size="lg" className="px-8">
              Daftar Sekarang
            </Button>
          </a>

          <a href="/login/user">
            <Button size="lg" variant="outline" className="px-8">
              Login
            </Button>
          </a>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-16 bg-white px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          Fitur Unggulan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="shadow-sm">
            <CardHeader>
              <BookOpen className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle>Cari & Pinjam Buku</CardTitle>
            </CardHeader>
            <CardContent>
              Telusuri koleksi buku dan ajukan peminjaman secara online tanpa antre.
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <Clock className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle>Proses Cepat</CardTitle>
            </CardHeader>
            <CardContent>
              Peminjaman diproses cepat oleh admin perpustakaan, lebih efisien.
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <UserCheck className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle>Akun Pengguna</CardTitle>
            </CardHeader>
            <CardContent>
              Kelola buku yang sedang dipinjam, riwayat, dan status peminjaman Anda.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-center bg-blue-600 text-white px-6">
        <h2 className="text-3xl font-bold mb-4">Mulai Pinjam Buku Sekarang</h2>
        <p className="mb-6 text-lg">Buat akun dan nikmati kemudahan peminjaman online.</p>

        <a href="/register">
          <Button size="lg" className="bg-white text-blue-600 px-10">
            Daftar
          </Button>
        </a>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Sistem Peminjaman Buku. All rights reserved.
      </footer>
    </div>
  );
}
