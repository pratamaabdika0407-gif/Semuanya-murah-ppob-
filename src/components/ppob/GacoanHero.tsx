"use client"
import { Smartphone, ShieldCheck, Zap, TrendingUp } from 'lucide-react';

export function GacoanHero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
            <TrendingUp size={12} /> Live Ops: Transaction Nodes Optimal
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground leading-[1.1] uppercase">
            TOKO PPOB <br />
            <span className="text-primary italic italic">Semuanya murah</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base font-medium leading-relaxed uppercase tracking-tight">
            Terminal Pembayaran Digital Tercepat di Indonesia. <br className="hidden md:block" />
            Integrasi Langsung VIP Gateway • Operasional 24 Jam Nonstop.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
             <div className="flex items-center gap-2 text-[9px] font-black text-muted-foreground bg-muted/50 px-4 py-2 rounded-xl border border-border">
                <ShieldCheck size={12} className="text-emerald-500" /> SECURE SSL 256-BIT
             </div>
             <div className="flex items-center gap-2 text-[9px] font-black text-muted-foreground bg-muted/50 px-4 py-2 rounded-xl border border-border">
                <Smartphone size={12} className="text-primary" /> PRODUCTION GRADE
             </div>
          </div>
        </div>
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[100px] -z-10" />
    </section>
  );
}
