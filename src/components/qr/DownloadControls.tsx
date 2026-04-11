import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Image as ImageIcon, FileCode } from 'lucide-react';

interface DownloadControlsProps {
    onDownload: (format: 'png' | 'svg' | 'jpeg' | 'webp') => Promise<void> | void;
    hasContent: boolean;
}

export const DownloadControls = ({ onDownload, hasContent }: DownloadControlsProps) => {
    const [downloading, setDownloading] = useState(false);

    const handleDownload = async (format: 'png' | 'svg' | 'jpeg' | 'webp') => {
        if (!hasContent) return;
        setDownloading(true);
        try {
            await onDownload(format);
        } catch (error) {
            console.error("Download failed", error);
        } finally {
            setDownloading(false);
        }
    };

    return (
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button
                onClick={() => handleDownload('png')}
                disabled={!hasContent || downloading}
                className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-200"
            >
                <ImageIcon className="mr-3 h-4 w-4" /> PNG Image
            </Button>

            <Button
                onClick={() => handleDownload('svg')}
                disabled={!hasContent || downloading}
                variant="outline"
                className="flex-1 h-12 rounded-xl border-slate-200 text-slate-900 font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
            >
                <FileCode className="mr-3 h-4 w-4" strokeWidth={2.5} /> SVG Vector
            </Button>
        </div>
    );
};
