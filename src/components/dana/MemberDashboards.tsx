"use client"
import React, { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, Wallet, ShieldCheck, 
  PlusCircle, Tag, Coins, UserCheck, 
  Smartphone, Zap, CreditCard, RefreshCw, X, Upload,
  Camera
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function ResellerDashboard() {
  const [mounted, setMounted] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);
  const [resellerMargin, setResellerMargin] = useState(500);
  const [avatar, setAvatar] = useState<string | null>(null);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    const savedMargin = parseInt(localStorage.getItem('reseller_margin') || '500');
    setResellerMargin(savedMargin);
    setAvatar(localStorage.getItem('reseller_avatar'));
  }, []);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        localStorage.setItem('reseller_avatar', base64String);
        setAvatar(base64String);
        window.dispatchEvent(new Event('avatar-update'));
        toast({ title: "Profil Diperbarui", description: "Foto profil reseller berhasil diubah." });
      };
      reader.readAsDataURL(file);
    }
  };

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent border border-border shadow-xl">
         <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-4">
               <div className="flex items-center gap-3">
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleAvatarChange} />
                  <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-primary shadow-lg">
                       <Image src={avatar || "https://picsum.photos/seed/RESELLER/100/100"} alt="Profile" width={64} height={64} className="object-cover w-full h-full" />
                    </div>
                    <div className="absolute inset-0 bg-primary/40 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <Camera size={20} className="text-white" />
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <Badge className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-3 py-0.5 rounded-full font-black text-[8px] tracking-widest w-fit uppercase">VERIFIED PARTNER</Badge>
                    <h2 className="text-3xl font-black text-foreground tracking-tighter leading-tight uppercase mt-1">RESELLER<br/><span className="text-primary">WORKSPACE</span></h2>
                  </div>
               </div>
            </div>
            <Button onClick={() => setShowDeposit(true)} className="h-14 px-8 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-[10px] shadow-xl shadow-primary/20 gap-3">
               <PlusCircle size={18} /> ISI SALDO AKUN
            </Button>
         </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-8 rounded-3xl border-border bg-card space-y-4 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
             <Tag size={20} />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase tracking-tight">Active Margin</h4>
            <p className="text-2xl font-black text-emerald-500 mt-1">+Rp {resellerMargin.toLocaleString()}</p>
          </div>
        </Card>

        <Card className="p-8 rounded-3xl border-border bg-card space-y-4 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
             <Wallet size={20} />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase tracking-tight">Current Balance</h4>
            <p className="text-2xl font-black text-foreground mt-1">Rp 2.450.000</p>
          </div>
        </Card>

        <Card className="p-8 rounded-3xl border-border bg-primary text-white space-y-4 shadow-lg shadow-primary/20">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
             <Coins size={20} />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase tracking-tight opacity-80">Reward Points</h4>
            <p className="text-2xl font-black text-white mt-1">4,820 PTS</p>
          </div>
        </Card>
      </div>

      <PointRedemptionSection />
      <DepositDialog open={showDeposit} onOpenChange={setShowDeposit} />
    </div>
  );
}

