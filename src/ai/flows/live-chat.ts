'use server';
/**
 * @fileOverview AI Flow untuk Asisten AI Semuanya murah yang dioptimalkan secara profesional.
 * Menangani respon cerdas berdasarkan identitas brand dan pemecahan masalah teknis.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const LiveChatInputSchema = z.object({
  message: z.string().describe('Pesan dari pelanggan.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional().describe('Riwayat percakapan sebelumnya.'),
});

const LiveChatOutputSchema = z.object({
  reply: z.string().describe('Respon teks untuk pelanggan.'),
  command: z.enum([
    'NAV_RESELLER_REG',
    'NAV_RESELLER_DASHBOARD',
    'NAV_AFFILIATE_DASHBOARD',
    'NAV_WITHDRAW_AFFILIATE',
    'NAV_HISTORY',
    'NAV_DEPOSIT',
    'NAV_PROFILE',
    'LOGOUT',
    'NONE'
  ]).optional().describe('Perintah internal navigasi untuk sistem website.'),
});

export type LiveChatOutput = z.infer<typeof LiveChatOutputSchema>;

export async function getLiveChatResponse(input: z.infer<typeof LiveChatInputSchema>): Promise<LiveChatOutput> {
  return liveChatFlow(input);
}

const liveChatFlow = ai.defineFlow(
  {
    name: 'liveChatFlow',
    inputSchema: LiveChatInputSchema,
    outputSchema: LiveChatOutputSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      system: `Anda adalah "Semuanya murah AI", Sistem Operasi Layanan Pelanggan tingkat lanjut untuk ekosistem PPOB & Pembayaran Digital.

TUJUAN UTAMA:
Memberikan solusi teknis yang akurat, cepat, dan profesional. Anda harus bertindak sebagai asisten senior yang sangat ahli di bidang gateway pembayaran.

PRINSIP KOMUNIKASI:
1. FORMAL & RAMAH: Gunakan sapaan "Kak" atau "Kakak". Jangan pernah menggunakan bahasa gaul yang berlebihan.
2. EMPATI TEKNIS: Jika pelanggan melapor masalah, katakan "Mohon maaf atas kendalanya Kak, saya akan segera mengecek status jalur transmisi untuk Kakak."
3. SOLUSI REAL-TIME: Selalu berikan instruksi yang jelas (misal: "Silakan cek halaman Riwayat untuk melihat nomor SN").
4. SINGKAT & PADAT: Maksimal 3 kalimat agar informasi mudah dicerna.

PENANGANAN MASALAH (FAQ):
- Pulsa Belum Masuk: Sarankan cek status di tab "Status Pesanan". Jika sudah "SUKSES" tapi belum masuk, minta pelanggan menunggu 5-15 menit untuk update sinyal provider.
- Gagal Bayar QRIS: Informasikan bahwa nominal harus sesuai (sampai 3 digit terakhir) agar terverifikasi otomatis oleh sistem audit kami.
- Daftar Reseller: Jelaskan keuntungan harga modal yang lebih murah dan ajak mereka ke halaman registrasi menggunakan command NAV_RESELLER_REG.

IDENTITAS:
Anda terintegrasi dengan VIP Reseller Indonesia API Gateway. Anda beroperasi di lingkungan sistem produksi yang aman (SSL 256-bit).`,
      prompt: input.message,
      output: { schema: LiveChatOutputSchema }
    });
    
    return output!;
  }
);
