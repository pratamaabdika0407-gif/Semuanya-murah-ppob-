"use client"
import React, { useState, useEffect } from 'react';
import { 
  Home, ClipboardList, User, Wallet, 
  ShieldCheck, LayoutDashboard,
  Zap, TrendingUp, Shield, Lock,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

interface BottomNavProps {
  currentView: 'HOME' | 'DASHBOARD' | 'STATUS';
  onViewChange: (view: 'HOME' | 'DASHBOARD' | 'STATUS') => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  currentRole: 'GUEST' | 'RESELLER' | 'AFFILIATE';
  onRoleChange: (role: 'GUEST' | 'RESELLER' | 'AFFILIATE') => void;
}

export function BottomNav({ 
  currentView, 
  onViewChange, 
  activeSection, 
  setActiveSection, 
  currentRole,
  onRoleChange
}: BottomNavProps) {
  const [showProfileDialog, setShowProfileDialog] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setIsAdmin(!!localStorage.getItem('admin_session'));
  }, [showProfileDialog]);

  const handleLogout = () => {
    onRoleChange('GUEST');
    onViewChange('HOME');
    localStorage.removeItem('admin_session');
    localStorage.removeItem('user_role');
    setIsAdmin(false);
    setShowProfileDialog(false);
    toast({ title: "Sesi Berakhir", description: "Anda telah keluar." });
  };

  const navItems = [
    { 
      id: 'home', 
      label: 'Beranda', 
      icon: <Home size={18} />, 
      action: () => {
        onViewChange('HOME');
        setActiveSection('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    { 
      id: 'status', 
      label: 'Status', 
      icon: <ClipboardList size={18} />, 
      action: () => {
        onViewChange('STATUS');
        setActiveSection('status');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    { 
      id: 'dashboard', 
      label: 'Panel', 
      icon: <Wallet size={18} />, 
      action: () => {
        if (isAdmin) {
          router.push('/admin/dashboard');
          setShowProfileDialog(false);
        } else if (currentRole === 'GUEST') {
          setShowProfileDialog(true);
        } else {
          onViewChange('DASHBOARD');
          setActiveSection('dashboard');
        }
      }
    },
    { 
      id: 'profile', 
      label: 'Akun', 
      icon: <User size={18} />, 
      action: () => {
        setShowProfileDialog(true);
      }
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] px-3 pb-4 md:hidden">
      <nav className="mx-auto max-w-sm h-16 bg-background/80 backdrop-blur-2xl border border-border rounded-2xl flex items-center justify-around px-4 shadow-2xl">
        {navItems.map((item) => {
          const isActive = 
            (item.id === 'home' && currentView === 'HOME') ||
            (item.id === 'status' && currentView === 'STATUS') ||
            (item.id === 'dashboard' && (currentView === 'DASHBOARD' || isAdmin)) ||
            (item.id === 'profile' && showProfileDialog);

          return (
            <button key={item.id} onClick={item.action} className="flex flex-col items-center gap-0.5">
              <div className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center transition-all",
                isActive ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-500"
              )}>
                {item.icon}
              </div>
              <span className={cn("text-[7px] font-black uppercase tracking-widest", isActive ? "text-primary" : "text-slate-500 opacity-60")}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <Dialog open={showProfileDialog} onOpenChange={setShowProfileDialog}>
        <DialogContent className="max-w-xs bg-[#0F1115] border-white/5 rounded-[2.5rem] p-6 shadow-2xl focus:outline-none overflow-hidden">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-2xl font-black uppercase tracking-tight text-center text-white italic">PUSAT MITRA</DialogTitle>
            <DialogDescription className="text-center text-slate-500 text-[9px] font-black uppercase tracking-widest mt-1 italic">
              PILIH METODE KEMITRAAN NYATA
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {!isAdmin && currentRole === 'GUEST' ? (
              <>
                {/* Affiliate Card */}
                <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/10 space-y-4 transition-all hover:bg-amber-500/10">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-500">
                        <Zap size={16} />
                      </div>
                      <span className="text-[10px] font-black text-white uppercase tracking-widest">AFFILIATE VIP</span>
                   </div>
                   <Button onClick={() => { router.push('/signup'); setShowProfileDialog(false); }} className="w-full h-12 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black uppercase text-[10px] tracking-widest shadow-xl shadow-amber-500/20">
                     DAFTAR AKUN
                   </Button>
                </div>

                {/* Reseller Card */}
                <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 space-y-4 transition-all hover:bg-primary/10">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                        <TrendingUp size={16} />
                      </div>
                      <span className="text-[10px] font-black text-white uppercase tracking-widest">RESELLER</span>
                   </div>
                   <Button onClick={() => { router.push('/signup'); setShowProfileDialog(false); }} className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20">
                     DAFTAR AKUN
                   </Button>
                </div>

                <div className="text-center py-2">
                   <button onClick={() => { router.push('/login'); setShowProfileDialog(false); }} className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] hover:text-white transition-colors">
                     SUDAH PUNYA AKUN? MASUK
                   </button>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <Button onClick={() => { router.push('/admin/login'); setShowProfileDialog(false); }} className="w-full h-14 rounded-xl bg-primary text-white font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-3 shadow-2xl shadow-primary/30">
                    <ShieldCheck size={20} /> ADMIN ACCESS
                  </Button>
                </div>
              </>
            ) : (
              <div className="space-y-4 text-center">
                <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                   <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">STATUS WORKSPACE</p>
                   <p className="text-2xl font-black text-primary uppercase italic tracking-tighter">{isAdmin ? 'ADMINISTRATOR' : currentRole}</p>
                </div>
                <Button onClick={() => { if (isAdmin) router.push('/admin/dashboard'); else onViewChange('DASHBOARD'); setShowProfileDialog(false); }} className="w-full h-14 rounded-xl bg-primary font-black uppercase text-[10px] tracking-widest text-white shadow-xl shadow-primary/20">
                  BUKA TERMINAL KONTROL
                </Button>
                <Button onClick={handleLogout} variant="ghost" className="w-full h-12 rounded-xl text-rose-500 font-black uppercase text-[9px] tracking-widest hover:bg-rose-500/10 transition-colors">
                  KELUAR DARI SISTEM
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
