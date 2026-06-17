"use server";

// Simulasi Server Action untuk pengujian UI (Mockup)
export async function verifyVoterPin(pin: string) {
  // Simulasi jeda jaringan selama 1.5 detik
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Simulasi logika database: Anggap "123456" adalah PIN yang benar
  if (pin === "123456") {
    return { success: true };
  }

  // Jika PIN selain 123456, kembalikan pesan error
  return {
    success: false,
    error: "PIN tidak terdaftar atau sudah digunakan. Silakan cek kembali.",
  };
}