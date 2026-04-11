import React from 'react';
import { Card } from '@/components/ui/card';
import { HelpCircle, ShieldCheck, Zap, Palette, Globe, Smartphone, Lock, Infinity } from 'lucide-react';

export function SEOContent() {
    return (
        <section className="py-20 bg-white border-t border-slate-100">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">Technical Resources</h2>
                    <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight italic">Getting the most out of <br className="hidden md:block" /> your QR Designs.</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-20">
                    <div className="space-y-6">
                        <h4 className="text-xl font-black text-slate-900 border-l-4 border-indigo-600 pl-4">Browser-Based Precision</h4>
                        <p className="text-slate-600 leading-relaxed font-medium">
                            QrNestGen is a dedicated studio for generating QR codes and barcodes with a focus on privacy. Unlike many online tools that track your links, our generator runs entirely in your browser. Your URLs, passwords, and contact info stay on your device.
                        </p>
                        <p className="text-slate-600 leading-relaxed font-medium">
                            We use high-precision vector rendering to ensure every code is sharp, scannable, and ready for commercial use. Choose between SVG for infinite scaling or high-res PNG for quick sharing.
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
                        answer="Yes. We generate static QR codes that don't rely on our servers. As long as the destination (like your website URL) is active, the QR code will work forever."
                    />
                    <FAQItem 
                        question="Can I customize colors and logos?" 
                        answer="Definitely. You can set specific hex colors for dots and corners, and upload your own branding. We support transparent backgrounds for pro-level integration."
                    />
                    <FAQItem 
                        question="What is the recommended print format?" 
                        answer="For printing, we recommend the SVG format. It's a vector file that stays perfectly sharp whether it's on a sticker or a massive billboard."
                    />
                    <FAQItem 
                        question="Do you store my data?" 
                        answer="No. QrNestGen is entirely client-side. We don't have a database, we don't track your scans, and we don't even see your data."
                    />
                    <FAQItem 
                        question="Is the tool truly free?" 
                        answer="Yes. QrNestGen is an open-source project and is completely free to use. No hidden fees or limits on generation."
                    />
                    <FAQItem 
                        question="Why use SVG over PNG?" 
                        answer="SVG files are scalable without loss of quality. This makes them the standard for designers using tools like Figma or Adobe Illustrator."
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
