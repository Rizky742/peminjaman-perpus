"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/register-user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    if (!res.ok) {
      const err = await res.clone().json().catch(() => ({ message: "Terjadi kesalahan" }));

      toast.error("Gagal mendaftar", {
        description: err.message || "Terjadi kesalahan pada server",
      });

      return;
    }

    toast.success("Registrasi berhasil!", {
      description: "Akun Anda telah dibuat.",
    });

    setTimeout(() => {
      location.href = "/login/user";
    }, 1200);
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle>Register</CardTitle>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Input placeholder="Name" onChange={(e) => setName(e.target.value)} />
            <Input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
            <Input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

            <Button className="w-full" type="submit">
              Daftar
            </Button>

            <a href="/login/user" className="block text-sm text-center mt-2 text-blue-600 hover:underline">
              Sudah punya akun? Login
            </a>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
