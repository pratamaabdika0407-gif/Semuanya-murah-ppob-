"use client"
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Activity, ShoppingCart, Settings, LogOut, 
  MessageSquare, User, Bell, PackageSearch,
  Check, X, Eye, TrendingUp, ArrowUpRight,
  ShieldCheck, MoreHorizontal, UserCheck, Banknote,
  Search, Calendar, Info, Loader2, ImageIcon, ScanLine, Send,
  Users, CreditCard, BarChart3, TrendingDown, Gift, Clock, AlertTriangle, Key, Mail,
  ReceiptText, Zap, Globe, Cpu, Server, Database, RefreshCw, Save, MessageCircle,
  Hash, ShieldAlert, Terminal, History, Filter, FileText, CheckCircle2, XCircle, PlayCircle,
  Printer, Coins, Percent, FileOutput, Shield, Landmark, ArrowDownCircle, ArrowUpCircle,
  Headphones, Camera, CameraIcon, Upload
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Logo } from '@/components/ppob/Logo';
import { ThemeToggle } from '@/components/ppob/ThemeToggle';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Transaction {
  id: string;
  target: string;
  atasNama?: string;
  product: string;
  productCode: string;
  amount: number;
  costPrice: number;
  status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'WAITING' | 'PROCESSING';
  date: string;
  timestamp: Date;
  method: string;
  userEmail: string;
  profit: number;
  proofUrl?: string;
  sn?: string;
}

interface Complaint {
  id: string;
  targetNumber: string;
  issue: string;
  status: 'OPEN' | 'RESOLVED';
  timestamp: string;
}

