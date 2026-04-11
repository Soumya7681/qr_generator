import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import logo from '@/assets/logo.png';
import {
  Zap,
  ShieldCheck,
  Palette,
  Download,
  ArrowRight,
  Smartphone,
  Globe,
  Instagram,
  Mail,
  Wifi,
  MapPin,
  CheckCircle2,
  MousePointer2,
  Share2,
  PlusCircle,
  Sparkles,
  Shield
} from 'lucide-react';
import { InteractiveWorkspace } from '@/components/layout/InteractiveWorkspace';
import { SEOContent } from '@/components/layout/SEOContent';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa]">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-36 lg:pb-48 overflow-hidden">
        {/* Soft Premium Background */}
        <div className="absolute inset-0 -z-10 bg-slate-50"></div>
        <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-indigo-50 rounded-full blur-[120px] -z-10 translate-x-1/4 -translate-y-1/4 opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-purple-50 rounded-full blur-[100px] -z-10 -translate-x-1/4 translate-y-1/4 opacity-40"></div>
        
        {/* Minimalist Grid */}
        <div className="absolute inset-0 -z-10 opacity-[0.03] mask-[radial-gradient(ellipse_at_center,black,transparent)] bg-size-[40px_40px] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)]"></div>

        <div className="container px-4 mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-32">
            
            {/* Value Proposition */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-3 bg-white border border-slate-200 px-4 py-1.5 rounded-full mb-6 lg:mb-8 shadow-sm animate-in fade-in slide-in-from-top-4 duration-700">
                <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-600 animate-pulse"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">High-Precision QR Code & Barcode Studio</span>
              </div>

              <h1 className="max-w-4xl mx-auto lg:mx-0 text-center lg:text-left">
                <span className="block text-4xl sm:text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6 lg:mb-8 animate-in slide-in-from-left-8 duration-1000">
                  QR Codes That <br className="hidden sm:block" />
                  Actually Fit Your <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-purple-600">Brand.</span>
                </span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-slate-500 max-w-xl mx-auto lg:mx-0 mb-10 lg:mb-12 leading-relaxed animate-in slide-in-from-left-12 duration-1000 delay-200">
                Ditch the generic black-and-white squares. QrNestGen helps you craft <span className="text-slate-900 border-b-2 border-indigo-100">private, vector-sharp</span> QR codes with custom logos and colors in seconds.
              </p>

              <div className="grid grid-cols-1 sm:flex sm:flex-row items-center justify-center lg:justify-start gap-4 animate-in slide-in-from-left-16 duration-1000 delay-400">
                <Link href="/generate" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full h-14 sm:h-16 px-10 text-lg rounded-2xl bg-slate-900 hover:bg-black text-white shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 font-bold group">
                    Create Now — Free <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="#features" className="w-full sm:w-auto">
                  <Button variant="ghost" size="lg" className="w-full h-14 sm:h-16 px-10 text-lg rounded-2xl font-bold text-slate-500 hover:bg-white hover:shadow-sm transition-all">
                    View Showcase
                  </Button>
                </Link>
              </div>
              
              <div className="mt-12 lg:mt-14 flex items-center justify-center lg:justify-start gap-8 lg:gap-12 animate-in fade-in duration-1000 delay-700 border-t border-slate-100 pt-8">
                 <div className="flex flex-col">
                    <span className="text-xl lg:text-2xl font-black text-slate-900">100%</span>
                    <span className="text-[9px] lg:text-[10px] font-bold text-slate-400 uppercase tracking-widest">Privacy First</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-xl lg:text-2xl font-black text-slate-900">∞</span>
                    <span className="text-[9px] lg:text-[10px] font-bold text-slate-400 uppercase tracking-widest">Valid Forever</span>
                 </div>
              </div>
            </div>

            {/* Interactive Demo Showcase */}
            <div className="flex-1 w-full max-w-2xl px-2 sm:px-0 animate-in fade-in zoom-in duration-1000 delay-300">
               <div className="relative">
                  {/* Decorative Elements around InteractiveWorkspace */}
                  <div className="absolute -top-10 -right-10 h-32 w-32 bg-indigo-50 rounded-full blur-3xl opacity-50 -z-10 hidden sm:block"></div>
                  <div className="absolute -bottom-10 -left-10 h-32 w-32 bg-purple-50 rounded-full blur-3xl opacity-50 -z-10 hidden sm:block"></div>
                  
                  <InteractiveWorkspace />
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats / Trust Section */}
      <section className="py-10 lg:py-16 border-y border-slate-100 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 text-center">
            <div>
               <p className="text-3xl lg:text-4xl font-black text-slate-900 mb-1 leading-tight">100%</p>
               <p className="text-[10px] lg:text-sm font-semibold text-slate-500 uppercase tracking-widest">Client Side</p>
            </div>
            <div>
               <p className="text-3xl lg:text-4xl font-black text-slate-900 mb-1 leading-tight">0</p>
               <p className="text-[10px] lg:text-sm font-semibold text-slate-500 uppercase tracking-widest">Data Sent</p>
            </div>
            <div>
               <p className="text-3xl lg:text-4xl font-black text-slate-900 mb-1 leading-tight">unlimited</p>
               <p className="text-[10px] lg:text-sm font-semibold text-slate-500 uppercase tracking-widest">Scans Forever</p>
            </div>
            <div>
               <p className="text-3xl lg:text-4xl font-black text-slate-900 mb-1 leading-tight">Free</p>
               <p className="text-[10px] lg:text-sm font-semibold text-slate-500 uppercase tracking-widest">No Hidden Fees</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-16 lg:py-24 bg-white relative overflow-hidden">
        <div className="container px-4 mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
             <h2 className="text-indigo-600 font-bold tracking-tighter uppercase mb-3 lg:mb-4 text-sm">Design & Privacy</h2>
            <h3 className="text-3xl lg:text-5xl font-black text-slate-900 mb-6 italic tracking-tight">Professional Features. <br className="hidden sm:block" /> Zero Privacy Compromise.</h3>
            <p className="text-lg lg:text-xl text-slate-600 font-medium">
              We process everything directly in your browser. No servers, no tracking, just high-quality files ready for print or web.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            <FeatureCard
              icon={<ShieldCheck className="h-7 w-7 lg:h-8 lg:w-8" />}
              title="Private Generation"
              description="Your URLs, Wi-Fi passwords, and contact info never leave your browser. We don't have a database because we don't need one."
              color="indigo"
            />
            <FeatureCard
              icon={<Palette className="h-7 w-7 lg:h-8 lg:w-8" />}
              title="Brand Identity"
              description="Upload your SVG or PNG logos, choose hex-perfect brand colors, and select from dozens of eye and dot patterns."
              color="purple"
            />
            <FeatureCard
              icon={<Download className="h-7 w-7 lg:h-8 lg:w-8" />}
              title="Vector Precision"
              description="Export in SVG for infinite scalability or high-resolution PNG. Perfect for everything from stickers to billboards."
              color="blue"
            />
          </div>
        </div>
      </section>

      {/* Use Cases Bento */}
      <section className="py-16 lg:py-24 bg-slate-50 border-t border-slate-100">
        <div className="container px-4 mx-auto">
           <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-2xl lg:text-3xl font-black text-slate-900 mb-3 lg:mb-4">One Tool, Endless Possibilities</h2>
            <p className="text-base lg:text-lg text-slate-500">Generate codes for any purpose in a few clicks.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <UseCaseCard icon={<Globe />} label="Website Links" description="Direct users to any URL" />
            <UseCaseCard icon={<Wifi />} label="Wi-Fi Hotspots" description="Join networks without typing" />
            <UseCaseCard icon={<Mail />} label="Email Drafts" description="Pre-fill messages for customers" />
            <UseCaseCard icon={<Smartphone />} label="App Store Links" description="Drive mobile app installs" />
            <UseCaseCard icon={<MapPin />} label="Google Maps" description="Share specific locations" />
            <UseCaseCard icon={<Instagram />} label="Social Media" description="Grow your following easily" />
            <UseCaseCard icon={<Share2 />} label="vCard Contact" description="Digital business cards" />
            <UseCaseCard icon={<PlusCircle />} label="Generic Text" description="Any alpha-numeric content" />
          </div>
        </div>
      </section>
      
      {/* Minimalist CTA Section */}
      <section className="py-24 relative overflow-hidden bg-white border-t border-slate-100">
         <div className="container px-4 mx-auto relative z-10 flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
               Ready to create?
            </h2>
            <p className="text-lg text-slate-500 mb-10 max-w-xl font-medium leading-relaxed">
               Start creating your custom QR codes now. No accounts, no subscriptions—just a clean tool that works when you need it.
            </p>
            <Link href="/generate">
               <Button size="lg" className="h-16 px-12 text-lg rounded-2xl bg-indigo-600 hover:bg-slate-900 text-white shadow-xl hover:shadow-indigo-100 transition-all duration-300 font-bold group">
                  Get Started for Free
                  <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
               </Button>
            </Link>
         </div>
      </section>

      <SEOContent />

      {/* Footer */}
      <footer className="bg-slate-900 py-12 lg:py-16 text-slate-300">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 mb-12">
             <div className="text-center md:text-left flex flex-col items-center md:items-start">
                <Link href="/" className="flex items-center gap-2 mb-6">
                   <div className="flex h-9 w-9 items-center justify-center rounded-xl overflow-hidden bg-white p-1">
                      <Image 
                        src={logo} 
                        alt="QrNestGen Footer Logo" 
                        width={28} 
                        height={28} 
                        className="object-contain"
                      />
                   </div>
                   <span className="text-xl font-black tracking-tight text-white italic">
                      QrNest<span className="text-indigo-400">Gen</span>
                   </span>
                </Link>
                <p className="text-slate-400 leading-relaxed max-w-xs text-sm">
                   High-performance QR code and barcode studio. Built with a focus on privacy and vector precision.
                </p>
             </div>
             <div className="text-center md:text-left">
                <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Product</h4>
                <ul className="space-y-3 text-sm">
                   <li><Link href="/generate" className="hover:text-indigo-400 transition-colors">QR Generator</Link></li>
                   <li><Link href="/generate" className="hover:text-indigo-400 transition-colors">Barcode Maker</Link></li>
                   <li><Link href="/generate" className="hover:text-indigo-400 transition-colors">Logo Branding</Link></li>
                </ul>
             </div>
             <div className="text-center md:text-left">
                <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Legal & Resources</h4>
                <ul className="space-y-3 text-sm">
                   <li><span className="text-slate-500">Privacy Policy (Local)</span></li>
                   <li><span className="text-slate-500">MIT Open Source</span></li>
                   <li className="pt-4 flex justify-center md:justify-start gap-6">
                      <Link href="https://github.com" className="hover:text-white transition-colors"><MousePointer2 size={18} /></Link>
                      <Share2 size={18} className="cursor-pointer hover:text-white transition-colors" />
                   </li>
                </ul>
             </div>
          </div>
          <div className="pt-10 border-t border-slate-800 text-center">
            <p className="text-[10px] text-slate-500 leading-normal">
              © {new Date().getFullYear()} QrNestGen Suite. Built for Privacy & Speed.
              <br className="sm:hidden" />
              <span className="hidden sm:inline"> | </span>
              Keywords: Free QR Code Generator, Private QR Maker, Vector QR Studio.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: 'indigo' | 'purple' | 'blue' }) {
  const colorMap = {
    indigo: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600',
    purple: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600',
    blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600',
  };

  return (
    <Card className="p-7 lg:p-10 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 rounded-3xl group">
      <div className={`mb-6 lg:mb-8 p-3 lg:p-4 w-fit rounded-2xl shadow-inner transition-colors duration-500 ${colorMap[color]} group-hover:text-white`}>
        {icon}
      </div>
      <h3 className="text-xl lg:text-2xl font-black text-slate-900 mb-4 tracking-tight underline decoration-slate-100 decoration-4 underline-offset-4 group-hover:decoration-indigo-200">{title}</h3>
      <p className="text-sm lg:text-base text-slate-600 leading-relaxed font-medium">{description}</p>
    </Card>
  );
}

function UseCaseCard({ icon, label, description }: { icon: React.ReactNode, label: string, description: string }) {
  return (
    <div className="flex flex-col p-6 lg:p-8 bg-white rounded-3xl shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50/50 transition-all cursor-default group">
      <div className="text-slate-400 mb-5 lg:mb-6 group-hover:text-indigo-600 group-hover:scale-110 transition-all duration-300">{icon}</div>
      <span className="text-sm lg:text-base font-black text-slate-900 mb-2 tracking-tight">{label}</span>
      <p className="text-[10px] lg:text-xs text-slate-400 font-medium">{description}</p>
    </div>
  )
}

