import { PurposeType } from '@/types/generator';
import { PURPOSES } from '@/constants/purposes';

/**
 * Constructs the final content string for the QR code based on the purpose.
 * For example, if purpose is 'instagram', it prepends 'https://instagram.com/'.
 */
export const buildLink = (purposeId: PurposeType, input: string): string => {
    const purpose = PURPOSES.find((p) => p.id === purposeId);
    if (!purpose) return input;

    if (purpose.prefix && !input.startsWith('http') && !input.startsWith(purpose.prefix)) {
        // Basic check to avoid double prefixing if user pastes full link
        if (purpose.id === 'instagram' && input.includes('instagram.com')) return input;
        if (purpose.id === 'whatsapp' && input.includes('wa.me')) return input;

        return `${purpose.prefix}${input}`;
    }

    return input;
};
