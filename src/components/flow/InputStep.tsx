import React from 'react';
import { PurposeType } from '@/types/generator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PURPOSES } from '@/constants/purposes';
import { Link2 } from 'lucide-react';

interface InputStepProps {
    purposeId: PurposeType;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const InputStep = ({ purposeId, value, onChange }: InputStepProps) => {
    const purpose = PURPOSES.find(p => p.id === purposeId);
    if (!purpose) return null;

    return (
        <div className="space-y-4 animate-in slide-in-from-right-4 fade-in duration-300">
            <div className="flex items-center space-x-2 text-blue-600 mb-2">
                <Label className="text-lg font-medium">{purpose.fieldLabel}</Label>
            </div>

            {purpose.prefix && (
                <div className="text-xs font-mono bg-blue-50 px-2 py-1 rounded text-blue-800 w-fit mb-2">
                    Prefix: {purpose.prefix}
                </div>
            )}

            <div className="relative">
                <Input
                    placeholder={purpose.placeholder}
                    value={value}
                    onChange={onChange}
                    autoFocus
                    className="text-lg py-6 pl-10"
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    <Link2 size={18} />
                </div>
            </div>

            <p className="text-sm text-muted-foreground mt-2">
                Enter the details for your {purpose.label}. The preview will update automatically.
            </p>
        </div>
    );
};
