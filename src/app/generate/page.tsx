import type { Metadata } from 'next';
import { GeneratePageClient } from '@/components/layout/GeneratePageClient';

export const metadata: Metadata = {
  title: 'Custom QR Code Studio | QrNestGen',
  description: 'Design and download high-quality, private QR codes. Customize colors, add logos, and export in SVG or PNG formats instantly.',
  alternates: {
    canonical: 'https://qrnestgen.vercel.app/generate',
  },
};

export default function GeneratePage() {
    return <GeneratePageClient />;
}

