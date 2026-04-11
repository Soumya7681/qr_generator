'use client';

import React, { useRef } from 'react';
import { useQRCode } from '@/hooks/useQRCode';
import { PurposeSelector } from '@/components/flow/PurposeSelector';
import { InputStep } from '@/components/flow/InputStep';
import { CustomizeStep } from '@/components/flow/CustomizeStep';
import { QRPreview, QRPreviewHandle } from '@/components/qr/QRPreview';
import { DownloadControls } from '@/components/qr/DownloadControls';
import { Wand2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PURPOSES } from '@/constants/purposes';
import { QRConfig } from '@/types/generator';
import { PresetSelector } from '@/components/qr/PresetSelector';
import { SEOContent } from '@/components/layout/SEOContent';
import { useState } from 'react';

export function GeneratePageClient() {
    const [showPresets, setShowPresets] = useState(false);
    const {

        purpose,
        selectPurpose,
        content,
        setContent,
        config,
        setConfig,
        finalContent,
    } = useQRCode();

    const qrPreviewRef = useRef<QRPreviewHandle>(null);

    const handleDownload = (format: 'png' | 'svg' | 'jpeg' | 'webp') => {
        if (qrPreviewRef.current) {
            qrPreviewRef.current.download({ name: `qr-${purpose}-${Date.now()}`, extension: format });
        }
    };

    const selectedPurposeLabel = PURPOSES.find(p => p.id === purpose)?.label || 'QR Code';

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden">
            {/* Premium Background Effects */}
            <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-indigo-100 rounded-full blur-[120px] -z-10 opacity-40"></div>
            <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-purple-100 rounded-full blur-[100px] -z-10 opacity-30"></div>
            <div className="absolute inset-0 -z-10 opacity-[0.02] mask-[radial-gradient(ellipse_at_center,black,transparent)] bg-size-[40px_40px] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)]"></div>

            <main className="container mx-auto px-4 pt-24 pb-16 md:pt-28 md:pb-20 max-w-[1600px] relative z-10">
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                    
                    {/* Left Sidebar: Template Selection */}
                    <div className="xl:col-span-2 space-y-4 order-2 xl:order-1">
                        <div className="xl:hidden bg-white/80 backdrop-blur-xl p-4 rounded-[2rem] border border-white shadow-sm overflow-hidden mb-4">
                            <div className="px-4 py-2 mb-2 flex items-center justify-between">
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Templates</h3>
                                {purpose && <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full uppercase tracking-widest">Active</span>}
                            </div>
                            <PurposeSelector 
                                variant="dropdown" 
                                onSelect={selectPurpose} 
                                activeId={purpose || undefined}
                            />
                        </div>

                        <div className="hidden xl:block bg-white/80 backdrop-blur-xl p-4 rounded-[2rem] border border-white shadow-sm overflow-hidden">
                            <div className="px-4 py-3 mb-2">
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Templates</h3>
                                <p className="text-sm font-black text-slate-900">Choose Type</p>
                            </div>
                            <PurposeSelector 
                                variant="compact" 
                                onSelect={selectPurpose} 
                                activeId={purpose || undefined}
                            />
                        </div>

                        <div className="bg-indigo-900/5 p-5 rounded-[2rem] border border-indigo-100 hidden xl:block">
                            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-2">Workspace Info</p>
                            <p className="text-xs text-indigo-900/60 font-medium leading-relaxed">
                                Switching templates preserves your design styles where possible.
                            </p>
                        </div>
                    </div>

                    {/* Center Column: Configuration */}
                    <div className="xl:col-span-6 space-y-6 order-3 xl:order-2">
                        {!purpose ? (
                            <div className="bg-white/80 backdrop-blur-xl p-12 rounded-[2.5rem] border border-white shadow-xl flex flex-col items-center text-center space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                                <div className="h-20 w-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 shadow-inner">
                                    <Wand2 size={40} strokeWidth={1.5} />
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Select your starting point</h2>
                                    <p className="text-slate-500 font-medium max-w-md">Choose a template from the sidebar to begin crafting your unique QR identity.</p>
                                </div>
                                <div className="xl:hidden w-full">
                                     <PurposeSelector 
                                        variant="grid" 
                                        onSelect={selectPurpose} 
                                        activeId={purpose || undefined}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                                <section className="bg-white/80 backdrop-blur-xl p-8 rounded-[2rem] border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group">
                                    <h2 className="text-xl font-black mb-6 flex items-center gap-3 text-slate-900">
                                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-sm font-black text-white shadow-lg shadow-indigo-200">1</span>
                                        {selectedPurposeLabel} Details
                                    </h2>
                                    <div className="pl-0 md:pl-11">
                                        <InputStep
                                            purposeId={purpose}
                                            value={content}
                                            onChange={(e) => setContent(e.target.value)}
                                        />
                                    </div>
                                </section>

                                <section className="bg-white/80 backdrop-blur-xl p-8 rounded-[2rem] border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                                    <h2 className="text-xl font-black mb-6 flex items-center justify-between gap-3 text-slate-900 border-b border-slate-50 pb-6">
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-600 text-sm font-black text-white shadow-lg shadow-purple-200">2</span>
                                            Visual Branding
                                        </div>
                                        <button 
                                            onClick={() => setShowPresets(!showPresets)}
                                            className={cn(
                                                "flex items-center gap-2 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-500",
                                                showPresets 
                                                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 ring-4 ring-indigo-50" 
                                                    : "bg-white border border-slate-100 text-slate-400 hover:border-slate-300 hover:text-slate-600 shadow-sm"
                                            )}
                                        >
                                            <Wand2 size={14} className={cn("transition-transform duration-500", showPresets && "rotate-180")} />
                                            {showPresets ? 'Close Library' : 'Auto Styles'}
                                        </button>
                                    </h2>
                                    <div className="pl-0 md:pl-11 space-y-8">
                                        {showPresets && (
                                            <div className="animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-500">
                                                <PresetSelector 
                                                    activePurpose={purpose}
                                                    currentConfig={config}
                                                    onSelect={(presetConfig: Partial<QRConfig>) => setConfig(prev => ({ ...prev, ...presetConfig }))}
                                                />
                                                <div className="h-px bg-slate-50 w-full mt-8" />
                                            </div>
                                        )}

                                        <CustomizeStep
                                            config={config}
                                            setConfig={setConfig}
                                            purposeId={purpose}
                                        />
                                    </div>
                                </section>

                            </div>
                        )}
                    </div>

                    {/* Right Column: Preview & Download */}
                    <div className="xl:col-span-4 order-1 xl:order-3">
                        <div className="sticky top-28 space-y-6">
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-linear-to-r from-indigo-500 to-purple-600 rounded-[2.5rem] blur opacity-15 group-hover:opacity-25 transition duration-1000"></div>
                                <div className="relative bg-white/70 backdrop-blur-2xl p-2 rounded-[2.2rem] border border-white/50 shadow-2xl">
                                    <div className="bg-slate-50/50 p-8 rounded-[1.8rem] border border-slate-200/50">
                                        <div className="flex items-center justify-between mb-8">
                                            <div className="flex flex-col">
                                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Real-time</h3>
                                                <span className="text-sm font-bold text-slate-900">Vector Master</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-full shadow-sm text-green-600">
                                                <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse"></div>
                                                <span className="text-[10px] font-black uppercase tracking-tight">Connected</span>
                                            </div>
                                        </div>

                                        <div className="flex justify-center mb-10">
                                            <div className="relative p-6 bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-indigo-50/50 group/qr transition-transform hover:scale-105 duration-500 max-w-[260px] w-full">
                                                <QRPreview
                                                    ref={qrPreviewRef}
                                                    content={finalContent || 'https://qrnestgen.vercel.app'}
                                                    config={config}
                                                    id="qr-preview-element"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            <DownloadControls
                                                onDownload={handleDownload}
                                                hasContent={!!content}
                                            />
                                            <p className="text-[10px] text-center text-slate-400 font-black uppercase tracking-widest">
                                                Zero Server Logs • Browser Only
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-indigo-900 p-6 rounded-[2rem] shadow-xl relative overflow-hidden group hidden xl:block">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-800 rounded-full blur-3xl z-0 opacity-50"></div>
                                <div className="relative z-10 flex gap-4">
                                    <div className="h-10 w-10 shrink-0 bg-white/10 rounded-xl flex items-center justify-center text-white backdrop-blur-sm">
                                        <Sparkles size={20} />
                                    </div>
                                    <div>
                                        <p className="text-white font-black text-sm mb-1 uppercase tracking-tight">Pro Tip</p>
                                        <p className="text-indigo-200 text-xs leading-relaxed font-medium">
                                            Ensure high contrast between dots and background for 100% scan success rates.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <SEOContent />
        </div>
    );
}
