"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Smartphone, Lock, Mail, User, ShieldCheck, Sparkles, RefreshCcw } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Logo } from '@/components/ppob/Logo';

export default function MemberSignup() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: '' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.role) {
      toast({ variant: "destructive", title: "Registration Failed", description: "Please select your partnership role." });
      return;
    }
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem('user_role', formData.role);
      toast({ title: "Account Active", description: `Welcome ${formData.name}! Your ${formData.role} terminal is now ready.` });
      router.push('/');
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <Link href="/" className="mb-10 block transition-transform hover:scale-105 active:scale-95">
        <Logo className="scale-110" />
      </Link>
      
      <Card className="w-full max-w-lg bg-card border-border rounded-[2.5rem] overflow-hidden shadow-2xl">
        <CardHeader className="text-center p-10 space-y-2 bg-primary/5">
          <div className="mx-auto w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-2">
            <Sparkles size={28} />
          </div>
          <CardTitle className="text-2xl font-black uppercase tracking-tight">Daftar Mitra Resmi</CardTitle>
          <CardDescription className="text-muted-foreground font-bold uppercase text-[9px] tracking-[0.3em]">PENDAFTARAN OPERASIONAL SEMUANYA MURAH</CardDescription>
        </CardHeader>
        <form onSubmit={handleSignup}>
          <CardContent className="space-y-6 p-10">
            <div className="space-y-2.5">
              <Label className="font-black text-[9px] uppercase tracking-widest text-muted-foreground ml-2">Nama Lengkap</Label>
              <Input placeholder="Contoh: Budi Santoso" className="h-12 rounded-xl font-bold bg-muted/50" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
               <div className="space-y-2.5">
                  <Label className="font-black text-[9px] uppercase tracking-widest text-muted-foreground ml-2">Email Operasional</Label>
                  <Input type="email" placeholder="nama@email.com" className="h-12 rounded-xl font-bold bg-muted/50" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
               </div>
               <div className="space-y-2.5">
                  <Label className="font-black text-[9px] uppercase tracking-widest text-muted-foreground ml-2">Pilih Peran</Label>
                  <Select onValueChange={(v) => setFormData({...formData, role: v})} required>
                    <SelectTrigger className="h-12 rounded-xl font-bold bg-muted/50 px-4">
                      <SelectValue placeholder="PILIH ROLE" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="RESELLER" className="font-bold py-2.5">RESELLER (MASTER)</SelectItem>
                      <SelectItem value="AFFILIATE" className="font-bold py-2.5">AFFILIATE (COMMISSION)</SelectItem>
                    </SelectContent>
                  </Select>
               </div>
            </div>
            <div className="space-y-2.5">
              <Label className="font-black text-[9px] uppercase tracking-widest text-muted-foreground ml-2">Kata Sandi Baru</Label>
              <Input type="password" placeholder="Min. 8 Karakter" className="h-12 rounded-xl font-bold bg-muted/50" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
            </div>
          </CardContent>
          <CardFooter className="p-10 pt-0 flex flex-col gap-6">
            <Button type="submit" className="w-full h-16 rounded-2xl bg-primary text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/20" disabled={loading}>
              {loading ? <RefreshCcw className="animate-spin" /> : 'AKTIFKAN AKSES SEKARANG'}
            </Button>
            <p className="text-[9px] text-muted-foreground font-bold text-center uppercase tracking-widest">
              Sudah punya akun resmi? <Link href="/login" className="text-primary hover:underline">Masuk Terminal</Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
