'use client';

import React, { useRef } from 'react';

import Link from 'next/link';
import { useQRCode } from '@/hooks/useQRCode';
import { PurposeSelector } from '@/components/flow/PurposeSelector';
import { InputStep } from '@/components/flow/InputStep';
import { CustomizeStep } from '@/components/flow/CustomizeStep';
import { QRPreview, QRPreviewHandle } from '@/components/qr/QRPreview';
import { DownloadControls } from '@/components/qr/DownloadControls';
import { Button } from '@/components/ui/button';
import { ArrowLeft, RotateCcw, Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PURPOSES } from '@/constants/purposes';

export default function GeneratePage() {
    const {
        step,
        setStep,
        purpose,
        selectPurpose,
        content,
        setContent,
        config,
        setConfig,
        finalContent,
        reset
    } = useQRCode();

    const qrPreviewRef = useRef<QRPreviewHandle>(null);

    const handleDownload = (format: 'png' | 'svg' | 'jpeg' | 'webp') => {
        if (qrPreviewRef.current) {
            qrPreviewRef.current.download({ name: `qr-${purpose}-${Date.now()}`, extension: format });
        }
    };

    const selectedPurposeLabel = PURPOSES.find(p => p.id === purpose)?.label || 'QR Code';

    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Navigation / Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-6xl">
                    <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="bg-blue-600 rounded-lg p-1.5">
                            <Wand2 className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-bold text-lg tracking-tight hidden sm:inline-block">QR Generator</span>
                    </Link>


                    <div>
                        {step > 1 ? (
                            <Button variant="ghost" size="sm" onClick={reset} className="text-gray-500 hover:text-red-600">
                                <RotateCcw className="mr-2 h-4 w-4" /> Reset
                            </Button>
                        ) : (
                            <></>
                        )}
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-6xl">
                {step === 1 && (
                    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="text-center mb-12 space-y-4">
                            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                                What would you like to create?
                            </h1>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                Choose a template below to get started. All codes are free, private, and fully customizable.
                            </p>
                        </div>

                        <PurposeSelector onSelect={selectPurpose} />
                    </div>
                )}

                {step === 2 && purpose && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Left Column: Configuration */}
                        <div className="lg:col-span-7 space-y-8">
                            <div>
                                <Button variant="ghost" className="pl-0 hover:pl-2 transition-all mb-4 text-gray-500" onClick={() => setStep(1)}>
                                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Templates
                                </Button>
                                <h1 className="text-3xl font-bold text-gray-900">
                                    Customize your <span className="text-blue-600">{selectedPurposeLabel}</span>
                                </h1>
                                <p className="text-gray-500 mt-2">
                                    Enter your details and style your QR code to match your brand identity.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <section className="bg-white p-6 rounded-xl border shadow-sm ring-1 ring-gray-900/5 transition-shadow hover:shadow-md">
                                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">1</span>
                                        Content
                                    </h2>
                                    <InputStep
                                        purposeId={purpose}
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                    />
                                </section>

                                <section className="bg-white p-6 rounded-xl border shadow-sm ring-1 ring-gray-900/5 transition-shadow hover:shadow-md">
                                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-600">2</span>
                                        Design
                                    </h2>
                                    <CustomizeStep
                                        config={config}
                                        setConfig={setConfig}
                                        purposeId={purpose}
                                    />
                                </section>
                            </div>
                        </div>

                        {/* Right Column: Preview (Sticky) */}
                        <div className="lg:col-span-5">
                            <div className="sticky top-24 space-y-6">
                                <div className="bg-white p-1 rounded-2xl border shadow-xl shadow-blue-900/5">
                                    <div className="bg-gray-50/50 p-6 rounded-xl border border-dashed border-gray-200">
                                        <div className="flex items-center justify-between mb-6">
                                            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Live Preview</h3>
                                            <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-full">
                                                Vector Quality
                                            </span>
                                        </div>

                                        <div className="flex justify-center mb-8 relative group">
                                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 rounded-xl blur-xl transition-opacity opacity-50 group-hover:opacity-100" />
                                            <div className="relative bg-white p-4 rounded-xl shadow-sm ring-1 ring-gray-100">
                                                <QRPreview
                                                    ref={qrPreviewRef}
                                                    content={finalContent || 'https://example.com'}
                                                    config={config}
                                                    id="qr-preview-element"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <DownloadControls
                                                onDownload={handleDownload}
                                                hasContent={!!content}
                                                isBarcode={config.isBarcode}
                                            />
                                            <p className="text-xs text-center text-gray-400">
                                                Generated locally in your browser. 100% Private.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Optional: Pro tip or help card */}
                                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-sm text-blue-800">
                                    <strong>Pro Tip:</strong> Use contrasting colors (dark foreground, light background) to ensure your QR code is scannable by all devices.
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
