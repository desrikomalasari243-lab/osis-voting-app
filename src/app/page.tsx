"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { LogOut, Eye, CheckCircle2, User } from "lucide-react";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";

// DATA SIMULASI KANDIDAT (Mockup)
const MOCK_CANDIDATES = [
  {
    id: "1",
    candidate_number: 1,
    chairman_name: "Andi Saputra",
    vice_chairman_name: "Siti Aminah",
    photo_url: "", // Kosongkan dulu untuk placeholder
    vision: "Mewujudkan OSIS yang aktif, inovatif, dan berintegrasi tinggi dalam mendukung kreativitas siswa.",
    mission: [
      "Mengoptimalkan peran ekstrakurikuler sebagai wadah minat dan bakat.",
      "Menyelenggarakan festival seni dan teknologi tahunan antarkelas.",
      "Membangun forum aspirasi digital yang transparan bagi seluruh siswa."
    ]
  },
  {
    id: "2",
    candidate_number: 2,
    chairman_name: "Budi Pratama",
    vice_chairman_name: "Rini Lestari",
    photo_url: "",
    vision: "Membentuk karakter siswa yang unggul secara akademis, peduli lingkungan, dan berwawasan global.",
    mission: [
      "Mengadakan program bimbingan belajar dan diskusi ilmiah rutin.",
      "Menggalakkan gerakan sekolah hijau bebas sampah plastik.",
      "Menjalin kerja sama dengan OSIS sekolah lain untuk studi banding."
    ]
  }
];

export default function VotePage() {
  const router = useRouter();
  const [selectedCandidate, setSelectedCandidate] = useState<typeof MOCK_CANDIDATES[0] | null>(null);
  const [isVoted, setIsVoted] = useState(false);

  const handleLogout = () => {
    router.push("/");
  };

  const handleVote = (candidate: typeof MOCK_CANDIDATES[0]) => {
    setSelectedCandidate(candidate);
    setIsVoted(true);
    // Nanti di sini kita hubungkan ke fungsi database Supabase
  };

  if (isVoted && selectedCandidate) {
    return (
      <main className="bg-slate-50 min-h-screen w-full flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-xl shadow-slate-100 flex flex-col items-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-100">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Suara Berhasil Dikirim!</h1>
          <p className="text-slate-500 mt-2 text-sm">
            Terima kasih telah berpartisipasi dalam E-Voting OSIS. Pilihanmu sangat berarti untuk masa depan sekolah.
          </p>
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 w-full my-6 text-left">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Pilihan Kamu:</p>
            <p className="font-semibold text-slate-800 text-base mt-1">
              Paslon No. {selectedCandidate.candidate_number}
            </p>
            <p className="text-sm text-slate-600">
              {selectedCandidate.chairman_name} & {selectedCandidate.vice_chairman_name}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium h-11 rounded-xl transition-all shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Keluar dari Sistem
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 min-h-screen w-full p-4 md:p-8">
      {/* Header Atas */}
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-6 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Bilik Suara Digital</h1>
          <p className="text-sm text-slate-500 mt-0.5">Gunakan hak pilihmu dengan bijak, jujur, dan adil</p>
        </div>
        <button
          onClick={handleLogout}
          className="self-start sm:self-center bg-white border border-slate-200 text-slate-600 font-medium px-4 h-10 rounded-xl transition-all hover:bg-slate-50 flex items-center gap-2 text-sm shadow-sm"
        >
          <LogOut className="w-4 h-4" />
          Keluar
        </button>
      </div>

      {/* Grid Kartu Kandidat */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_CANDIDATES.map((candidate) => (
          <div
            key={candidate.id}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col hover:shadow-md transition-all duration-200"
          >
            {/* Foto Placeholder */}
            <div className="h-56 bg-slate-100 flex items-center justify-center relative text-slate-400">
              <User className="w-16 h-16 stroke-[1.2]" />
              <div className="absolute top-4 left-4 bg-blue-600 text-white font-bold w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-md shadow-blue-600/20">
                {candidate.candidate_number}
              </div>
            </div>

            {/* Nama Paslon */}
            <div className="p-6 flex-1 flex flex-col">
              <div className="space-y-1 mb-4">
                <h2 className="text-lg font-bold text-slate-900">
                  {candidate.chairman_name}
                </h2>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Calon Ketua</p>
                <div className="border-t border-dashed border-slate-100 my-2 pt-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {candidate.vice_chairman_name}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Calon Wakil Ketua</p>
                </div>
              </div>

              {/* Tombol Aksi */}
              <div className="grid grid-cols-2 gap-3 mt-auto pt-4 border-t border-slate-50">
                {/* Drawer Shadcn untuk Visi Misi */}
                <Drawer>
                  <DrawerTrigger asChild>
                    <button className="bg-white border border-slate-200 text-slate-700 font-medium h-10 rounded-xl transition-all hover:bg-slate-50 flex items-center justify-center gap-2 text-sm shadow-sm">
                      <Eye className="w-4 h-4" />
                      Visi & Misi
                    </button>
                  </DrawerTrigger>
                  <DrawerContent>
                    <div className="mx-auto w-full max-w-lg p-6">
                      <DrawerHeader className="px-0">
                        <DrawerTitle className="text-xl font-bold text-slate-900">
                          Visi & Misi Paslon No. {candidate.candidate_number}
                        </DrawerTitle>
                      </DrawerHeader>
                      <ScrollArea className="h-[50vh] pr-4 mt-2">
                        <div className="space-y-6">
                          <div>
                            <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-2">Visi</h4>
                            <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 border border-slate-100 rounded-xl p-4">
                              "{candidate.vision}"
                            </p>
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-2">Misi</h4>
                            <ul className="space-y-3">
                              {candidate.mission.map((item, index) => (
                                <li key={index} className="flex gap-3 text-slate-600 text-sm leading-relaxed">
                                  <span className="flex items-center justify-center w-5 h-5 bg-blue-50 text-blue-600 text-xs font-bold rounded-md shrink-0 mt-0.5">
                                    {index + 1}
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </ScrollArea>
                    </div>
                  </DrawerContent>
                </Drawer>

                <button
                  onClick={() => handleVote(candidate)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium h-10 rounded-xl transition-all shadow-lg shadow-blue-600/10 flex items-center justify-center gap-2 text-sm"
                >
                  Pilih Paslon
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}