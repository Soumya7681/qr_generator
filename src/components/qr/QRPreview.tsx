import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import QRCodeStyling, { Options } from 'qr-code-styling';
import { QRConfig } from '@/types/generator';
import { Card } from '@/components/ui/card';

// Define the handle interface
export interface QRPreviewHandle {
    download: (options: { name: string; extension: 'png' | 'svg' | 'jpeg' | 'webp' }) => void;
}

interface QRPreviewProps {
    content: string;
    config: QRConfig;
    id?: string;
}

// Forward Ref component to expose download method
export const QRPreview = forwardRef<QRPreviewHandle, QRPreviewProps>(({ content, config, id = 'qr-preview' }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const qrCodeRef = useRef<QRCodeStyling | null>(null);

    // Initialize QR Code Styling instance
    useEffect(() => {
        if (typeof window !== 'undefined' && !qrCodeRef.current) {
            qrCodeRef.current = new QRCodeStyling({
                width: 300,
                height: 300,
                type: 'svg', // default to svg for best scaling
                imageOptions: {
                    crossOrigin: "anonymous",
                    margin: 5
                }
            });
        }
    }, []);

    // Update QR Code
    useEffect(() => {
        if (!qrCodeRef.current) return;

        const options: Options = {
            data: content,
            image: config.image,
            dotsOptions: {
                color: config.dotsOptions.color,
                type: config.dotsOptions.type as any,
            },
            cornersSquareOptions: {
                color: config.cornersSquareOptions?.color,
                type: config.cornersSquareOptions?.type as any,
            },
            cornersDotOptions: {
                color: config.cornersDotOptions?.color,
                type: config.cornersDotOptions?.type as any,
            },
            backgroundOptions: {
                color: config.backgroundOptions.color,
            },
        };

        qrCodeRef.current.update(options);

        if (containerRef.current) {
            containerRef.current.innerHTML = '';
            qrCodeRef.current.append(containerRef.current);
        }
    }, [content, config]);

    // Expose download functionality
    useImperativeHandle(ref, () => ({
        download: (options: { name: string; extension: 'png' | 'svg' | 'jpeg' | 'webp' }) => {
            qrCodeRef.current?.download({ name: options.name, extension: options.extension });
        }
    }));

    if (!content) {
        return (
            <Card className="aspect-square flex items-center justify-center bg-gray-50 text-gray-400 border-dashed">
                <span className="text-sm">Enter content to generate preview</span>
            </Card>
        );
    }

    return (
        <Card className="p-8 flex items-center justify-center bg-white overflow-hidden shadow-none border-0 w-full h-full" id={id}>
            <div ref={containerRef} className="qr-container w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:max-w-full [&>svg]:max-h-full" />
        </Card>
    );
});

QRPreview.displayName = "QRPreview";
