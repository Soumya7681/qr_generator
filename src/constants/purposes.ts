import { Purpose } from '@/types/generator';

export const PURPOSES: Purpose[] = [
    {
        id: 'website',
        label: 'Website URL',
        description: 'Link to any website or page',
        iconName: 'Link',
        placeholder: 'https://example.com',
        fieldLabel: 'Enter Website URL',
    },
    {
        id: 'instagram',
        label: 'Instagram',
        description: 'Follow your profile',
        iconName: 'Instagram',
        placeholder: 'username',
        fieldLabel: 'Instagram Username',
        prefix: 'https://instagram.com/',
    },
    {
        id: 'whatsapp',
        label: 'WhatsApp',
        description: 'Start a chat immediately',
        iconName: 'MessageCircle',
        placeholder: '+1234567890',
        fieldLabel: 'Phone Number (with country code)',
        prefix: 'https://wa.me/',
    },
    {
        id: 'google_review',
        label: 'Google Review',
        description: 'Get more customer reviews',
        iconName: 'Star',
        placeholder: 'https://g.page/r/.../review',
        fieldLabel: 'Google Review Link',
    },
    {
        id: 'wifi',
        label: 'Wi-Fi Access',
        description: 'Connect to Wi-Fi instantly',
        iconName: 'Wifi',
        placeholder: 'SSID,Password,Encryption', // Simplified for now, usually needs multiple fields
        fieldLabel: 'Wi-Fi Name (SSID)',
    },
    {
        id: 'custom_text',
        label: 'Custom Text',
        description: 'Plain text or data',
        iconName: 'Type',
        placeholder: 'Any text here...',
        fieldLabel: 'Enter Text',
    },
];

export const BARCODE_SUPPORTED_PURPOSES: Purpose['id'][] = ['custom_text', 'website'];
