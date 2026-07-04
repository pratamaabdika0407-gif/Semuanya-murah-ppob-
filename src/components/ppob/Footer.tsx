export function Footer() {
  return (
    <footer className="bg-zinc-950 text-slate-500 py-12 border-t border-white/5">
      <div className="container mx-auto px-4 text-center space-y-6">
        <p className="text-[9px] font-black uppercase tracking-[0.5em]">TERKONEKSI DENGAN VIP RESELLER SECURE GATEWAY</p>
        <div className="flex justify-center gap-8">
          <span className="text-[10px] font-bold hover:text-white cursor-pointer transition-colors uppercase tracking-widest">SYARAT & KETENTUAN</span>
          <span className="text-[10px] font-bold hover:text-white cursor-pointer transition-colors uppercase tracking-widest">KEBIJAKAN PRIVASI</span>
          <span className="text-[10px] font-bold hover:text-white cursor-pointer transition-colors uppercase tracking-widest">HUBUNGI KAMI</span>
        </div>
        <p className="text-[9px] font-bold opacity-30 italic">© 2025 Semuanya murah PPOB. ALL RIGHTS RESERVED. SECURE PRODUCTION ENVIRONMENT.</p>
      </div>
    </footer>
  );
}
