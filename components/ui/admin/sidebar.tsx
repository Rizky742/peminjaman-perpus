"use client";

import Link from "next/link";
import {
  Home,
  Book,
  Users,
  Repeat,
  Undo2,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";
import { Icon } from "next/dist/lib/metadata/types/metadata-types";
import { ReactNode } from "react";

export function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-md h-full p-5 space-y-6">
      <div className="text-center">
        <div className="w-20 h-20 rounded-full bg-gray-200 mx-auto"></div>
        <h2 className="text-lg font-semibold mt-3">Admin</h2>
      </div>

      <nav className="space-y-3">
        <SidebarItem
          href="/dashboard/admin"
          label="Dashboard"
          icon={<Home size={18} />}
        />
        <SidebarItem
          href="/dashboard/admin/buku"
          label="Manajemen Buku"
          icon={<Book size={18} />}
        />
        <SidebarItem
          href="/dashboard/admin/anggota"
          label="Manajemen Anggota"
          icon={<Users size={18} />}
        />
        <SidebarItem
          href="/dashboard/admin/peminjaman"
          label="Peminjaman"
          icon={<Repeat size={18} />}
        />
        <SidebarItem
          href="/dashboard/admin/pengembalian"
          label="Pengembalian"
          icon={<Undo2 size={18} />}
        />
        <SidebarItem
          href="/dashboard/admin/laporan"
          label="Laporan"
          icon={<FileText size={18} />}
        />
        <SidebarItem
          href="/dashboard/admin/pengaturan"
          label="Pengaturan Admin"
          icon={<Settings size={18} />}
        />
      </nav>

      <div className="pt-5 border-t">
        <SidebarItem
          href="/logout"
          label="Logout"
          icon={<LogOut size={18} />}
        />
      </div>
    </div>
  );
}

function SidebarItem({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-100 hover:text-blue-600"
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
