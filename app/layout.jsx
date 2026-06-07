import './globals.css';
import { Toaster } from 'react-hot-toast';
import { NotificationProvider } from '@/context/NotificationContext';

export const metadata = {
  title: 'LaporIn — Pengaduan Fasilitas Umum',
  description: 'Laporkan kerusakan fasilitas umum di sekitarmu',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <NotificationProvider>
          {children}
        </NotificationProvider>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}