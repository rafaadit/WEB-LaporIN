import Link from 'next/link';
import HeroChatbotCard from '@/components/HeroChatbotCard';
import {
  Camera, Bell, Shield, ArrowRight, CheckCircle,
  MessageSquare, Zap, Eye, Users,
} from 'lucide-react';

const features = [
  {
    title: 'Lapor Cepat',
    desc: 'Foto kerusakan, isi lokasi, dan kirim laporan dalam hitungan menit dari ponselmu.',
    icon: Camera,
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    title: 'Pantau Status',
    desc: 'Ikuti perkembangan laporanmu secara real-time — dari diajukan hingga selesai diperbaiki.',
    icon: Eye,
    gradient: 'from-indigo-500 to-indigo-600',
  },
  {
    title: 'Notifikasi Langsung',
    desc: 'Dapatkan pemberitahuan instan saat laporanmu ditinjau, disetujui, atau sudah ditangani.',
    icon: Bell,
    gradient: 'from-violet-500 to-violet-600',
  },
];

const steps = [
  { num: '01', title: 'Foto & Jelaskan', desc: 'Ambil foto kerusakan fasilitas umum dan tulis deskripsi singkat.' },
  { num: '02', title: 'Kirim Laporan', desc: 'Sistem AI membantu mengkategorikan laporanmu secara otomatis.' },
  { num: '03', title: 'Ditinjau Admin', desc: 'Tim pemerintah daerah meninjau dan menindaklanjuti laporanmu.' },
  { num: '04', title: 'Selesai Diperbaiki', desc: 'Pantau status hingga fasilitas kembali berfungsi normal.' },
];

const stats = [
  { value: '24/7', label: 'Laporan kapan saja' },
  { value: 'AI', label: 'Kategorisasi otomatis' },
  { value: '100%', label: 'Transparan & terbuka' },
];

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-lavender/60 to-white pointer-events-none" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="absolute top-28 left-[15%] text-blue-300/40 text-2xl font-light select-none">+</div>
        <div className="absolute top-48 right-[20%] text-blue-300/30 text-xl font-light select-none">+</div>
        <div className="absolute bottom-32 left-[25%] text-indigo-300/30 text-lg font-light select-none">+</div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 border border-gray-200 rounded-full px-4 py-1.5 text-sm text-gray-600 mb-8 shadow-sm">
            <Zap className="w-3.5 h-3.5 text-blue-500" />
            Platform Pengaduan Fasilitas Umum
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.1] max-w-4xl mx-auto">
            Suara warga,{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              kota lebih baik
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Laporkan kerusakan jalan, lampu, drainase, dan fasilitas umum lainnya.
            Bersama-sama kita bangun lingkungan yang lebih nyaman.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors shadow-lg shadow-gray-900/10">
              Daftar Gratis
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/login"
              className="inline-flex items-center gap-2 bg-white text-gray-700 border border-gray-200 px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">
              Masuk
            </Link>
          </div>

          {/* Chatbot Card */}
          <div className="mt-20">
            <HeroChatbotCard />
            <p className="text-sm text-gray-400 mt-5">
              Coba chat dengan AI — masuk dulu untuk mulai melaporkan
            </p>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-12 border-y border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl md:text-4xl font-bold text-gray-900">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="fitur" className="py-24 bg-lavender/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Semua yang kamu butuhkan
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Fitur lengkap untuk melaporkan, memantau, dan memastikan fasilitas umum segera diperbaiki.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 bg-gradient-to-br ${f.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="cara-kerja" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Cara kerjanya mudah
              </h2>
              <p className="text-gray-500 mb-10">
                Empat langkah sederhana dari laporan hingga perbaikan fasilitas umum.
              </p>

              <div className="space-y-6">
                {steps.map((s) => (
                  <div key={s.num} className="flex gap-5">
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {s.num}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{s.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-lavender/30 rounded-3xl p-10 border border-gray-100">
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Tidak perlu repot, cukup lapor dari rumah
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  Cukup foto, tulis lokasi, dan kirim. Tim admin akan meninjau dan menindaklanjuti
                  laporanmu dengan transparan penuh.
                </p>
                <ul className="space-y-3">
                  {['Upload foto bukti kerusakan', 'AI bantu kategorikan otomatis', 'Pantau status real-time'].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 bg-white rounded-2xl p-5 flex items-center gap-4">
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Komentar & diskusi</p>
                  <p className="text-xs text-gray-500">Berkomunikasi langsung dengan admin</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="tentang" className="py-24 bg-lavender/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-10 md:p-16 border border-gray-100 text-center">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-7 h-7 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Dari warga, untuk warga
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
              LaporIn hadir untuk menjembatani komunikasi antara masyarakat dan pemerintah daerah.
              Setiap laporan yang kamu kirim membantu memperbaiki infrastruktur di sekitarmu
              dan membuat kota lebih layak huni.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Siap melaporkan masalah di sekitarmu?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-10">
            Bergabung sekarang dan jadilah bagian dari perubahan positif di kotamu.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register"
              className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">
              Daftar Gratis
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/login"
              className="inline-flex items-center gap-2 text-gray-300 border border-white/20 px-8 py-3.5 rounded-full text-sm font-medium hover:bg-white/10 transition-colors">
              Sudah punya akun? Masuk
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
