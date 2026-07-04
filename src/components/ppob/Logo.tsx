'use client';
import React from 'react';
import { Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 group", className)}>
      <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:rotate-6 transition-all duration-300">
        <Wallet size={24} />
      </div>
      <div className="flex flex-col">
        <span className="font-black text-xl tracking-tighter leading-none group-hover:text-primary transition-colors uppercase">Semuanya murah</span>
        <span className="text-[8px] font-black text-primary uppercase tracking-[0.3em] mt-1">OPERATIONAL ECOSYSTEM</span>
      </div>
    </div>
  );
}
