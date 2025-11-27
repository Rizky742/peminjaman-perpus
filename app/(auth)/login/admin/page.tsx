"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Login gagal", {
        description: "Email dan password wajib diisi.",
      });
      return;
    }

    const result = await signIn("admin", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      toast.error("Login gagal", {
        description: "Email atau password salah.",
      });
      return;
    }

    toast.success("Login berhasil!", {
      description: "Mengalihkan ke dashboard...",
    });

    setTimeout(() => {
      window.location.href = "/dashboard/admin";
    }, 800);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <Card className="w-[360px] shadow-lg">
        <CardHeader className="space-y-2 text-center">
          <Badge className="mx-auto w-fit ">Login Admin</Badge>
          <CardTitle className="text-xl font-bold">
            Aplikasi Perpustakaan
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Masuk sebagai pengguna perpustakaan untuk meminjam buku.
          </p>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={submit}>
            <Input
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button className="w-full" type="submit">
              Login
            </Button>

            <a
              href="/register"
              className="block text-sm text-center text-blue-600 hover:underline"
            >
              Belum punya akun?
            </a>

            <a
              href="/login/user"
              className="block text-xs text-center text-muted-foreground hover:underline mt-2"
            >
              Login sebagai User→
            </a>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
