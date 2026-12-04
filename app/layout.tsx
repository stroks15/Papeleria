import type { Metadata, Viewport } from 'next';
import { Baloo_2, Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const baloo = Baloo_2({ subsets: ['latin'], variable: '--font-baloo' });

export const metadata: Metadata = {
  title: 'Papelería Arcoíris',
  description: 'Te ayudamos a realizar tus trámites fácil y rápido.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable + ' ' + baloo.variable}>
      <body className="font-body bg-papel text-tinta antialiased">
        {children}
      </body>
    </html>
  );
}
