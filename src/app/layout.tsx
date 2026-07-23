import '@/styles/global.css';

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import Providers from './provider';

export const metadata: Metadata = {
  title: 'hotelBook',
  description: 'Comprehensive platform for searching, comparing, and booking hotels online at the best prices',
};

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      {/* اضافه کردن کلاس فونت به بادی */}
      <body className={`flex flex-col min-h-screen ${inter.className}`}>
        <Providers>
          {/* فقط چیلدرن رو رندر می‌کنیم. لیوت‌های گروه‌ها بقیه کار رو می‌کنن */}
          {children}
        </Providers>
      </body>
    </html>
  );
}
