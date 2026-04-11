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
        <div className="space-y-6 animate-in slide-in-from-right-8 fade-in duration-500">
            <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></div>
                <Label className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">{purpose.fieldLabel}</Label>
            </div>

            {purpose.prefix && (
                <div className="text-[10px] font-black bg-indigo-50 px-3 py-1 rounded-full text-indigo-600 w-fit uppercase tracking-tighter">
                    Auto-Prefix: {purpose.prefix}
                </div>
            )}

            <div className="relative group">
                <div className="absolute inset-0 bg-indigo-600/5 rounded-[1.2rem] blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
                <div className="relative">
                    <Input
                        placeholder={purpose.placeholder}
                        value={value}
                        onChange={onChange}
                        autoFocus
                        className="h-16 text-lg px-14 rounded-[1.2rem] border-slate-200 bg-white font-medium focus-visible:ring-indigo-600/20 focus-visible:border-indigo-600 transition-all"
                    />
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                        <Link2 size={22} strokeWidth={2.5} />
                    </div>
                </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
                <div className="h-1.5 w-1.5 rounded-full bg-slate-300"></div>
                <p className="text-xs text-slate-500 font-medium">
                    The {purpose.label} details will be encoded directly into your vector QR code.
                </p>
            </div>
        </div>
    );
};
