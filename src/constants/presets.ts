import { QRConfig, PurposeType } from '@/types/generator';

export interface QRPreset {
    id: string;
    name: string;
    description: string;
    config: Partial<QRConfig>;
    category?: PurposeType[]; // Optional: restrict or suggest for certain purposes
}

export const DESIGN_PRESETS: QRPreset[] = [
    {
        id: 'professional-dark',
        name: 'Professional Dark',
        description: 'Clean, high-contrast corporate style.',
        config: {
            dotsOptions: { color: '#0f172a', type: 'rounded' },
            cornersSquareOptions: { color: '#0f172a', type: 'extra-rounded' },
            cornersDotOptions: { color: '#0f172a', type: 'dot' },
        }
    },
    {
        id: 'modern-indigo',
        name: 'Modern Indigo',
        description: 'Vibrant indigo with smooth rounded edges.',
        config: {
            dotsOptions: { color: '#4f46e5', type: 'classy-rounded' },
            cornersSquareOptions: { color: '#4f46e5', type: 'extra-rounded' },
            cornersDotOptions: { color: '#4f46e5', type: 'dot' },
        },
        category: ['website', 'custom_text']
    },
    {
        id: 'social-sunset',
        name: 'Social Sunset',
        description: 'Playful purple and pink tones.',
        config: {
            dotsOptions: { color: '#8b5cf6', type: 'dots' },
            cornersSquareOptions: { color: '#d946ef', type: 'extra-rounded' },
            cornersDotOptions: { color: '#d946ef', type: 'dot' },
        },
        category: ['instagram', 'whatsapp']
    },
    {
        id: 'eco-green',
        name: 'Eco Nature',
        description: 'Friendly green tones for sustainable brands.',
        config: {
            dotsOptions: { color: '#16a34a', type: 'rounded' },
            cornersSquareOptions: { color: '#16a34a', type: 'extra-rounded' },
            cornersDotOptions: { color: '#16a34a', type: 'dot' },
        }
    },
    {
        id: 'minimalist-gray',
        name: 'Minimalist Gray',
        description: 'Subtle and sophisticated gray design.',
        config: {
            dotsOptions: { color: '#64748b', type: 'classy' },
            cornersSquareOptions: { color: '#334155', type: 'square' },
            cornersDotOptions: { color: '#334155', type: 'square' },
        }
    },
    {
        id: 'wifi-blue',
        name: 'Secure Network',
        description: 'Trusted blue for safe connections.',
        config: {
            dotsOptions: { color: '#2563eb', type: 'rounded' },
            cornersSquareOptions: { color: '#1e40af', type: 'extra-rounded' },
            cornersDotOptions: { color: '#1e40af', type: 'dot' },
        },
        category: ['wifi']
    }
];
