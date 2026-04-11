'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { QRPreview } from '@/components/qr/QRPreview';
import { QRConfig } from '@/types/generator';
import logo from '@/assets/logo.png';
import { CheckCircle2, Palette, Sparkles, Shield, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

const THEMES = [
  {
    id: 'minimal',
    name: 'Minimal',
    config: {
      content: 'https://qrnestgen.vercel.app',
      width: 300,
      height: 300,
      margin: 10,
      dotsOptions: { type: 'rounded', color: '#0f172a' },
      cornersSquareOptions: { type: 'extra-rounded', color: '#0f172a' },
      cornersDotOptions: { type: 'dot', color: '#0f172a' },
      backgroundOptions: { color: '#ffffff' },
    }
  },
  {
    id: 'indigo',
    name: 'Indigo',
    config: {
      content: 'https://qrnestgen.vercel.app',
      width: 300,
      height: 300,
      margin: 10,
      dotsOptions: { type: 'dots', color: '#4f46e5' },
      cornersSquareOptions: { type: 'dot', color: '#4f46e5' },
      cornersDotOptions: { type: 'dot', color: '#4f46e5' },
      backgroundOptions: { color: '#ffffff' },
    }
  },
  {
    id: 'playful',
    name: 'Playful',
    config: {
      content: 'https://qrnestgen.vercel.app',
      width: 300,
      height: 300,
      margin: 10,
      dotsOptions: { type: 'classy', color: '#db2777' },
      cornersSquareOptions: { type: 'extra-rounded', color: '#db2777' },
      cornersDotOptions: { type: 'dot', color: '#db2777' },
      backgroundOptions: { color: '#ffffff' },
    }
  },
  {
    id: 'corporate',
    name: 'Corporate',
    config: {
      content: 'https://qrnestgen.vercel.app',
      width: 300,
      height: 300,
      margin: 10,
      dotsOptions: { type: 'square', color: '#1e293b' },
      cornersSquareOptions: { type: 'square', color: '#1e293b' },
      cornersDotOptions: { type: 'square', color: '#1e293b' },
      backgroundOptions: { color: '#f8fafc' },
    }
  }
];

export function InteractiveWorkspace() {
  const [activeTheme, setActiveTheme] = useState(THEMES[1]);

  return (
    <div className="relative group w-full">
      {/* Outer Glow */}
      <div className="absolute -inset-1 bg-linear-to-r from-indigo-500 to-purple-600 rounded-[2rem] md:rounded-[2.5rem] blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

      <div className="relative aspect-square sm:aspect-video bg-white/70 backdrop-blur-2xl rounded-[1.5rem] md:rounded-[2rem] shadow-2xl border border-white/50 p-1 md:p-2 overflow-hidden">
        <div className="w-full h-full bg-slate-50/50 rounded-[1.3rem] md:rounded-[1.8rem] border border-slate-200/50 flex flex-col overflow-hidden">
          {/* Mock Browser Header */}
          <div className="h-8 md:h-10 border-b border-slate-200 bg-white/50 flex items-center px-4 gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
            </div>
            <div className="flex-1 max-w-sm mx-auto h-5 md:h-6 bg-slate-100 rounded-md border border-slate-200 flex items-center px-3">
              <div className="w-full h-1.5 bg-slate-300/50 rounded-full"></div>
            </div>
          </div>

          {/* Mock Dashboard Content */}
          <div className="flex-1 flex gap-4 p-3 md:p-4 overflow-hidden">
            {/* Sidebar: Theme Selector (Desktop Only) */}
            <div className="w-48 hidden md:flex flex-col gap-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-1">Presets</span>
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setActiveTheme(theme)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all border text-left group/btn",
                    activeTheme.id === theme.id
                      ? "bg-white border-indigo-200 text-indigo-600 shadow-sm"
                      : "bg-transparent border-transparent text-slate-500 hover:bg-slate-200/50"
                  )}
                >
                  <div className={cn(
                    "w-2 h-2 rounded-full transition-all",
                    activeTheme.id === theme.id ? "bg-indigo-600 scale-125" : "bg-slate-300"
                  )} />
                  <span className="text-xs font-bold">{theme.name}</span>
                </button>
              ))}
            </div>

            {/* Canvas Area with Live QR */}
            <div className="flex-1 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] bg-size-[200%_auto] opacity-50"></div>

              <div className="relative flex flex-col items-center gap-4 md:gap-6 z-10 transition-all duration-500 transform hover:scale-105 w-full max-w-[180px] sm:max-w-[240px] md:max-w-[280px]">
                <div className="aspect-square w-full bg-white rounded-2xl md:rounded-3xl flex items-center justify-center p-2 shadow-2xl border border-indigo-50 relative group/qr overflow-hidden">
                  <QRPreview
                    content="https://qrnestgen.vercel.app"
                    config={activeTheme.config as QRConfig}
                    id="landing-page-demo-qr"
                  />

                  {/* Floating Logo overlay center (Mock) */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="h-6 w-6 md:h-10 md:w-10 bg-white rounded-lg p-0.5 md:p-1 shadow-md border border-slate-100">
                      <Image src={logo} alt="Logo" className="w-full h-full object-contain" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1.5 md:gap-2">
                  <div className="h-3 md:h-4 w-24 md:w-32 bg-slate-900 rounded-full animate-pulse"></div>
                  <div className="h-1.5 md:h-2 w-16 md:w-24 bg-slate-400 rounded-full opacity-50"></div>
                </div>
              </div>

              {/* Mobile Theme Toggle (Floating) */}
              <div className="absolute bottom-2 left-2 right-2 flex md:hidden gap-1 p-1 bg-white/90 backdrop-blur shadow-lg rounded-xl border">
                {THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setActiveTheme(theme)}
                    className={cn(
                      "flex-1 py-2 text-[10px] font-black uppercase tracking-tighter rounded-lg transition-all",
                      activeTheme.id === theme.id ? "bg-indigo-600 text-white" : "text-slate-400"
                    )}
                  >
                    {theme.name.substring(0, 1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Toolbar: Customization Visuals (Desktop Only) */}
            <div className="w-56 hidden lg:flex flex-col gap-4">
              <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col gap-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Config</span>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded bg-indigo-100 flex items-center justify-center text-indigo-600"><Zap size={12} /></div>
                      <span className="text-[10px] font-bold text-slate-700">Dot Style</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 lowercase">{activeTheme.config.dotsOptions.type}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded bg-purple-100 flex items-center justify-center text-purple-600"><Palette size={12} /></div>
                      <span className="text-[10px] font-bold text-slate-700">Theme Color</span>
                    </div>
                    <div className="w-3 h-3 rounded shadow-sm" style={{ backgroundColor: activeTheme.config.dotsOptions.color }}></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded bg-green-100 flex items-center justify-center text-green-600"><Shield size={12} /></div>
                      <span className="text-[10px] font-bold text-slate-700">Privacy</span>
                    </div>
                    <span className="text-[10px] font-bold text-green-600">Local Only</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="h-8 w-full bg-indigo-600 rounded-lg flex items-center justify-center text-white text-[10px] font-black uppercase tracking-tighter">
                    Generate Yours
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating UI Badges (Desktop Only) */}
      <div className="absolute -right-12 top-1/4 h-28 w-56 bg-white/90 backdrop-blur-md rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/50 p-5 hidden xl:flex items-center gap-4 animate-float -rotate-2 hover:rotate-0 transition-all duration-500 z-20">
        <div className="h-12 w-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 shadow-inner">
          <CheckCircle2 size={28} />
        </div>
        <div>
          <p className="text-sm font-black text-slate-900 leading-tight">Pixel Perfect</p>
          <p className="text-[11px] font-bold text-slate-500">SVG Export Ready</p>
        </div>
      </div>

      <div className="absolute -left-16 bottom-1/4 h-28 w-56 bg-white/90 backdrop-blur-md rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/50 p-5 hidden xl:flex items-center gap-4 animate-float delay-500 rotate-2 hover:rotate-0 transition-all duration-500 z-20">
        <div className="h-12 w-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 shadow-inner">
          <Palette size={28} />
        </div>
        <div>
          <p className="text-sm font-black text-slate-900 leading-tight">Custom Branding</p>
          <p className="text-[11px] font-bold text-slate-500">Logo Integration</p>
        </div>
      </div>
    </div>
  );
}
