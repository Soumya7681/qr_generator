import React from 'react';
import { Card } from '@/components/ui/card';
import { HelpCircle, ShieldCheck, Zap, Palette, Globe, Smartphone, Lock, Infinity } from 'lucide-react';

export function SEOContent() {
    return (
        <section className="py-20 bg-white border-t border-slate-100">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">QrNestGen Knowledge Hub</h2>
                    <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight italic">Everything you need to know about <br className="hidden md:block" /> Professional QR Design.</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-20">
                    <div className="space-y-6">
                        <h4 className="text-xl font-black text-slate-900 border-l-4 border-indigo-600 pl-4">How QrNestGen Works</h4>
                        <p className="text-slate-600 leading-relaxed font-medium">
                            QrNestGen is a next-generation **QR Code Studio** built for privacy and performance. Unlike traditional generators, all processing happens locally in your browser. This means your sensitive URLs, Wi-Fi credentials, and contact details never touch a server, ensuring 100% data security.
                        </p>
                        <p className="text-slate-600 leading-relaxed font-medium">
                            Our engine uses high-precision vector algorithms to generate **scannable QR codes** that remain sharp at any size. Whether you're designing for a business card or a billboard, our SVG exports provide infinite scalability.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <KIBadge icon={<ShieldCheck size={20} />} label="100% Private" />
                        <KIBadge icon={<Infinity size={20} />} label="Dynamic Style" />
                        <KIBadge icon={<Zap size={20} />} label="No Tracking" />
                        <KIBadge icon={<Lock size={20} />} label="Offline Ready" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FAQItem 
                        question="Are these QR codes permanent?" 
                        answer="Yes! QrNestGen generates static QR codes. They don't rely on our servers or redirects, so they will work forever as long as your content (like a website URL) remains active."
                    />
                    <FAQItem 
                        question="Can I use my own brand colors?" 
                        answer="Absolutely. You can customize the dots, corners, and background colors with hex codes to match your brand identity perfectly. We also support transparent backgrounds for pro designers."
                    />
                    <FAQItem 
                        question="What is the best format for print?" 
                        answer="For printing, we always recommend the SVG (Scalable Vector Graphics) format. It ensures your QR code remains pixel-perfect and sharp even when enlarged to massive proportions."
                    />
                    <FAQItem 
                        question="Do you store my data?" 
                        answer="No. QrNestGen operates entirely client-side. We do not have a database of your codes, and we don't track your scans. Your data is your business."
                    />
                    <FAQItem 
                        question="Is it really free?" 
                        answer="Yes. QrNestGen is an open-source, free-to-use tool. There are no limits on the number of codes you can generate or scans they can receive."
                    />
                    <FAQItem 
                        question="Why choose vector QR codes?" 
                        answer="Vector codes (SVG) are the gold standard for branding. Unlike PNGs, they can be edited in design software like Adobe Illustrator or Figma without losing quality."
                    />
                </div>

                <div className="mt-20 pt-12 border-t border-slate-100 flex flex-wrap justify-center gap-x-12 gap-y-6">
                    <KeywordTag text="Free QR Code Generator" />
                    <KeywordTag text="Privacy-First QR Maker" />
                    <KeywordTag text="Custom QR Code Design" />
                    <KeywordTag text="Vector QR SVG Export" />
                    <KeywordTag text="Secure Wi-Fi QR Code" />
                </div>
            </div>
        </section>
    );
}

function KIBadge({ icon, label }: { icon: React.ReactNode, label: string }) {
    return (
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center justify-center text-center gap-3 group hover:bg-white hover:shadow-xl hover:border-indigo-100 transition-all duration-500">
            <div className="text-slate-400 group-hover:text-indigo-600 transition-colors">{icon}</div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{label}</span>
        </div>
    );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
    return (
        <div className="p-8 bg-slate-50/50 rounded-[2rem] border border-slate-100/50 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500">
            <h5 className="text-sm font-black text-slate-900 mb-4 flex items-center gap-3">
                <HelpCircle size={16} className="text-indigo-600" />
                {question}
            </h5>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">{answer}</p>
        </div>
    );
}

function KeywordTag({ text }: { text: string }) {
    return (
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors cursor-default">
            # {text}
        </span>
    );
}
