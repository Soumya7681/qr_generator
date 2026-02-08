import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  QrCode,
  Zap,
  ShieldCheck,
  Palette,
  Download,
  ArrowRight,
  Smartphone,
  Globe,
  Instagram
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20 lg:py-32">
        <div className="container px-4 mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8 animate-in fade-in zoom-in duration-500">
            <Zap size={16} className="fill-blue-700" />
            <span>v2.0 Now Available • 100% Free & Private</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight mb-6 animate-in slide-in-from-bottom-4 duration-700">
            The Ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">QR Code Generator</span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed animate-in slide-in-from-bottom-8 duration-700 delay-100">
            Create beautiful, custom QR codes and barcodes with your logo, colors, and unique shapes.
            No sign-up required. <span className="font-semibold text-gray-900">Privacy-first & client-side.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in slide-in-from-bottom-8 duration-700 delay-200">
            <Link href="/generate">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-blue-200 hover:shadow-2xl hover:scale-105 transition-all bg-blue-600 hover:bg-blue-700">
                Create QR Code <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-gray-50" asChild>
              <Link href="#features">Explore Features</Link>
            </Button>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-1/2 left-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/2 right-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-white">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose This Generator?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We provide professional-grade features completely for free. No watermarks, no sign-ups, no data tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<ShieldCheck className="h-10 w-10 text-green-600" />}
              title="Privacy First"
              description="Zero data collection. All generation happens locally in your browser. Your data never leaves your device."
            />
            <FeatureCard
              icon={<Palette className="h-10 w-10 text-purple-600" />}
              title="Fully Customizable"
              description="Add your logo, change colors, adjust corner shapes, and style dots to match your brand identity perfectly."
            />
            <FeatureCard
              icon={<Download className="h-10 w-10 text-blue-600" />}
              title="Vector Downloads"
              description="Download in high-quality SVG for print or PNG for digital use. Perfect for billboards, flyers, and websites."
            />
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything You Need</h2>
            <p className="text-lg text-gray-600">Perfect for every use case, from social media to wifi sharing.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <UseCaseCard icon={<Globe />} label="Website URL" />
            <UseCaseCard icon={<Instagram />} label="Instagram" />
            <UseCaseCard icon={<Smartphone />} label="App Store" />
            <UseCaseCard icon={<QrCode />} label="vCard / Contact" />
          </div>
        </div>
      </section>

      {/* Footer / SEO Content */}
      <footer className="bg-white py-12 border-t mt-auto">
        <div className="container px-4 mx-auto text-center">
          <p className="text-sm text-gray-500 mb-4">
            © {new Date().getFullYear()} Open Source QR Generator. Built with Next.js, Tailwind CSS & Shadcn UI.
          </p>
          <div className="text-xs text-gray-400 max-w-3xl mx-auto space-y-2">
            <p>
              About: This is a free, open-source tool designed to help individuals and businesses generate custom QR codes.
              Unlike other tools, we do not store your data or limit your scans.
            </p>
            <p>
              Keywords: Free QR Code Generator, Barcode Maker, Custom QR Code, Logo QR, SVG QR Code, Privacy Focused Generator.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="p-8 border-none shadow-lg bg-gray-50/50 hover:bg-white transition-colors duration-300">
      <div className="mb-4 bg-white p-3 w-fit rounded-xl shadow-sm">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </Card>
  );
}

function UseCaseCard({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border hover:border-blue-300 hover:shadow-md transition-all cursor-default">
      <div className="text-gray-400 mb-3">{icon}</div>
      <span className="font-medium text-gray-700">{label}</span>
    </div>
  )
}
