import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Image as ImageIcon, FileCode } from 'lucide-react';

interface DownloadControlsProps {
    onDownload: (format: 'png' | 'svg' | 'jpeg' | 'webp') => Promise<void> | void;
    hasContent: boolean;
    isBarcode: boolean;
}

export const DownloadControls = ({ onDownload, hasContent, isBarcode }: DownloadControlsProps) => {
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
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Button
                onClick={() => handleDownload('png')}
                disabled={!hasContent || downloading}
                className="flex-1"
            >
                <ImageIcon className="mr-2 h-4 w-4" /> Download PNG
            </Button>

            {!isBarcode && (
                <Button
                    onClick={() => handleDownload('svg')}
                    disabled={!hasContent || downloading}
                    variant="outline"
                    className="flex-1"
                >
                    <FileCode className="mr-2 h-4 w-4" /> Download SVG
                </Button>
            )}
            {/* Barcode library might not support easy SVG export via the same interface, 
           so we might limit SVG to QR for now or implement specific barcode download logic if needed. 
           react-barcode renders SVG by default, so we can grab it from DOM like before if really needed.
           For now, let's assume QRCodeStyling handles QR download, and we might need a fallback for Barcode.
       */}
        </div>
    );
};
