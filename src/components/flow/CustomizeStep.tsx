import React from 'react';
import { PurposeType, QRConfig } from '@/types/generator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";

interface CustomizeStepProps {
    config: QRConfig;
    setConfig: React.Dispatch<React.SetStateAction<QRConfig>>;
    purposeId: PurposeType;
}

export const CustomizeStep = ({ config, setConfig, purposeId }: CustomizeStepProps) => {
    const handleUpdate = (updates: Partial<QRConfig>) => {
        setConfig(prev => ({ ...prev, ...updates }));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                handleUpdate({ image: e.target?.result as string });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-8 animate-in slide-in-from-right-8 fade-in duration-500 delay-100">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-purple-600 animate-pulse"></div>
                    <Label className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">Design Controls</Label>
                </div>
            </div>

            <Tabs defaultValue="colors" className="w-full">
                <TabsList className="grid w-full grid-cols-3 h-14 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/50">
                    <TabsTrigger value="colors" className="rounded-xl font-bold uppercase text-[10px] tracking-widest data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-indigo-600">Colors</TabsTrigger>
                    <TabsTrigger value="shapes" className="rounded-xl font-bold uppercase text-[10px] tracking-widest data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-indigo-600">Shapes</TabsTrigger>
                    <TabsTrigger value="logo" className="rounded-xl font-bold uppercase text-[10px] tracking-widest data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-indigo-600">Assets</TabsTrigger>
                </TabsList>

                <TabsContent value="colors" className="space-y-6 pt-8 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-3">
                            <Label className="text-xs font-black text-slate-500 uppercase tracking-widest">Dots Color</Label>
                            <div className="h-12 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner group/color relative">
                                <input
                                    type="color"
                                    value={config.dotsOptions.color}
                                    onChange={(e) => setConfig(prev => ({
                                        ...prev,
                                        dotsOptions: { ...prev.dotsOptions, color: e.target.value }
                                    }))}
                                    className="absolute inset-[-4px] h-[calc(100%+8px)] w-[calc(100%+8px)] cursor-pointer"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Label className="text-xs font-black text-slate-500 uppercase tracking-widest">Background</Label>
                            <div className="h-12 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner group/color relative">
                                <input
                                    type="color"
                                    value={config.backgroundOptions.color}
                                    onChange={(e) => setConfig(prev => ({
                                        ...prev,
                                        backgroundOptions: { ...prev.backgroundOptions, color: e.target.value }
                                    }))}
                                    className="absolute inset-[-4px] h-[calc(100%+8px)] w-[calc(100%+8px)] cursor-pointer"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Label className="text-xs font-black text-slate-500 uppercase tracking-widest">Corner Square</Label>
                            <div className="h-12 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner group/color relative">
                                <input
                                    type="color"
                                    value={config.cornersSquareOptions?.color}
                                    onChange={(e) => setConfig(prev => ({
                                        ...prev,
                                        cornersSquareOptions: { ...prev.cornersSquareOptions, color: e.target.value }
                                    }))}
                                    className="absolute inset-[-4px] h-[calc(100%+8px)] w-[calc(100%+8px)] cursor-pointer"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Label className="text-xs font-black text-slate-500 uppercase tracking-widest">Corner Dot</Label>
                            <div className="h-12 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner group/color relative">
                                <input
                                    type="color"
                                    value={config.cornersDotOptions?.color}
                                    onChange={(e) => setConfig(prev => ({
                                        ...prev,
                                        cornersDotOptions: { ...prev.cornersDotOptions, color: e.target.value }
                                    }))}
                                    className="absolute inset-[-4px] h-[calc(100%+8px)] w-[calc(100%+8px)] cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="shapes" className="space-y-6 pt-8 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="grid grid-cols-1 gap-6">
                        <div className="space-y-3">
                            <Label className="text-xs font-black text-slate-500 uppercase tracking-widest">Dots Geometry</Label>
                            <Select
                                value={config.dotsOptions.type}
                                onValueChange={(val: any) => setConfig(prev => ({
                                    ...prev,
                                    dotsOptions: { ...prev.dotsOptions, type: val }
                                }))}
                            >
                                <SelectTrigger className="h-12 rounded-2xl border-slate-200 font-bold text-slate-900">
                                    <SelectValue placeholder="Select style" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="rounded">Rounded</SelectItem>
                                    <SelectItem value="dots">Dots</SelectItem>
                                    <SelectItem value="classy">Classy</SelectItem>
                                    <SelectItem value="classy-rounded">Classy Rounded</SelectItem>
                                    <SelectItem value="square">Square</SelectItem>
                                    <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <Label className="text-xs font-black text-slate-500 uppercase tracking-widest">Sq. Corners</Label>
                                <Select
                                    value={config.cornersSquareOptions.type}
                                    onValueChange={(val: any) => setConfig(prev => ({
                                        ...prev,
                                        cornersSquareOptions: { ...prev.cornersSquareOptions, type: val }
                                    }))}
                                >
                                    <SelectTrigger className="h-12 rounded-2xl border-slate-200 font-bold text-slate-900">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="dot">Dot</SelectItem>
                                        <SelectItem value="square">Square</SelectItem>
                                        <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-3">
                                <Label className="text-xs font-black text-slate-500 uppercase tracking-widest">Dot Corners</Label>
                                <Select
                                    value={config.cornersDotOptions.type}
                                    onValueChange={(val: any) => setConfig(prev => ({
                                        ...prev,
                                        cornersDotOptions: { ...prev.cornersDotOptions, type: val }
                                    }))}
                                >
                                    <SelectTrigger className="h-12 rounded-2xl border-slate-200 font-bold text-slate-900">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="dot">Dot</SelectItem>
                                        <SelectItem value="square">Square</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="logo" className="space-y-6 pt-8 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="space-y-4">
                        <Label className="text-xs font-black text-slate-500 uppercase tracking-widest">Brand Mark (Overlay)</Label>
                        <div className="relative group/upload">
                            <div className="absolute inset-0 bg-indigo-600/5 rounded-2xl blur opacity-0 group-hover/upload:opacity-100 transition-opacity"></div>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="relative h-14 rounded-2xl border-dashed border-slate-200 bg-slate-50/50 flex items-center px-6 transition-all group-hover/upload:border-indigo-600 group-hover/upload:bg-white cursor-pointer"
                            />
                        </div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Recommend: Transparent Square PNG</p>
                    </div>

                    {config.image && (
                        <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="h-14 w-14 bg-white rounded-2xl shadow-sm border border-slate-100 p-2 flex items-center justify-center relative group/remov">
                                    <img src={config.image} alt="Logo preview" className="max-h-full max-w-full object-contain" />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-slate-900 uppercase">Logo Loaded</p>
                                    <p className="text-[10px] text-slate-500 font-medium">Ready for rendering</p>
                                </div>
                            </div>
                            <button
                                onClick={() => handleUpdate({ image: '' })}
                                className="h-10 px-4 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs font-black hover:border-red-200 hover:text-red-600 transition-all shadow-sm"
                            >
                                Remove
                            </button>
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
};
