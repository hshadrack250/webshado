import './globals.css';
import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Shadrack | PCB Design Engineer Portfolio',
  description: 'PCB Design Engineer portfolio featuring embedded systems, circuit design, and IoT projects.',
  keywords: ['PCB Design Engineer', 'Electronics Engineer Portfolio', 'Embedded Systems Projects'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-circuit">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