export default function AdminDashboard() {
  const [mounted, setMounted] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [adminAvatar, setAdminAvatar] = useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [apiConfig, setApiConfig] = useState({
    apiId: '',
    apiKey: '',
    apiSignature: '',
    adminMargin: 2000,
    resellerMargin: 500
  });
  const [searchTx, setSearchTx] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 'TX-8821', target: '08123456789', atasNama: 'BUDI SANTOSO', product: 'Pulsa 10.000', productCode: 'P10', amount: 11500, costPrice: 10200, profit: 1300, status: 'SUCCESS', date: '5 menit lalu', timestamp: new Date(), method: 'SALDO', userEmail: 'budi.reseller@gmail.com', sn: 'SN-9921-2025' },
    { id: 'DEP-100', target: 'Deposit System', atasNama: '-', product: 'Top Up Saldo Mitra', productCode: 'DEP', amount: 100000, costPrice: 0, profit: 0, status: 'WAITING', date: '10 menit lalu', timestamp: new Date(), method: 'QRIS DEPOSIT', userEmail: 'siti.affiliate@yahoo.com', proofUrl: 'https://i.imgur.com/IvVcoBz.png' },
  ]);

  const [complaints, setComplaints] = useState<Complaint[]>([]);

  useEffect(() => {
    setMounted(true);
    const session = localStorage.getItem('admin_session');
    if (!session || !session.startsWith('admin_auth_')) {
      router.replace('/admin/login');
    } else {
      setAuthorized(true);
      setAdminAvatar(localStorage.getItem('admin_avatar'));
      
      const savedComplaints = JSON.parse(localStorage.getItem('admin_complaints') || '[]');
      setComplaints(savedComplaints);

      const savedApiId = localStorage.getItem('vip_api_id') || '';
      const savedApiKey = localStorage.getItem('vip_api_key') || '';
      const savedApiSignature = localStorage.getItem('vip_api_signature') || '';
      const savedAdminMargin = parseInt(localStorage.getItem('admin_margin') || '2000');
      const savedResellerMargin = parseInt(localStorage.getItem('reseller_margin') || '500');
      setApiConfig({ 
        apiId: savedApiId, apiKey: savedApiKey, apiSignature: savedApiSignature,
        adminMargin: savedAdminMargin, resellerMargin: savedResellerMargin
      });
    }
  }, [router]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        localStorage.setItem('admin_avatar', base64String);
        setAdminAvatar(base64String);
        window.dispatchEvent(new Event('avatar-update'));
        toast({ title: "Profil Diperbarui", description: "Foto profil admin berhasil diubah." });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveConfig = () => {
    localStorage.setItem('vip_api_id', apiConfig.apiId);
    localStorage.setItem('vip_api_key', apiConfig.apiKey);
    localStorage.setItem('vip_api_signature', apiConfig.apiSignature);
    localStorage.setItem('admin_margin', apiConfig.adminMargin.toString());
    localStorage.setItem('reseller_margin', apiConfig.resellerMargin.toString());
    
    toast({
      title: "Konfigurasi Disimpan",
      description: "Seluruh margin dan kredensial API telah diperbarui di seluruh sistem.",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_session');
    router.push('/');
  };

  const markResolved = (id: string) => {
    const updated = complaints.map(c => c.id === id ? { ...c, status: 'RESOLVED' as const } : c);
    setComplaints(updated);
    localStorage.setItem('admin_complaints', JSON.stringify(updated));
    toast({ title: "Masalah Selesai", description: `Laporan ${id} telah ditandai selesai.` });
  };

  if (!mounted || !authorized) return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
      <Loader2 className="animate-spin text-primary w-8 h-8" />
    </div>
  );

  const filteredTransactions = transactions.filter(tx => tx.id.toLowerCase().includes(searchTx.toLowerCase()) || tx.target.includes(searchTx) || tx.userEmail.toLowerCase().includes(searchTx.toLowerCase()));

  return (
    <div className="min-h-screen bg-background text-foreground flex overflow-hidden">
      <aside className="w-64 border-r border-border hidden lg:flex flex-col fixed inset-y-0 bg-card">
        <div className="p-8">
          <Logo />
          <div className="mt-6 flex items-center gap-2 bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">ADMIN CONTROL ON</span>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl h-11 bg-primary/10 text-primary"><Cpu size={18}/> Operational Hub</Button>
          <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl h-11 text-muted-foreground"><Users size={18}/> Node Entities</Button>
          <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl h-11 text-muted-foreground"><Database size={18}/> Provider Link</Button>
          <Button variant="ghost" className="w-full justify-start gap-3 rounded-xl h-11 text-muted-foreground"><FileOutput size={18}/> Audit Logs</Button>
        </nav>
        <div className="p-6 border-t border-border flex justify-between items-center">
             <ThemeToggle />
             <Button onClick={handleLogout} variant="ghost" size="icon" className="w-10 h-10 text-rose-500"><LogOut size={18}/></Button>
        </div>
      </aside>

      <main className="flex-1 lg:ml-64 p-8 space-y-8 overflow-y-auto h-screen no-scrollbar animate-in fade-in duration-700">
        <header className="flex justify-between items-end">
          <div>
            <Badge className="bg-primary text-white border-none px-2 py-0.5 rounded-md text-[7px] font-black uppercase mb-1">SYSTEM BUILD v5.2.0 (PRODUCTION)</Badge>
            <h1 className="text-3xl font-black tracking-tighter uppercase italic">Control Center</h1>
          </div>
          <div className="flex items-center gap-3 bg-primary p-1.5 pr-4 rounded-full shadow-lg relative group overflow-hidden">
             <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleAvatarChange} />
             <button 
              onClick={() => fileInputRef.current?.click()} 
              className="w-8 h-8 rounded-full border border-white/30 overflow-hidden relative"
             >
                <Image src={adminAvatar || "https://picsum.photos/seed/admin/100/100"} alt="Admin" width={32} height={32} className="object-cover w-full h-full" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera size={12} className="text-white" />
                </div>
             </button>
             <div className="flex flex-col text-white"><span className="text-[8px] font-black uppercase tracking-widest">OWNER NODE</span><span className="text-[7px] font-bold opacity-70 uppercase">AUTHORIZED ACCESS</span></div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
           <Card className="p-6 rounded-3xl bg-primary/5 border-none shadow-sm"><p className="text-[8px] font-black text-muted-foreground uppercase">Total Volume</p><h3 className="text-xl font-black">Rp 15,450,000</h3></Card>
           <Card className="p-6 rounded-3xl bg-emerald-500/5 border-none shadow-sm"><p className="text-[8px] font-black text-muted-foreground uppercase">Profit Node</p><h3 className="text-xl font-black text-emerald-500">Rp 1,240,000</h3></Card>
           <Card className="p-6 rounded-3xl bg-amber-500/5 border-none shadow-sm"><p className="text-[8px] font-black text-muted-foreground uppercase">Pending Nodes</p><h3 className="text-xl font-black text-amber-500">2 WAITING</h3></Card>
           <Card className="p-6 rounded-3xl bg-rose-500/5 border-none shadow-sm"><p className="text-[8px] font-black text-muted-foreground uppercase">Live Complaints</p><h3 className="text-xl font-black text-rose-500">{complaints.filter(c => c.status === 'OPEN').length} ACTIVE</h3></Card>
        </div>

        <Tabs defaultValue="history" className="space-y-6">
          <TabsList className="bg-muted p-1 rounded-xl h-11 w-fit flex gap-1">
            <TabsTrigger value="history" className="rounded-lg px-6 font-black text-[9px] uppercase tracking-widest h-full flex gap-2"><History size={14}/> Orders</TabsTrigger>
            <TabsTrigger value="complaints" className="rounded-lg px-6 font-black text-[9px] uppercase tracking-widest h-full flex gap-2"><Headphones size={14}/> Live Support</TabsTrigger>
            <TabsTrigger value="api" className="rounded-lg px-6 font-black text-[9px] uppercase tracking-widest h-full flex gap-2"><Settings size={14}/> Config</TabsTrigger>
          </TabsList>

          <TabsContent value="history">
             <Card className="rounded-3xl border-border bg-card overflow-hidden shadow-xl">
                <div className="p-6 border-b border-border flex justify-between items-center">
                   <h3 className="text-xs font-black uppercase italic">Order Audit Stream (Real-Time)</h3>
                   <div className="relative w-64"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-primary" /><Input value={searchTx} onChange={(e) => setSearchTx(e.target.value)} placeholder="Search Nodes..." className="h-9 pl-10 rounded-xl bg-muted/50 border-border text-xs font-bold" /></div>
                </div>
                <Table>
                   <TableHeader className="bg-muted/30">
                      <TableRow className="border-border">
                         <TableHead className="px-6 h-12 font-black uppercase text-[8px] tracking-widest">Transaction</TableHead>
                         <TableHead className="h-12 font-black uppercase text-[8px] tracking-widest">Entity & AN</TableHead>
                         <TableHead className="h-12 font-black uppercase text-[8px] tracking-widest">Value</TableHead>
                         <TableHead className="h-12 font-black uppercase text-[8px] tracking-widest">Status</TableHead>
                         <TableHead className="px-6 h-12 font-black uppercase text-[8px] tracking-widest text-right">Actions</TableHead>
                      </TableRow>
                   </TableHeader>
                   <TableBody>
                      {filteredTransactions.map((tx) => (
                        <TableRow key={tx.id} className="border-border hover:bg-muted/50 transition-colors">
                           <TableCell className="px-6 py-4 font-black text-xs text-primary">#{tx.id}</TableCell>
                           <TableCell>
                             <div className="text-[10px] font-bold">{tx.userEmail}</div>
                             <div className="text-[8px] text-muted-foreground uppercase">{tx.target} {tx.atasNama ? `• AN: ${tx.atasNama}` : ''}</div>
                           </TableCell>
                           <TableCell><div className="text-xs font-black">Rp {tx.amount.toLocaleString()}</div><div className="text-[8px] text-emerald-500 font-bold">+{tx.profit}</div></TableCell>
                           <TableCell><Badge className={cn("text-[7px] font-black uppercase", tx.status === 'SUCCESS' ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-600")}>{tx.status}</Badge></TableCell>
                           <TableCell className="px-6 text-right flex justify-end gap-1.5">
                              <Button size="icon" className="h-8 w-8 rounded-lg bg-primary text-white"><Printer size={14}/></Button>
                              <Button size="icon" className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-500"><Check size={14}/></Button>
                           </TableCell>
                        </TableRow>
                      ))}
                   </TableBody>
                </Table>
             </Card>
          </TabsContent>

          <TabsContent value="complaints">
             <Card className="rounded-3xl border-border bg-card overflow-hidden shadow-xl">
                <div className="p-6 border-b border-border"><h3 className="text-xs font-black uppercase italic">Live Customer Issues (AI Synced)</h3></div>
                <Table>
                   <TableHeader className="bg-muted/30">
                      <TableRow className="border-border">
                         <TableHead className="px-6 h-12 font-black uppercase text-[8px]">Complaint ID</TableHead>
                         <TableHead className="h-12 font-black uppercase text-[8px]">Target Number</TableHead>
                         <TableHead className="h-12 font-black uppercase text-[8px]">Issue Description</TableHead>
                         <TableHead className="h-12 font-black uppercase text-[8px]">Status</TableHead>
                         <TableHead className="px-6 h-12 font-black uppercase text-[8px] text-right">Audit</TableHead>
                      </TableRow>
                   </TableHeader>
                   <TableBody>
                      {complaints.length > 0 ? complaints.map(c => (
                        <TableRow key={c.id} className="border-border">
                           <TableCell className="px-6 py-4 font-black text-xs text-rose-500">#{c.id}</TableCell>
                           <TableCell className="text-[10px] font-bold">{c.targetNumber}</TableCell>
                           <TableCell className="text-[10px] font-medium text-muted-foreground max-w-xs truncate">{c.issue}</TableCell>
                           <TableCell><Badge className={cn("text-[7px] font-black uppercase", c.status === 'OPEN' ? "bg-rose-500/10 text-rose-500" : "bg-emerald-500/10 text-emerald-500")}>{c.status}</Badge></TableCell>
                           <TableCell className="px-6 text-right flex justify-end gap-1.5">
                              {c.status === 'OPEN' && <Button onClick={() => markResolved(c.id)} size="icon" className="h-8 w-8 rounded-lg bg-emerald-500 text-white"><Check size={14}/></Button>}
                              <Button size="icon" variant="ghost" className="h-8 w-8 rounded-lg"><MessageCircle size={14}/></Button>
                           </TableCell>
                        </TableRow>
                      )) : (
                        <TableRow><TableCell colSpan={5} className="h-32 text-center text-[10px] font-black uppercase text-muted-foreground tracking-widest">No Active Complaints</TableCell></TableRow>
                      )}
                   </TableBody>
                </Table>
             </Card>
          </TabsContent>

          <TabsContent value="api">
             <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-8 rounded-3xl bg-card border-border space-y-6 shadow-xl">
                   <div className="flex items-center gap-3">
                      <Settings className="text-primary" size={20} />
                      <h3 className="text-lg font-black uppercase italic">Manajemen Harga & API</h3>
                   </div>
                   <div className="space-y-4">
                      <div className="space-y-1.5"><label className="text-[8px] font-black uppercase text-muted-foreground ml-1">Secure API ID</label><Input value={apiConfig.apiId} onChange={(e) => setApiConfig({...apiConfig, apiId: e.target.value})} className="h-11 rounded-xl font-bold" /></div>
                      <div className="space-y-1.5"><label className="text-[8px] font-black uppercase text-muted-foreground ml-1">Secure API Key</label><Input type="password" value={apiConfig.apiKey} onChange={(e) => setApiConfig({...apiConfig, apiKey: e.target.value})} className="h-11 rounded-xl font-bold" /></div>
                      <div className="space-y-1.5"><label className="text-[8px] font-black uppercase text-muted-foreground ml-1">Tanda / Signature</label><Input value={apiConfig.apiSignature} onChange={(e) => setApiConfig({...apiConfig, apiSignature: e.target.value})} className="h-11 rounded-xl font-bold" /></div>
                      
                      <div className="grid grid-cols-2 gap-4 border-t border-border pt-4 mt-4">
                         <div className="space-y-1.5">
                            <label className="text-[8px] font-black uppercase text-primary ml-1 flex items-center gap-1.5"><TrendingUp size={10}/> Margin General</label>
                            <Input 
                              type="number" 
                              value={apiConfig.adminMargin} 
                              onChange={(e) => setApiConfig({...apiConfig, adminMargin: parseInt(e.target.value) || 0})}
                              className="h-11 rounded-xl font-black" 
                            />
                         </div>
                         <div className="space-y-1.5">
                            <label className="text-[8px] font-black uppercase text-emerald-500 ml-1 flex items-center gap-1.5"><UserCheck size={10}/> Margin Reseller</label>
                            <Input 
                              type="number" 
                              value={apiConfig.resellerMargin} 
                              onChange={(e) => setApiConfig({...apiConfig, resellerMargin: parseInt(e.target.value) || 0})}
                              className="h-11 rounded-xl font-black" 
                            />
                         </div>
                      </div>
                      <Button onClick={handleSaveConfig} className="w-full h-14 rounded-xl bg-primary text-white font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20">SAVE OPERATIONAL CONFIG</Button>
                   </div>
                </Card>
                <Card className="p-8 rounded-3xl bg-primary/5 border-primary/20 flex flex-col justify-between shadow-xl">
                   <div className="flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary"><RefreshCw size={24} /></div><h3 className="text-lg font-black uppercase italic text-primary">Catalog Sync Node</h3></div>
                   <div className="p-6 bg-white/50 dark:bg-black/20 rounded-2xl border border-border/50">
                      <p className="text-[10px] font-bold text-muted-foreground leading-relaxed">Sinkronisasi akan memperbarui daftar produk dan harga dasar langsung dari gateway provider. Margin yang Anda atur di atas akan tetap dipertahankan.</p>
                   </div>
                   <Button className="w-full h-14 rounded-xl bg-white text-slate-900 font-black uppercase tracking-[0.2em] text-[9px] shadow-lg border border-border">EXECUTE PRODUCTION SYNC</Button>
                </Card>
             </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
