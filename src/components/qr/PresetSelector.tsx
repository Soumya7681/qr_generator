'use client';

import React from 'react';
import { DESIGN_PRESETS, QRPreset } from '@/constants/presets';
import { QRConfig, PurposeType } from '@/types/generator';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface PresetSelectorProps {
    onSelect: (config: Partial<QRConfig>) => void;
    currentConfig: QRConfig;
    activePurpose: PurposeType | null;
}

export function PresetSelector({ onSelect, currentConfig, activePurpose }: PresetSelectorProps) {
    // Unique list of presets: Prioritize suggested ones if activePurpose exists
    const finalPresets = React.useMemo(() => {
        const suggested = DESIGN_PRESETS.filter(p => activePurpose && p.category?.includes(activePurpose));
        const others = DESIGN_PRESETS.filter(p => !activePurpose || !p.category?.includes(activePurpose));
        
        // Combine and ensure uniqueness by ID
        const combined = [...suggested, ...others];
        const uniqueIds = new Set();
        return combined.filter(p => {
            if (uniqueIds.has(p.id)) return false;
            uniqueIds.add(p.id);
            return true;
        });
    }, [activePurpose]);

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Design Presets</h3>
                    {activePurpose && (
                        <span className="text-[8px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full uppercase tracking-tighter shadow-sm border border-indigo-100/50">
                            Suggested for {activePurpose.replace('_', ' ')}
                        </span>
                    )}
                </div>
                <span className="text-[9px] text-slate-400 font-medium italic">Scroll for more →</span>
            </div>
            
            {/* Horizontal Scrollable Ribbon */}
            <div className="relative group">
                <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar scroll-smooth snap-x">
                    {finalPresets.map((preset) => {
                        const isActive = checkPresetMatch(currentConfig, preset.config);
                        const isSuggested = activePurpose && preset.category?.includes(activePurpose);
                        
                        return (
                            <button
                                key={preset.id}
                                onClick={() => onSelect(preset.config)}
                                className={cn(
                                    "relative shrink-0 w-44 snap-start flex flex-col p-4 rounded-3xl border transition-all text-left",

                                    isActive 
                                        ? "border-indigo-600 bg-white shadow-xl shadow-indigo-100/50" 
                                        : "border-slate-100 bg-white hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-100/50"
                                )}
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <div className="relative h-10 w-10 flex items-center justify-center rounded-2xl overflow-hidden shadow-inner border border-slate-50">
                                        <div 
                                            className="absolute inset-0"
                                            style={{ backgroundColor: preset.config.dotsOptions?.color || '#000' }}
                                        />
                                        <div className="absolute inset-1 bg-white/20 backdrop-blur-[2px] rounded-xl flex items-center justify-center uppercase font-black text-[8px] text-white tracking-widest">
                                            {preset.id.split('-')[0]}
                                        </div>
                                    </div>
                                    {isActive && (
                                        <div className="h-6 w-6 rounded-full bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                                            <Check size={14} strokeWidth={3} />
                                        </div>
                                    )}
                                    {!isActive && isSuggested && (
                                        <div className="h-2 w-2 rounded-full bg-indigo-400 animate-pulse" />
                                    )}
                                </div>
                                <span className={cn(
                                    "text-[11px] font-black uppercase tracking-tight mb-0.5",
                                    isActive ? "text-slate-900" : "text-slate-700"
                                )}>
                                    {preset.name}
                                </span>
                                <span className="text-[9px] text-slate-400 font-medium leading-tight">
                                    {preset.description}
                                </span>
                            </button>
                        );
                    })}
                </div>
                
                {/* Edge Fades for scroll indication */}
                <div className="absolute left-0 top-0 bottom-4 w-8 bg-linear-to-r from-slate-50 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute right-0 top-0 bottom-4 w-8 bg-linear-to-l from-slate-50 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
        </div>
    );
}


// Simple check if the current config matches a preset
function checkPresetMatch(current: QRConfig, preset: Partial<QRConfig>): boolean {
    if (!preset.dotsOptions?.color) return false;
    return current.dotsOptions.color === preset.dotsOptions.color && 
           current.dotsOptions.type === preset.dotsOptions.type;
}
