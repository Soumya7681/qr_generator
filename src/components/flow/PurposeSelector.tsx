import React from 'react';
import { PURPOSES } from '@/constants/purposes';
import { PurposeType } from '@/types/generator';
import { Card } from '@/components/ui/card';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface PurposeSelectorProps {
    onSelect: (id: PurposeType) => void;
    activeId?: PurposeType;
    variant?: 'grid' | 'compact' | 'dropdown';
}

export const PurposeSelector = ({ onSelect, activeId, variant = 'grid' }: PurposeSelectorProps) => {
    if (variant === 'dropdown') {
        const activePurpose = PURPOSES.find(p => p.id === activeId);
        const ActiveIcon = activePurpose ? (Icons as any)[activePurpose.iconName] || Icons.QrCode : Icons.QrCode;

        return (
            <Select value={activeId} onValueChange={(val) => onSelect(val as PurposeType)}>
                <SelectTrigger className="w-full h-14 rounded-2xl border-slate-200 bg-white/50 backdrop-blur-md shadow-sm font-black text-slate-900 px-6 focus:ring-indigo-500/20">
                    <SelectValue placeholder="Choose Type" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-slate-200 p-2 shadow-2xl">
                    {PURPOSES.map((purpose) => {
                        const Icon = (Icons as any)[purpose.iconName] || Icons.HelpCircle;
                        return (
                            <SelectItem 
                                key={purpose.id} 
                                value={purpose.id}
                                className="rounded-xl py-3 px-4 focus:bg-indigo-50 focus:text-indigo-600 cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600">
                                        <Icon size={16} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-black uppercase tracking-tight">{purpose.label}</span>
                                        <span className="text-[10px] text-slate-400 font-medium">{purpose.description}</span>
                                    </div>
                                </div>
                            </SelectItem>
                        );
                    })}
                </SelectContent>
            </Select>
        );
    }

    if (variant === 'compact') {
        return (
            <div className="flex flex-col gap-2 p-1">
                {PURPOSES.map((purpose) => {
                    const Icon = (Icons as any)[purpose.iconName] || Icons.HelpCircle;
                    const isActive = activeId === purpose.id;

                    return (
                        <button
                            key={purpose.id}
                            onClick={() => onSelect(purpose.id)}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 text-left group",
                                isActive 
                                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100" 
                                    : "text-slate-500 hover:bg-white hover:text-indigo-600"
                            )}
                        >
                            <div className={cn(
                                "shrink-0 p-2 rounded-xl transition-colors",
                                isActive ? "bg-white/20 text-white" : "bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600"
                            )}>
                                <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                            </div>
                            <div className="flex flex-col overflow-hidden">
                                <span className="text-xs font-black uppercase tracking-tight truncate">{purpose.label}</span>
                                {!isActive && <span className="text-[10px] font-medium opacity-50 truncate">{purpose.description}</span>}
                            </div>
                        </button>
                    );
                })}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PURPOSES.map((purpose) => {
                const Icon = (Icons as any)[purpose.iconName] || Icons.HelpCircle;

                return (
                    <div
                        key={purpose.id}
                        onClick={() => onSelect(purpose.id)}
                        className="group relative p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-500 cursor-pointer overflow-hidden"
                    >
                        {/* Decorative background element */}
                        <div className="absolute -right-8 -bottom-8 h-24 w-24 bg-slate-50 rounded-full group-hover:bg-indigo-50 group-hover:scale-150 transition-all duration-700 z-0"></div>

                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="mb-6 p-5 bg-slate-50 text-slate-400 rounded-3xl group-hover:bg-indigo-600 group-hover:text-white group-hover:rotate-6 transition-all duration-500 shadow-inner">
                                <Icon size={32} strokeWidth={1.5} />
                            </div>
                            
                            <h3 className="font-black text-xl text-slate-900 mb-2 tracking-tight group-hover:text-indigo-600 transition-colors">
                                {purpose.label}
                            </h3>
                            <p className="text-sm text-slate-400 font-medium leading-relaxed">
                                {purpose.description}
                            </p>
                        </div>

                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="h-6 w-6 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                                <Icons.Plus size={14} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
