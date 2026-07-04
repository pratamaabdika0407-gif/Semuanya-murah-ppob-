"use client"
import React, { useState, useEffect } from 'react';
import { 
  Menu, User, Wallet, 
  ShieldCheck, TrendingUp, LogOut, 
  LayoutDashboard, Zap, Sparkles, Home,
  RefreshCcw, ArrowRight, ClipboardList,
  UserCheck
} from 'lucide-react';
import Link from 'next/link';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/ppob/Logo';
import { ThemeToggle } from '@/components/ppob/ThemeToggle';

interface DanaHeaderProps {
  onRoleChange?: (role: 'GUEST' | 'RESELLER' | 'AFFILIATE') => void;
  onViewChange?: (view: 'HOME' | 'DASHBOARD' | 'STATUS') => void;
  currentRole: 'GUEST' | 'RESELLER' | 'AFFILIATE';
  currentView: 'HOME' | 'DASHBOARD' | 'STATUS';
}

export function DanaHeader({ onRoleChange, onViewChange, currentRole, currentView }: DanaHeaderProps) {
  const [mounted, setMounted] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    const adminSession = localStorage.getItem('admin_session');
    setIsAdmin(!!adminSession);

    // Load profile pic based on role
    const updateAvatar = () => {
      if (adminSession) {
        setProfilePic(localStorage.getItem('admin_avatar'));
      } else if (currentRole !== 'GUEST') {
        setProfilePic(localStorage.getItem(`${currentRole.toLowerCase()}_avatar`));
      } else {
        setProfilePic(null);
      }
    };

    updateAvatar();
    window.addEventListener('storage', updateAvatar);
    window.addEventListener('avatar-update', updateAvatar);
    
    return () => {
      window.removeEventListener('storage', updateAvatar);
      window.removeEventListener('avatar-update', updateAvatar);
    };
  }, [currentRole]);

  const handleLogout = () => {
    if (onRoleChange) onRoleChange('GUEST');
    if (onViewChange) onViewChange('HOME');
    localStorage.removeItem('admin_session');
    localStorage.removeItem('user_role');
    setIsAdmin(false);
    toast({
      title: "Sesi Berakhir",
      description: "Anda telah keluar dari semua akses sistem.",
    });
    router.push('/');
  };

  if (!mounted) return null;

  const defaultAvatar = isAdmin 
    ? "https://picsum.photos/seed/admin/100/100" 
    : currentRole === 'GUEST' 
      ? undefined 
      : `https://picsum.photos/seed/${currentRole}/100/100`;

  return (
    <header className="sticky top-0 z-[100] bg-background/90 backdrop-blur-2xl border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4">
          <Logo />
          {currentRole !== 'GUEST' && (
            <div className="hidden sm:flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-lg border border-primary/20">
               <UserCheck size={10} className="text-primary" />
               <span className="text-[8px] font-black text-primary uppercase tracking-widest">{currentRole} ACTIVE</span>
            </div>
          )}
        </Link>

        <nav className="hidden xl:flex items-center gap-8 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">
          <button onClick={() => onViewChange?.('HOME')} className={cn("hover:text-foreground transition-all", currentView === 'HOME' && "text-foreground")}>Beranda</button>
          <button onClick={() => onViewChange?.('STATUS')} className={cn("hover:text-foreground transition-all", currentView === 'STATUS' && "text-foreground")}>Cek Status</button>
          <Link href={isAdmin ? "/admin/dashboard" : "/admin/login"} className="flex items-center gap-2 text-primary hover:text-foreground transition-all">
            <ShieldCheck size={14} /> {isAdmin ? "ADMIN CONTROL" : "LOGIN ADMIN"}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <button className="outline-none group">
                <div className={cn(
                  "p-0.5 rounded-full transition-all duration-300 group-hover:scale-105",
                  isAdmin ? "bg-emerald-500" : currentRole === 'GUEST' ? "bg-muted" : "bg-primary"
                )}>
                  <Avatar className="w-9 h-9 border-2 border-background">
                    <AvatarImage src={profilePic || defaultAvatar} className="object-cover" />
                    <AvatarFallback className="bg-muted text-foreground font-black"><User size={18}/></AvatarFallback>
                  </Avatar>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 bg-background border-border text-foreground rounded-2xl shadow-2xl p-2 mt-2" align="end">
              <DropdownMenuLabel className="px-4 py-3 text-center">
                <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">SESI AKTIF</span>
                <p className="text-sm font-black uppercase tracking-tighter mt-1">{isAdmin ? 'SYSTEM ADMIN' : currentRole === 'GUEST' ? 'VISITOR' : currentRole}</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border mx-2" />
              
              {isAdmin && (
                <DropdownMenuItem onSelect={() => router.push('/admin/dashboard')} className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck size={16} /><span className="font-black text-[9px] uppercase tracking-widest">ADMIN TERMINAL</span>
                </DropdownMenuItem>
              )}
              
              {!isAdmin && currentRole === 'GUEST' ? (
                <div className="p-1 space-y-1">
                  <DropdownMenuItem onSelect={() => router.push('/login')} className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-primary/10">
                    <User size={16} className="text-primary"/><span className="font-black text-[9px] uppercase tracking-widest">MASUK MITRA</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => router.push('/signup')} className="flex items-center gap-3 p-3 rounded-xl cursor-pointer bg-primary text-white hover:bg-primary/90">
                    <TrendingUp size={16} /><span className="font-black text-[9px] uppercase tracking-widest">DAFTAR AKUN</span>
                  </DropdownMenuItem>
                </div>
              ) : !isAdmin ? (
                <DropdownMenuItem onSelect={() => onViewChange?.('DASHBOARD')} className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-primary/10">
                  <LayoutDashboard size={16} className="text-primary"/><span className="font-black text-[9px] uppercase tracking-widest">BUKA PANEL</span>
                </DropdownMenuItem>
              ) : null}

              <DropdownMenuSeparator className="bg-border mx-2" />
              {(currentRole !== 'GUEST' || isAdmin) && (
                <DropdownMenuItem onSelect={handleLogout} className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-rose-500/10 text-rose-500">
                  <LogOut size={16} /><span className="font-black text-[9px] uppercase tracking-widest">KELUAR SESI</span>
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" className="md:hidden w-10 h-10 rounded-xl bg-muted border border-border">
            <Menu size={20} />
          </Button>
        </div>
      </div>
    </header>
  );
}