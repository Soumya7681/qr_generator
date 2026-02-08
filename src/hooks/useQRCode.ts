import { useState, useMemo } from 'react';
import { PurposeType, QRConfig } from '@/types/generator';
import { BARCODE_SUPPORTED_PURPOSES } from '@/constants/purposes';
import { buildLink } from '@/lib/buildLink';

const DEFAULT_CONFIG: QRConfig = {
    content: '',
    width: 300,
    height: 300,
    margin: 10,
    image: '',
    dotsOptions: {
        color: '#000000',
        type: 'rounded',
    },
    backgroundOptions: {
        color: '#ffffff',
    },
    cornersSquareOptions: {
        color: '#000000',
        type: 'extra-rounded',
    },
    cornersDotOptions: {
        color: '#000000',
        type: 'dot',
    },
    isBarcode: false,
};

export const useQRCode = () => {
    const [purpose, setPurpose] = useState<PurposeType | null>(null);
    const [content, setContent] = useState('');
    const [config, setConfig] = useState<QRConfig>(DEFAULT_CONFIG);
    const [step, setStep] = useState(1);

    const finalContent = useMemo(() => {
        if (!purpose) return '';
        return buildLink(purpose, content);
    }, [purpose, content]);

    const selectPurpose = (p: PurposeType) => {
        setPurpose(p);
        setStep(2);
        const supportsBarcode = BARCODE_SUPPORTED_PURPOSES.includes(p);
        setConfig(prev => ({
            ...prev,
            isBarcode: supportsBarcode && prev.isBarcode
        }));
    };

    const updateConfig = (update: Partial<QRConfig>) => {
        setConfig(prev => ({ ...prev, ...update }));
    };

    const reset = () => {
        setPurpose(null);
        setContent('');
        setStep(1);
        setConfig(DEFAULT_CONFIG);
    };

    return {
        purpose,
        content,
        setContent,
        config,
        setConfig,
        updateConfig,
        step,
        setStep,
        finalContent,
        selectPurpose,
        reset,
    };
};
