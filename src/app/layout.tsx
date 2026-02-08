import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Free QR Code Generator | Create Custom Logo QR Codes & Barcodes',
  description: 'Generate free, custom QR codes and barcodes with logos, colors, and unique shapes. No sign-up required. Download high-quality SVG & PNG. 100% private & client-side.',
  keywords: ['qr code generator', 'free qr code', 'barcode generator', 'custom qr code', 'qrcode with logo', 'svg qr code', 'transparent qr code'],
  openGraph: {
    title: 'Free QR Code Generator | Create Custom Logo QR Codes',
    description: 'The most advanced free QR code generator. Customize colors, add logos, and download vector formats instantly.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free QR Code Generator',
    description: 'Create beautiful, custom QR codes in seconds. No sign-up needed.',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={cn(inter.className, "min-h-screen bg-gray-50 text-gray-900 antialiased")}>
        {children}
      </body>
    </html>
  );
}
