import React from 'react';
import { PurposeType, QRConfig } from '@/types/generator';
import { BARCODE_SUPPORTED_PURPOSES } from '@/constants/purposes';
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
    const supportsBarcode = BARCODE_SUPPORTED_PURPOSES.includes(purposeId);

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
        <div className="space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
                <h3 className="text-lg font-medium">Customize Design</h3>
                {supportsBarcode && (
                    <div className="flex items-center space-x-2">
                        <Switch
                            id="barcode-mode"
                            checked={config.isBarcode}
                            onCheckedChange={(checked) => handleUpdate({ isBarcode: checked })}
                        />
                        <Label htmlFor="barcode-mode">Barcode Mode</Label>
                    </div>
                )}
            </div>

            {config.isBarcode ? (
                <div className="p-4 bg-muted rounded-md text-sm text-muted-foreground">
                    Barcode customization is limited to basic colors. Switch off Barcode Mode for full QR design features.
                    <div className="mt-4 grid grid-cols-2 gap-4">
                        <div>
                            <Label>Bar Color</Label>
                            <div className="flex items-center space-x-2 mt-1.5">
                                <input
                                    type="color"
                                    value={config.dotsOptions.color}
                                    onChange={(e) => setConfig(prev => ({
                                        ...prev,
                                        dotsOptions: { ...prev.dotsOptions, color: e.target.value }
                                    }))}
                                    className="h-9 w-14 p-1 rounded cursor-pointer border"
                                />
                            </div>
                        </div>
                        <div>
                            <Label>Background</Label>
                            <div className="flex items-center space-x-2 mt-1.5">
                                <input
                                    type="color"
                                    value={config.backgroundOptions.color}
                                    onChange={(e) => setConfig(prev => ({
                                        ...prev,
                                        backgroundOptions: { ...prev.backgroundOptions, color: e.target.value }
                                    }))}
                                    className="h-9 w-14 p-1 rounded cursor-pointer border"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <Tabs defaultValue="colors" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="colors">Colors</TabsTrigger>
                        <TabsTrigger value="shapes">Shapes</TabsTrigger>
                        <TabsTrigger value="logo">Logo</TabsTrigger>
                    </TabsList>

                    <TabsContent value="colors" className="space-y-4 pt-4">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Dots Color</Label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={config.dotsOptions.color}
                                        onChange={(e) => setConfig(prev => ({
                                            ...prev,
                                            dotsOptions: { ...prev.dotsOptions, color: e.target.value }
                                        }))}
                                        className="h-10 w-full cursor-pointer rounded-md border"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Background</Label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={config.backgroundOptions.color}
                                        onChange={(e) => setConfig(prev => ({
                                            ...prev,
                                            backgroundOptions: { ...prev.backgroundOptions, color: e.target.value }
                                        }))}
                                        className="h-10 w-full cursor-pointer rounded-md border"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Corner Square Color</Label>
                                <input
                                    type="color"
                                    value={config.cornersSquareOptions?.color}
                                    onChange={(e) => setConfig(prev => ({
                                        ...prev,
                                        cornersSquareOptions: { ...prev.cornersSquareOptions, color: e.target.value }
                                    }))}
                                    className="h-10 w-full cursor-pointer rounded-md border"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Corner Dot Color</Label>
                                <input
                                    type="color"
                                    value={config.cornersDotOptions?.color}
                                    onChange={(e) => setConfig(prev => ({
                                        ...prev,
                                        cornersDotOptions: { ...prev.cornersDotOptions, color: e.target.value }
                                    }))}
                                    className="h-10 w-full cursor-pointer rounded-md border"
                                />
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="shapes" className="space-y-4 pt-4">
                        <div className="space-y-2">
                            <Label>Dots Style</Label>
                            <Select
                                value={config.dotsOptions.type}
                                onValueChange={(val: any) => setConfig(prev => ({
                                    ...prev,
                                    dotsOptions: { ...prev.dotsOptions, type: val }
                                }))}
                            >
                                <SelectTrigger>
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

                        <div className="space-y-2">
                            <Label>Corner Square Style</Label>
                            <Select
                                value={config.cornersSquareOptions.type}
                                onValueChange={(val: any) => setConfig(prev => ({
                                    ...prev,
                                    cornersSquareOptions: { ...prev.cornersSquareOptions, type: val }
                                }))}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="dot">Dot</SelectItem>
                                    <SelectItem value="square">Square</SelectItem>
                                    <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>Corner Dot Style</Label>
                            <Select
                                value={config.cornersDotOptions.type}
                                onValueChange={(val: any) => setConfig(prev => ({
                                    ...prev,
                                    cornersDotOptions: { ...prev.cornersDotOptions, type: val }
                                }))}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="dot">Dot</SelectItem>
                                    <SelectItem value="square">Square</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </TabsContent>

                    <TabsContent value="logo" className="space-y-4 pt-4">
                        <div className="space-y-2">
                            <Label>Upload Logo (Center Image)</Label>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                            />
                            <p className="text-xs text-muted-foreground">Recommended: Square PNG with transparent background.</p>
                        </div>

                        {config.image && (
                            <div className="mt-4">
                                <Label>Preview</Label>
                                <div className="mt-2 h-16 w-16 relative border rounded bg-white/50 flex items-center justify-center">
                                    <img src={config.image} alt="Logo preview" className="max-h-full max-w-full object-contain" />
                                    <button
                                        onClick={() => handleUpdate({ image: '' })}
                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 w-5 h-5 flex items-center justify-center text-xs"
                                    >
                                        x
                                    </button>
                                </div>
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            )}
        </div>
    );
};
