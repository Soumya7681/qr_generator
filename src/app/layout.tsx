import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { cn } from '@/lib/utils';

import { Navbar } from '@/components/layout/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'QrNestGen | Free Premium QR Code & Barcode Generator',
  description: 'Generate premium, high-quality QR codes and barcodes with QrNestGen. Customize logos, colors, and shapes instantly. 100% private, fast, and free.',
  keywords: ['qrnestgen', 'qr code generator', 'free qr code', 'barcode generator', 'custom qr code', 'qrcode with logo', 'svg qr code', 'premium qr generator'],
  metadataBase: new URL('https://qrnestgen.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'QrNestGen | Create Custom Logo QR Codes',
    description: 'The most advanced free QR code generator. Customize colors, add logos, and download vector formats instantly with QrNestGen.',
    url: 'https://qrnestgen.vercel.app',
    siteName: 'QrNestGen',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QrNestGen - Premium QR Code Generator',
    description: 'Create beautiful, custom QR codes in seconds with QrNestGen. No sign-up needed.',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'QrNestGen',
  operatingSystem: 'Any',
  applicationCategory: 'DesignApplication',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  description: 'A privacy-first, high-quality QR code and barcode generator that works entirely in your browser.',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '1024',
  },
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={cn(inter.className, "min-h-screen bg-gray-50 text-gray-900 antialiased")}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}

