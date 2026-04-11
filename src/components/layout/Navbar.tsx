'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Home, PlusCircle, Github, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.png';
import { useState } from 'react';

const navItems = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Generate', href: '/generate', icon: PlusCircle },
];

export function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-90">
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-indigo-50 bg-white p-1 shadow-sm">
              <Image 
                src={logo} 
                alt="QrNestGen Logo" 
                width={36} 
                height={36} 
                className="h-9 w-9 object-contain"
              />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              QrNest<span className="text-indigo-600">Gen</span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:gap-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors hover:text-indigo-600",
                  isActive ? "text-indigo-600" : "text-gray-600"
                )}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Link 
            href="https://github.com" 
            target="_blank" 
            rel="noreferrer"
            className="hidden sm:block text-gray-600 hover:text-indigo-600 transition-colors"
          >
            <Github size={20} />
          </Link>
          <Button asChild className="hidden sm:inline-flex bg-indigo-600 hover:bg-indigo-700">
            <Link href="/generate">Start Generating</Link>
          </Button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="p-2 md:hidden text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white animate-in slide-in-from-top-4 duration-300">
          <div className="container mx-auto px-4 py-6 space-y-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-4 p-3 rounded-xl font-bold transition-all",
                    isActive ? "bg-indigo-50 text-indigo-600" : "text-slate-600 hover:bg-slate-50"
                  )}
                >
                  <Icon size={22} className={cn(isActive ? "text-indigo-600" : "text-slate-400")} />
                  {item.name}
                </Link>
              );
            })}
            <div className="pt-4 flex flex-col gap-3">
               <Button asChild className="w-full h-12 rounded-xl bg-indigo-600 font-bold">
                  <Link href="/generate" onClick={() => setIsMenuOpen(false)}>Start Generating</Link>
               </Button>
               <Link 
                href="https://github.com" 
                className="flex items-center justify-center gap-2 p-3 text-slate-500 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                <Github size={18} /> View Source
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
