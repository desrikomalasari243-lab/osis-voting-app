"use client";

import { useState } from "react";
import { User } from "lucide-react";

interface Paslon {
  id: number;
  ketua: string;
  wakil: string;
}

export default function VotePage() {
  const [selectedPaslon, setSelectedPaslon] = useState<number | null>(null);

  const daftarPaslon: Paslon[] = [
    { id: 1, ketua: "Andi Saputra", wakil: "Siti Aminah" },
    { id: 2, ketua: "Budi Pratama", wakil: "Rini Lestari" }
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Bilik Suara Digital</h1>
            <p className="text-slate-500 mt-1">Gunakan hak pilihmu dengan bijak, jujur, dan adil</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg bg-white text-sm hover:bg-slate-100 transition">
            Keluar
          </button>
        </div>

        {/* Kartu Paslon */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {daftarPaslon.map((paslon) => (
            <div key={paslon.id} className="bg-white border rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between min-h-[400px]">
              <div className="p-6">
                {/* Nomor Paslon */}
                <span className="inline-block bg-blue-600 text-white font-bold px-4 py-2 rounded-xl text-lg mb-6">
                  {paslon.id}
                </span>
                
                {/* Placeholder Foto */}
                <div className="w-full h-48 bg-slate-100 rounded-xl flex items-center justify-center mb-6 text-slate-400">
                  <User size={64} strokeWidth={1} />
                </div>

                {/* Nama Paslon */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">{paslon.ketua}</h3>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Calon Ketua</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">{paslon.wakil}</h3>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Calon Wakil Ketua</p>
                  </div>
                </div>
              </div>

              {/* Tombol Aksi */}
              <div className="p-6 border-t bg-slate-50/50 flex gap-4 items-center justify-between">
                <button className="text-sm font-medium text-slate-600 hover:underline flex items-center gap-2">
                  👁️ Visi & Misi
                </button>
                <button 
                  onClick={() => setSelectedPaslon(paslon.id)}
                  className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition w-1/2 ${
                    selectedPaslon === paslon.id 
                      ? "bg-green-600 text-white" 
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {selectedPaslon === paslon.id ? "Terpilih ✓" : "Pilih Paslon"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}