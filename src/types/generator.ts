import { Options } from 'qr-code-styling';

export type PurposeType = 'instagram' | 'website' | 'whatsapp' | 'google_review' | 'wifi' | 'custom_text';

export interface Purpose {
  id: PurposeType;
  label: string;
  description: string;
  iconName: string; // Lucide icon name
  placeholder: string;
  fieldLabel: string;
  prefix?: string;
}

// Reuse qr-code-styling types where possible or mirror them
export interface QRConfig {
  content: string;
  width: number;
  height: number;
  image?: string;
  margin: number;

  // Colors
  dotsOptions: {
    color: string;
    type: 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'square' | 'extra-rounded';
  };
  backgroundOptions: {
    color: string;
  };
  cornersSquareOptions: {
    color: string;
    type: 'dot' | 'square' | 'extra-rounded'; // simplified types for UI
  };
  cornersDotOptions: {
    color: string;
    type: 'dot' | 'square';
  };

  isBarcode: boolean; // Keep for legacy/switching support
}

export interface GeneratorState {
  step: number;
  purpose: PurposeType | null;
  config: QRConfig;
}