export function AffiliateDashboard() {
  const [mounted, setMounted] = useState(false);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDeposit, setShowDeposit] = useState(false);
  const [avatar, setAvatar] = useState<string | null>(null);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const referralCode = "SM-ACTIVE-2025";

  useEffect(() => {
    setMounted(true);
    setAvatar(localStorage.getItem('affiliate_avatar'));
  }, []);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        localStorage.setItem('affiliate_avatar', base64String);
        setAvatar(base64String);
        window.dispatchEvent(new Event('avatar-update'));
        toast({ title: "Profil Diperbarui", description: "Foto profil affiliate berhasil diubah." });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseInt(amount) < 50000) {
       toast({ variant: "destructive", title: "Gagal", description: "Minimal penarikan adalah Rp 50.000." });
       return;
    }
    setLoading(true);
    setTimeout(() => {
       setLoading(false);
       toast({ title: "Berhasil", description: "Permintaan penarikan komisi sedang diproses." });
       setAmount('');
    }, 1500);
  };

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-card p-8 rounded-3xl border border-border shadow-xl">
        <div className="flex items-center gap-6">
           <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleAvatarChange} />
           <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <div className="w-20 h-20 rounded-[2rem] overflow-hidden border-2 border-primary shadow-xl">
                 <Image src={avatar || "https://picsum.photos/seed/AFFILIATE/100/100"} alt="Affiliate" width={80} height={80} className="object-cover w-full h-full" />
              </div>
              <div className="absolute inset-0 bg-primary/40 rounded-[2rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <Camera size={24} className="text-white" />
              </div>
           </div>
           <div>
              <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter">AFFILIATE WORKSPACE</h2>
              <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest mt-1 italic">PROFIT SHARING LEVEL: ACTIVE</p>
           </div>
        </div>
        <div className="bg-primary/5 px-6 py-4 rounded-2xl border border-primary/20 flex items-center gap-4">
           <div className="flex flex-col">
             <span className="text-[8px] font-black text-muted-foreground uppercase tracking-widest">YOUR REFERRAL CODE</span>
             <span className="text-sm font-black text-primary tracking-widest">{referralCode}</span>
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-10 bg-primary rounded-3xl text-white flex flex-col justify-center shadow-2xl shadow-primary/20">
          <p className="text-[10px] font-black opacity-60 uppercase tracking-[0.2em] mb-2">ACTIVE COMMISSION</p>
          <h3 className="text-5xl font-black tracking-tighter italic">Rp 158.400</h3>
        </Card>
        <Card className="p-10 bg-card border-border rounded-3xl flex items-center justify-around shadow-xl">
           <div className="text-center">
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">TOTAL SALES</p>
              <p className="text-4xl font-black text-primary">450</p>
           </div>
           <div className="w-px h-12 bg-border" />
           <div className="text-center">
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">TOTAL CLICKS</p>
              <p className="text-4xl font-black text-foreground">1,204</p>
           </div>
        </Card>
      </div>

      <Tabs defaultValue="redeem" className="space-y-6">
        <TabsList className="bg-muted p-1 rounded-xl h-12 w-fit flex gap-1">
          <TabsTrigger value="redeem" className="rounded-lg px-8 font-black text-[9px] uppercase tracking-widest h-full">REWARD CATALOG</TabsTrigger>
          <TabsTrigger value="withdraw" className="rounded-lg px-8 font-black text-[9px] uppercase tracking-widest h-full">WITHDRAWAL</TabsTrigger>
        </TabsList>
        <TabsContent value="redeem">
           <PointRedemptionSection />
        </TabsContent>
        <TabsContent value="withdraw" className="max-w-xl mx-auto">
           <Card className="p-8 rounded-3xl border-border bg-card shadow-2xl space-y-6">
              <div className="text-center">
                 <h3 className="font-black text-xl uppercase tracking-tighter">Request Payout</h3>
                 <p className="text-[8px] text-muted-foreground font-bold uppercase tracking-widest">SECURE COMMISSION DISBURSEMENT</p>
              </div>
              <form onSubmit={handleWithdraw} className="space-y-4">
                 <div className="space-y-2">
                    <label className="text-[8px] font-black text-muted-foreground uppercase tracking-widest ml-1">Amount (Rp)</label>
                    <Input placeholder="Min 50.000" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="h-12 rounded-xl font-black text-lg" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[8px] font-black text-muted-foreground uppercase tracking-widest ml-1">Method</label>
                       <Select required><SelectTrigger className="h-12 rounded-xl font-bold"><SelectValue placeholder="Bank/Wallet"/></SelectTrigger><SelectContent><SelectItem value="BCA">BCA</SelectItem><SelectItem value="DANA">DANA</SelectItem></SelectContent></Select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[8px] font-black text-muted-foreground uppercase tracking-widest ml-1">Account No</label>
                       <Input required className="h-12 rounded-xl font-bold" />
                    </div>
                 </div>
                 <Button type="submit" disabled={loading} className="w-full h-14 rounded-xl bg-primary text-white font-black uppercase text-[10px] tracking-widest shadow-xl">
                    {loading ? <RefreshCw className="animate-spin" /> : "EXECUTE WITHDRAWAL"}
                 </Button>
              </form>
           </Card>
        </TabsContent>
      </Tabs>
      <DepositDialog open={showDeposit} onOpenChange={setShowDeposit} />
    </div>
  );
}

