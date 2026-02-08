import React from 'react';
import { PURPOSES } from '@/constants/purposes';
import { PurposeType } from '@/types/generator';
import { Card } from '@/components/ui/card';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';

interface PurposeSelectorProps {
    onSelect: (id: PurposeType) => void;
}

export const PurposeSelector = ({ onSelect }: PurposeSelectorProps) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PURPOSES.map((purpose) => {
                const Icon = (Icons as any)[purpose.iconName] || Icons.HelpCircle;

                return (
                    <Card
                        key={purpose.id}
                        onClick={() => onSelect(purpose.id)}
                        className="p-6 flex flex-col items-center text-center space-y-4 hover:scale-[1.02] transition-transform cursor-pointer hover:border-blue-400 hover:shadow-md hover:ring-2 hover:ring-blue-100"
                    >
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
                            <Icon size={32} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg text-gray-900">{purpose.label}</h3>
                            <p className="text-sm text-gray-500 mt-1">{purpose.description}</p>
                        </div>
                    </Card>
                );
            })}
        </div>
    );
};
