"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function AdminDashboard() {
  const stats = [
    { title: "Total Buku", value: 1240 },
    { title: "Total Member", value: 320 },
    { title: "Sedang Dipinjam", value: 87 },
    { title: "Terlambat", value: 12 },
  ];

  const chartData = [
    { month: "Jan", total: 30 },
    { month: "Feb", total: 45 },
    { month: "Mar", total: 20 },
    { month: "Apr", total: 50 },
    { month: "Mei", total: 75 },
    { month: "Jun", total: 60 },
  ];

  const transactions = [
    { id: 1, name: "Rizky", book: "Algoritma Pemrograman", date: "2025-01-10" },
    { id: 2, name: "Nadia", book: "Machine Learning Dasar", date: "2025-01-12" },
    { id: 3, name: "Bima", book: "Basis Data Lanjut", date: "2025-01-13" },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard Admin</h1>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader>
              <CardTitle>{stat.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-bold">{stat.value}</CardContent>
          </Card>
        ))}
      </div>

      {/* CHART */}
      <Card>
        <CardHeader>
          <CardTitle>Statistik Peminjaman per Bulan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="total" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* TABLE */}
      <Card>
        <CardHeader>
          <CardTitle>Transaksi Terbaru</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nama</TableHead>
                <TableHead>Buku</TableHead>
                <TableHead>Tanggal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((trx) => (
                <TableRow key={trx.id}>
                  <TableCell>{trx.id}</TableCell>
                  <TableCell>{trx.name}</TableCell>
                  <TableCell>{trx.book}</TableCell>
                  <TableCell>{trx.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
