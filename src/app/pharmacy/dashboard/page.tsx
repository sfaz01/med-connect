"use client";

import { useState, useEffect } from 'react';
import { socket } from '@/lib/socket';
import { Pill, Activity, CheckCircle, XCircle, Clock, Settings, MessageSquare, Star, Search, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PharmacyDashboard() {
  const [activeTab, setActiveTab] = useState('live');
  const [requests, setRequests] = useState<any[]>([]);
  const [whatsappEnabled, setWhatsappEnabled] = useState(false);

  // Mock initial requests for the demo
  useEffect(() => {
    socket.connect();
    
    // Listen for incoming global requests
    socket.on('incoming_request', (data) => {
      setRequests(prev => [data, ...prev]);
    });

    return () => {
      socket.off('incoming_request');
      socket.disconnect();
    };
  }, []);

  const handleRespond = (requestId: string, status: string) => {
    socket.emit('pharmacy_response', {
      requestId,
      pharmacyId: 'seed_pharmacy_test', // Mock pharmacy ID for demo
      pharmacy: { storeName: 'My Pharmacy', rating: 4.9 },
      status,
      price: status === 'AVAILABLE' ? Math.floor(Math.random() * 50) + 10 : null,
      distance: 1.5,
      createdAt: new Date().toISOString()
    });
    
    // Remove from active list
    setRequests(prev => prev.filter(r => r.id !== requestId));
  };

  return (
    <div className="min-h-screen bg-secondary flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <div className="flex items-center gap-2 text-primary font-bold text-lg">
            <Pill className="w-5 h-5" /> MedConnect Hub
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('live')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'live' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-secondary'}`}
          >
            <Activity className="w-5 h-5" /> Live Requests
            {requests.length > 0 && (
              <span className="ml-auto bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded-full">{requests.length}</span>
            )}
          </button>
          
          <button 
            onClick={() => setActiveTab('chat')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'chat' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-secondary'}`}
          >
            <MessageSquare className="w-5 h-5" /> Active Chats
          </button>
          
          <button 
            onClick={() => setActiveTab('reservations')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'reservations' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-secondary'}`}
          >
            <ShieldCheck className="w-5 h-5" /> Reservations
          </button>
          
          <div className="pt-4 mt-4 border-t border-border">
            <button 
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'settings' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-secondary'}`}
            >
              <Settings className="w-5 h-5" /> Store Settings
            </button>
          </div>
        </nav>
        
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">MP</div>
            <div>
              <div className="text-sm font-bold">My Pharmacy</div>
              <div className="text-xs text-success font-medium flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success"></span> Online</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {activeTab === 'live' && (
          <div className="p-8 h-full overflow-y-auto">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h1 className="text-3xl font-bold mb-2">Live Broadcasts</h1>
                <p className="text-muted-foreground">Respond quickly to secure reservations. Customers prioritize fast replies.</p>
              </div>
              <div className="bg-card px-4 py-2 rounded-xl border border-border shadow-sm flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                </span>
                <span className="text-sm font-medium">Listening for requests in 5km radius...</span>
              </div>
            </div>

            <div className="grid gap-4">
              <AnimatePresence>
                {requests.length === 0 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 bg-card rounded-3xl border border-dashed border-border">
                    <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-muted-foreground">No active requests right now</h3>
                    <p className="text-sm text-muted-foreground">Keep this dashboard open. We'll notify you when someone nearby needs medicine.</p>
                  </motion.div>
                )}
                
                {requests.map(req => (
                  <motion.div 
                    key={req.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-card p-6 rounded-2xl border-l-4 border-l-primary shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                        <Clock className="w-4 h-4" /> Just now • {req.radius}km away
                      </div>
                      <h3 className="text-xl font-bold mb-2">{req.medicineName}</h3>
                      <div className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded text-xs font-medium text-secondary-foreground">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> Customer Reliability: 98%
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleRespond(req.id, 'AVAILABLE')}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-success text-success-foreground px-6 py-3 rounded-xl font-bold hover:bg-success/90 transition-colors shadow-sm"
                      >
                        <CheckCircle className="w-5 h-5" /> I Have It
                      </button>
                      <button 
                        onClick={() => handleRespond(req.id, 'OUT_OF_STOCK')}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-xl font-bold hover:bg-secondary/80 transition-colors"
                      >
                        <XCircle className="w-5 h-5" /> Out of Stock
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="p-8 h-full overflow-y-auto max-w-3xl">
            <h1 className="text-3xl font-bold mb-8">Store Settings</h1>
            
            <div className="bg-card rounded-2xl border border-border shadow-sm p-6 mb-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-1">WhatsApp Business Integration <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full ml-2">Beta</span></h3>
                  <p className="text-sm text-muted-foreground mb-4">Receive medicine requests directly on your WhatsApp and reply with simple buttons. No need to keep the dashboard open.</p>
                  
                  <div className="flex items-center justify-between p-4 bg-secondary rounded-xl">
                    <div>
                      <div className="font-semibold text-sm">Enable WhatsApp Bot</div>
                      <div className="text-xs text-muted-foreground">Connected to +91 98765 43210</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" checked={whatsappEnabled} onChange={() => setWhatsappEnabled(!whatsappEnabled)} />
                      <div className="w-11 h-6 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-success"></div>
                    </label>
                  </div>
                </div>
              </div>

              {whatsappEnabled && (
                <div className="mt-4 p-4 border border-border rounded-xl bg-slate-50 dark:bg-slate-900">
                  <div className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wider">Preview of WhatsApp Message</div>
                  <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-border max-w-sm">
                    <div className="font-bold mb-2 flex items-center gap-2"><Pill className="w-4 h-4 text-primary" /> MedConnect Alert</div>
                    <div className="text-sm mb-3">New request nearby!</div>
                    <div className="text-sm font-semibold mb-3">Paracetamol 500mg (2 strips)</div>
                    <div className="text-xs text-muted-foreground mb-4">Customer is 1.2km away. Reliability score: 98%.</div>
                    <div className="flex flex-col gap-2">
                      <div className="text-center py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold rounded-lg text-sm border border-blue-200 dark:border-blue-800 cursor-pointer hover:bg-blue-100">Yes, Available</div>
                      <div className="text-center py-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold rounded-lg text-sm border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-100">Out of Stock</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
