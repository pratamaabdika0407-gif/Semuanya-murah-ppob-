"use client"
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Smartphone, Lock, Mail, AlertCircle, ArrowRight, RefreshCcw } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Logo } from '@/components/ppob/Logo';
import { ThemeToggle } from '@/components/ppob/ThemeToggle';

export default function MemberLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem('user_role', email.includes('reseller') ? 'RESELLER' : 'AFFILIATE');
      toast({ title: "Login Successful", description: "Authorized access granted to your workspace." });
      router.push('/');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="absolute top-8 right-8"><ThemeToggle /></div>
      <Link href="/" className="mb-10 transition-transform hover:scale-105"><Logo className="scale-110" /></Link>
      <Card className="w-full max-w-md bg-card border-border rounded-[2.5rem] overflow-hidden shadow-2xl">
        <CardHeader className="text-center p-10 space-y-2 bg-primary/5">
          <CardTitle className="text-2xl font-black uppercase tracking-tight">Login Mitra</CardTitle>
          <CardDescription className="text-muted-foreground font-bold uppercase text-[9px] tracking-[0.3em]">SECURE PARTNER TERMINAL ACCESS</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-6 p-10">
            <div className="space-y-2.5">
              <Label className="font-black text-[9px] uppercase tracking-widest text-muted-foreground ml-2">Registered Email</Label>
              <Input type="email" placeholder="nama@email.com" className="h-12 rounded-xl font-bold bg-muted/50" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-2.5">
              <div className="flex justify-between items-center ml-2">
                <Label className="font-black text-[9px] uppercase tracking-widest text-muted-foreground">Secret Password</Label>
                <Link href="/forgot-password" size="sm" className="text-[9px] font-black text-primary uppercase hover:underline">Forgot?</Link>
              </div>
              <Input type="password" placeholder="••••••••" className="h-12 rounded-xl font-bold bg-muted/50" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
          </CardContent>
          <CardFooter className="p-10 pt-0 flex flex-col gap-6">
            <Button type="submit" className="w-full h-16 rounded-2xl bg-primary text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/20" disabled={loading}>
              {loading ? <RefreshCcw className="animate-spin" /> : 'AUTHORIZE ACCESS'}
            </Button>
            <p className="text-[9px] text-muted-foreground font-bold text-center uppercase tracking-widest">
              No account? <Link href="/signup" className="text-primary hover:underline">Register Official Node</Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
