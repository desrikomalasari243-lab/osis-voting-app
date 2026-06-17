"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

interface ClassData {
  id: string;
  name: string;
  totalStudents: number;
  createdAt: string;
}

const mockClasses: ClassData[] = [
  { id: "uuid-1", name: "X PPLG 1", totalStudents: 36, createdAt: "2026-03-15" },
  { id: "uuid-2", name: "X PPLG 2", totalStudents: 35, createdAt: "2026-03-15" },
  { id: "uuid-3", name: "XI PPLG 1", totalStudents: 32, createdAt: "2026-03-15" },
];

export default function DataKelasPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filteredClasses = mockClasses.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="pt-20 md:pt-8 px-4 md:px-8 pb-24 md:pb-8 w-full grow">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Manajemen Kelas
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola master data kelas.
          </p>
        </div>
      </div>
    </main>
  );
}