function PointRedemptionSection() {
  const [showRedeemDialog, setShowRedeemDialog] = useState(false);
  const [selectedReward, setSelectedReward] = useState<any>(null);
  const [targetNumber, setTargetNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const rewards = [
    { id: '1', title: "Saldo Toko Rp 50.000", cost: 5000, type: 'SALDO', icon: <Wallet/>, color: "text-emerald-500" },
    { id: '2', title: "Pulsa 20rb All Op", cost: 2200, type: 'PULSA', icon: <Smartphone/>, color: "text-blue-500" },
    { id: '3', title: "Data 10GB 30H", cost: 8500, type: 'DATA', icon: <Zap/>, color: "text-amber-500" },
    { id: '4', title: "Dana Rp 100rb", cost: 10500, type: 'E-WALLET', icon: <CreditCard/>, color: "text-cyan-500" },
  ];

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowRedeemDialog(false);
      toast({ title: "Redemption Success", description: `${selectedReward.title} is being processed.` });
    }, 1500);
  };

  return (
    <div className="space-y-6 pt-4">
      <h3 className="text-lg font-black uppercase tracking-tight flex items-center gap-2"><Sparkles className="text-primary" size={18}/> LOYALTY REWARDS</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
         {rewards.map((item) => (
           <Card key={item.id} className="p-6 rounded-2xl border-border bg-card hover:border-primary transition-all group shadow-md">
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", item.color, "bg-muted")}>
                 {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
              </div>
              <h4 className="font-black text-xs uppercase leading-tight mb-1">{item.title}</h4>
              <p className="text-[8px] font-black text-muted-foreground uppercase tracking-widest mb-4">{item.cost.toLocaleString()} POINTS</p>
              <Button onClick={() => { setSelectedReward(item); setShowRedeemDialog(true); }} className="w-full rounded-xl h-9 text-[8px] font-black uppercase tracking-widest" variant="outline">REDEEM</Button>
           </Card>
         ))}
      </div>

      <Dialog open={showRedeemDialog} onOpenChange={setShowRedeemDialog}>
        <DialogContent className="max-w-xs p-8 rounded-3xl bg-background border-border shadow-2xl">
          <DialogHeader><DialogTitle className="text-center font-black uppercase text-sm">CONFIRM REDEMPTION</DialogTitle></DialogHeader>
          <form onSubmit={handleRedeem} className="space-y-4 mt-4">
            <div className="p-4 rounded-xl bg-muted text-center"><p className="text-xl font-black text-primary">{selectedReward?.cost.toLocaleString()} PTS</p></div>
            <Input placeholder="Destination Number" value={targetNumber} onChange={(e) => setTargetNumber(e.target.value)} required className="h-12 rounded-xl font-bold" />
            <Button type="submit" disabled={isProcessing} className="w-full h-12 rounded-xl bg-primary text-white font-black text-[9px] uppercase">{isProcessing ? <RefreshCw className="animate-spin" /> : "PROSES"}</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function DepositDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleProcess = () => {
    if (!amount || parseInt(amount) < 10000) {
      toast({ variant: "destructive", title: "Failed", description: "Minimum deposit is Rp 10.000" });
      return;
    }
    setStep(2);
  };

  const handleUpload = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(1);
      setAmount('');
      onOpenChange(false);
      toast({ title: "Payload Received", description: "Deposit is being verified by automated audit node." });
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm p-0 rounded-3xl overflow-hidden bg-background border-border shadow-2xl">
        <div className="bg-primary p-6 text-white flex justify-between items-center">
           <h3 className="font-black text-xs uppercase tracking-widest">TOP UP BALANCE</h3>
           <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)} className="text-white hover:bg-white/10"><X size={18}/></Button>
        </div>
        <div className="p-8 space-y-6">
          {step === 1 ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[8px] font-black text-muted-foreground uppercase tracking-widest ml-1">NOMINAL (Rp)</label>
                <Input type="number" placeholder="Min 10.000" value={amount} onChange={(e) => setAmount(e.target.value)} className="h-14 rounded-xl font-black text-xl text-center" />
              </div>
              <Button onClick={handleProcess} className="w-full h-14 rounded-xl bg-primary text-white font-black uppercase text-[10px]">NEXT TO GATEWAY</Button>
            </div>
          ) : (
            <div className="text-center space-y-6">
               <div className="bg-white p-4 rounded-xl mx-auto w-fit shadow-lg">
                  <div className="relative w-40 h-40"><Image src="https://i.imgur.com/IvVcoBz.png" alt="QRIS" fill className="object-contain" /></div>
               </div>
               <p className="text-lg font-black">Rp {parseInt(amount).toLocaleString()}</p>
               <Button onClick={handleUpload} disabled={loading} className="w-full h-14 rounded-xl bg-slate-900 text-white font-black uppercase text-[10px]">
                 {loading ? <RefreshCw className="animate-spin" /> : "UPLOAD PROOF"}
               </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}