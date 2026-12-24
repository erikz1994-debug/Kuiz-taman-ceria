import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { playButton } from '../utils/audio';

interface PrivacyPolicyViewProps {
  onBack: () => void;
}

export function PrivacyPolicyView({ onBack }: PrivacyPolicyViewProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#f4f9ef] text-[#2b3a22]">
      {/* Simple top bar */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#dce6d4] bg-[#fffdf5] px-4 py-3 sm:px-8 sm:py-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              playButton();
              onBack();
            }}
            className="toy-btn flex min-h-11 items-center gap-2 rounded-full bg-[#f1f6ee] px-4 py-2 text-sm font-bold text-[#2b3a22] cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
            <span>Kembali</span>
          </button>
          <span className="font-display text-lg font-bold text-[#2b3a22] whitespace-nowrap">
            Kebijakan Privasi
          </span>
        </div>

        <span className="hidden text-xs font-semibold text-[#5c6e4e] sm:inline">
          Diperbarui: 23 Desember 2026
        </span>
      </header>

      {/* Scrollable policy prose */}
      <main className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
        <article className="mx-auto max-w-2xl space-y-6 rounded-3xl bg-[#fffdf5] p-6 toy-shadow sm:p-10">
          <div className="flex items-start gap-3 border-b border-[#e6ede0] pb-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eaf6e7] text-[#4e9a45]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold leading-tight text-[#2b3a22]">
                Kebijakan Privasi Taman Ceria
              </h1>
              <p className="mt-1 text-sm font-semibold text-[#5c6e4e]">
                Komitmen perlindungan data dan keamanan anak · Terakhir diperbarui 23 Desember 2026
              </p>
            </div>
          </div>

          <p className="text-base leading-relaxed font-semibold text-[#3c4d32]">
            Taman Ceria adalah permainan pendidikan untuk anak-anak yang dirancang dengan mengutamakan keamanan, privasi, dan kenyamanan keluarga. Dokumen ini menjelaskan bagaimana aplikasi menangani informasi saat digunakan oleh anak maupun orang tua/wali.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#2b3a22]">
              1. Tidak Mengumpulkan Data Pribadi Anak
            </h2>
            <p className="text-sm leading-relaxed text-[#45563b] sm:text-base">
              Kami <strong>tidak mengumpulkan, menyimpan, menjual, atau mengirimkan</strong> informasi pribadi apa pun ke server eksternal. Anak tidak diminta membuat akun, memasukkan nama lengkap, alamat email, nomor telepon, lokasi GPS, foto, maupun rekaman suara.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#2b3a22]">
              2. Penyimpanan Lokal di Perangkat (Offline)
            </h2>
            <p className="text-sm leading-relaxed text-[#45563b] sm:text-base">
              Progres permainan—seperti jumlah bintang, ronde yang selesai, dan koleksi stiker—hanya disimpan secara lokal di perangkat pengguna menggunakan penyimpanan browser/aplikasi (<code>localStorage</code>). Aplikasi juga menyimpan aset gambar dan font dalam cache perangkat agar dapat dimainkan tanpa koneksi internet.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#2b3a22]">
              3. Bebas Iklan & Tanpa Pelacakan
            </h2>
            <p className="text-sm leading-relaxed text-[#45563b] sm:text-base">
              Taman Ceria tidak menampilkan iklan pihak ketiga, tidak memasang pelacak perilaku (*tracking cookies* atau SDK analitik iklan), serta tidak memiliki fitur obrolan, komentar, atau berbagi langsung ke media sosial.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#2b3a22]">
              4. Audio & Pembacaan Soal
            </h2>
            <p className="text-sm leading-relaxed text-[#45563b] sm:text-base">
              Efek suara dibuat langsung di dalam perangkat menggunakan Web Audio API. Fitur pembacaan soal berbahasa Indonesia memanfaatkan layanan suara bawaan sistem operasi perangkat pengguna (<code>speechSynthesis</code>) dan dapat dimatikan kapan saja melalui tombol Suara. Aplikasi tidak mengakses mikrofon perangkat.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#2b3a22]">
              5. Kunci Orang Tua (Parental Gate)
            </h2>
            <p className="text-sm leading-relaxed text-[#45563b] sm:text-base">
              Akses menuju Area Orang Tua, ringkasan progres, pengaturan reset data, dan halaman kebijakan privasi dilindungi oleh tantangan matematika dewasa (<em>Parental Gate</em>) guna mencegah anak mengakses pengaturan atau informasi di luar layar bermain.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#2b3a22]">
              6. Hak Orang Tua untuk Menghapus Data
            </h2>
            <p className="text-sm leading-relaxed text-[#45563b] sm:text-base">
              Orang tua atau wali dapat menghapus seluruh progres belajar kapan saja melalui menu <strong>Orang Tua → Hapus Semua Progres Belajar</strong>, atau dengan menghapus data aplikasi/situs di pengaturan perangkat.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#2b3a22]">
              7. Perubahan Kebijakan & Kontak
            </h2>
            <p className="text-sm leading-relaxed text-[#45563b] sm:text-base">
              Apabila di kemudian hari terdapat penambahan fitur (seperti pembelian dalam aplikasi resmi melalui Google Play Billing atau Apple App Store), kebijakan ini akan diperbarui sebelum fitur tersebut dirilis. Untuk pertanyaan seputar privasi, hubungi pengembang melalui email resmi dukungan yang tercantum pada halaman toko aplikasi.
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
