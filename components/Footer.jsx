import Link from 'next/link';
import { MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-xl flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg">LaporIn</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Platform pengaduan fasilitas umum yang menghubungkan warga dengan pemerintah daerah
              untuk perbaikan infrastruktur yang lebih cepat dan transparan.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Navigasi</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><a href="#fitur" className="hover:text-white transition-colors">Fitur</a></li>
              <li><a href="#cara-kerja" className="hover:text-white transition-colors">Cara Kerja</a></li>
              <li><Link href="/reports" className="hover:text-white transition-colors">Lihat Laporan</Link></li>
              <li><Link href="/reports/create" className="hover:text-white transition-colors">Buat Laporan</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4">Akun</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link href="/login" className="hover:text-white transition-colors">Masuk</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors">Daftar</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} LaporIn. Semua hak dilindungi.</p>
          <p className="text-sm text-gray-500">Bersama membangun kota yang lebih baik.</p>
        </div>
      </div>
    </footer>
  );
}
