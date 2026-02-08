import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import QRCodeStyling, { Options } from 'qr-code-styling';
import Barcode from 'react-barcode';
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
        if (!qrCodeRef.current || config.isBarcode) return;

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
    }, [content, config, config.isBarcode]);

    // Expose download functionality
    useImperativeHandle(ref, () => ({
        download: (options: { name: string; extension: 'png' | 'svg' | 'jpeg' | 'webp' }) => {
            if (config.isBarcode) {
                // Fallback for Barcode (basic SVG download for now, complex canvas conversion needed for PNG)
                const element = document.getElementById(id); // Use the passed ID on the card
                const svg = element?.querySelector('svg');
                if (svg) {
                    const serializer = new XMLSerializer();
                    const source = serializer.serializeToString(svg);
                    const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);

                    const downloadLink = document.createElement("a");
                    downloadLink.href = url;
                    downloadLink.download = `${options.name}.${options.extension}`;
                    document.body.appendChild(downloadLink);
                    downloadLink.click();
                    document.body.removeChild(downloadLink);
                }
            } else {
                qrCodeRef.current?.download({ name: options.name, extension: options.extension });
            }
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
        <Card className="p-8 flex items-center justify-center bg-white overflow-hidden shadow-none border-0" id={id}>
            {config.isBarcode ? (
                <Barcode
                    value={content}
                    width={2}
                    height={100}
                    format="CODE128"
                    displayValue={true}
                    fontOptions="bold"
                    background={config.backgroundOptions.color}
                    lineColor={config.dotsOptions.color}
                />
            ) : (
                <div ref={containerRef} className="qr-container" />
            )}
        </Card>
    );
});

QRPreview.displayName = "QRPreview";
