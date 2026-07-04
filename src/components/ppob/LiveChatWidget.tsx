'use client'
/**
 * @fileOverview Komponen Live Chat Widget dengan form pelaporan keluhan terintegrasi.
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, User, Loader2, ImageIcon, Zap, Sparkles, Cpu, PhoneCall, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { getLiveChatResponse, type LiveChatOutput } from '@/ai/flows/live-chat';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface Message {
  role: 'admin' | 'user';
  text?: string;
  image?: string;
  time?: string;
}

export function LiveChatWidget() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showForm, setShowForm] = useState(true);
  const [customerInfo, setCustomerInfo] = useState({ targetNumber: '', issue: '' });
  const [messages, setMessages] = useState<Message[]>([
    { role: 'admin', text: 'Halo Kak! Saya asisten AI Semuanya murah. Mohon lengkapi data di samping agar saya bisa membantu Kakak dengan lebih akurat.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => { 
    setMounted(true); 
  }, []);

  useEffect(() => { 
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isOpen, isLoading]);

  const handleStartChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerInfo.targetNumber || !customerInfo.issue) return;
    
    // Logika sinkronisasi keluhan ke "Admin Dashboard" secara virtual (simulasi)
    const currentComplaints = JSON.parse(localStorage.getItem('admin_complaints') || '[]');
    localStorage.setItem('admin_complaints', JSON.stringify([
      { id: `COMP-${Date.now()}`, ...customerInfo, status: 'OPEN', timestamp: new Date() },
      ...currentComplaints
    ]));

    setShowForm(false);
    setMessages(prev => [
      ...prev, 
      { role: 'user', text: `Halo AI, saya mengalami kendala pada nomor ${customerInfo.targetNumber}. Masalah: ${customerInfo.issue}`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
    
    // Trigger AI response based on the form
    processAIResponse(`Pelanggan melapor kendala nomor ${customerInfo.targetNumber}: ${customerInfo.issue}`);
  };

  const processAIResponse = async (msg: string) => {
    setIsLoading(true);
    try {
      const response: LiveChatOutput = await getLiveChatResponse({ message: msg });
      setMessages(prev => [...prev, { role: 'admin', text: response.reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
      if (response.command && response.command !== 'NONE') executeCommand(response.command);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'admin', text: 'Mohon maaf Kak, terjadi gangguan pada jalur komunikasi kami. Silakan ulangi pesan Kakak.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    } finally {
      setIsLoading(false);
    }
  };

  const executeCommand = (command: string) => {
    switch (command) {
      case 'NAV_RESELLER_REG':
        router.push('/signup');
        break;
      case 'NAV_RESELLER_DASHBOARD':
      case 'NAV_AFFILIATE_DASHBOARD':
      case 'NAV_WITHDRAW_AFFILIATE':
      case 'NAV_PROFILE':
        window.dispatchEvent(new CustomEvent('nav-view', { detail: 'DASHBOARD' }));
        break;
      case 'NAV_HISTORY':
        window.dispatchEvent(new CustomEvent('nav-view', { detail: 'STATUS' }));
        break;
      case 'NAV_DEPOSIT':
        window.dispatchEvent(new CustomEvent('nav-view', { detail: 'DEPOSIT' }));
        break;
      case 'LOGOUT':
        window.dispatchEvent(new CustomEvent('logout-action'));
        break;
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setMessages(prev => [...prev, { role: 'user', text: userMessage, time }]);
    setInput('');
    processAIResponse(userMessage);
  };

  if (!mounted) return null;

  return (
    <div className="fixed bottom-40 right-4 z-[9999]">
      {isOpen ? (
        <div className="bg-white w-[320px] md:w-[400px] h-[550px] rounded-[2.5rem] shadow-2xl border border-slate-100 flex flex-col overflow-hidden animate-in zoom-in-95 duration-500">
          <div className="bg-slate-950 p-6 text-white flex justify-between items-center relative overflow-hidden">
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center border border-white/10 backdrop-blur-3xl shadow-xl">
                <Cpu size={20} className="text-primary animate-pulse" />
              </div>
              <div>
                <h4 className="font-black text-[10px] uppercase tracking-widest leading-tight italic">AI SUPPORT HUB</h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" />
                  <p className="text-[7px] opacity-70 font-black tracking-widest uppercase">Live Operational</p>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="bg-white/5 hover:bg-white/10 p-2 rounded-xl text-white/50 hover:text-white"><X size={18} /></button>
          </div>

          <div className="flex-1 overflow-hidden flex flex-col bg-slate-50">
            {showForm ? (
              <div className="p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col justify-center">
                <div className="text-center space-y-1 mb-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                    <MessageSquare size={24} />
                  </div>
                  <h3 className="font-black text-sm uppercase tracking-tighter">Formulir Keluhan</h3>
                  <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">SINKRONISASI DATA KE ADMIN</p>
                </div>
                <form onSubmit={handleStartChat} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Nomor Tujuan / ID</label>
                    <div className="relative">
                      <PhoneCall className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input 
                        required 
                        value={customerInfo.targetNumber}
                        onChange={(e) => setCustomerInfo({...customerInfo, targetNumber: e.target.value})}
                        placeholder="Contoh: 08123456789" 
                        className="h-12 pl-12 rounded-xl border-slate-200 text-xs font-bold"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Rincian Masalah</label>
                    <div className="relative">
                      <AlertCircle className="absolute left-4 top-4 h-4 w-4 text-slate-400" />
                      <Textarea 
                        required 
                        value={customerInfo.issue}
                        onChange={(e) => setCustomerInfo({...customerInfo, issue: e.target.value})}
                        placeholder="Jelaskan kendala Kakak..." 
                        className="min-h-[100px] pl-12 pt-3 rounded-xl border-slate-200 text-xs font-bold"
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-12 rounded-xl bg-primary text-white font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20">
                    MULAI KONSULTASI AI
                  </Button>
                </form>
              </div>
            ) : (
              <>
                <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-6 no-scrollbar">
                  {messages.map((msg, i) => (
                    <div key={i} className={cn("flex gap-3 max-w-[90%] animate-in fade-in slide-in-from-bottom-2", msg.role === 'user' ? "ml-auto flex-row-reverse" : "")}>
                      <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-sm", msg.role === 'admin' ? "bg-primary text-white" : "bg-slate-900 text-white")}>
                        {msg.role === 'admin' ? <Zap size={12} /> : <User size={12} />}
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className={cn(
                          "p-3.5 rounded-2xl text-[10px] font-bold leading-relaxed shadow-sm", 
                          msg.role === 'admin' ? "bg-white text-slate-800 rounded-tl-none border border-slate-100" : "bg-primary text-white rounded-tr-none"
                        )}>
                          {msg.text}
                        </div>
                        <span className={cn("text-[6px] font-black text-slate-400 uppercase tracking-widest px-2", msg.role === 'user' ? "text-right" : "")}>{msg.time} • SYNCED</span>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex gap-3 animate-in fade-in duration-300">
                      <div className="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center"><Cpu size={12} className="animate-spin" /></div>
                      <div className="p-3.5 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center gap-2 rounded-tl-none">
                        <span className="w-1 h-1 bg-primary rounded-full animate-bounce" />
                        <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest">Analysing...</span>
                      </div>
                    </div>
                  )}
                </div>

                <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-100 flex gap-2 items-center">
                  <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ketik pesan..." className="rounded-xl border-slate-200 h-10 text-[10px] font-bold bg-slate-50 px-4" disabled={isLoading} />
                  <Button type="submit" size="icon" className="rounded-xl h-10 w-10 shadow-lg bg-primary hover:bg-primary/90 text-white" disabled={isLoading || !input.trim()}>
                    <Send size={16} />
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="group relative flex items-center justify-center w-12 h-12 bg-slate-950 text-white rounded-2xl shadow-xl hover:scale-105 active:scale-90 transition-all border-2 border-white focus:outline-none z-50">
          <Zap size={20} className="relative z-10 text-primary" />
          <span className="absolute inset-0 rounded-2xl bg-primary animate-ping opacity-20" />
        </button>
      )}
    </div>
  );
}
