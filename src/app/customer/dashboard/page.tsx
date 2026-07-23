"use client";

import { useState, useEffect } from 'react';
import { socket } from '@/lib/socket';
import { Pill, Search, MapPin, Loader2, ArrowRight, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function CustomerDashboard() {
  const [query, setQuery] = useState('');
  const [radius, setRadius] = useState(2);
  const [isSearching, setIsSearching] = useState(false);
  const [requestId, setRequestId] = useState<string | null>(null);
  const [responses, setResponses] = useState<any[]>([]);

  useEffect(() => {
    socket.connect();
    
    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!requestId) return;

    socket.emit('join_request', requestId);
    
    socket.on('new_response', (data) => {
      setResponses(prev => {
        // Prevent duplicates
        if (prev.find(r => r.id === data.id)) return prev;
        return [...prev, data].sort((a, b) => a.distance - b.distance);
      });
    });

    return () => {
      socket.off('new_response');
    };
  }, [requestId]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setIsSearching(true);
    const newRequestId = `req_${Math.random().toString(36).substr(2, 9)}`;
    setRequestId(newRequestId);
    setResponses([]);

    socket.emit('new_request', {
      id: newRequestId,
      medicineName: query,
      radius,
      timestamp: new Date().toISOString()
    });

    // Simulate smart radius expansion
    setTimeout(() => {
      setRadius(5);
    }, 15000); // After 15 seconds, expand radius
  };

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-primary font-bold text-lg">
            <Pill className="w-5 h-5" /> MedConnect
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="text-muted-foreground">Demo Customer</span>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              D
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {!isSearching && !requestId ? (
          <div className="bg-card p-6 md:p-10 rounded-3xl shadow-sm border border-border/50 text-center">
            <h1 className="text-3xl font-bold mb-4">Find your medicine</h1>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Enter the medicine name and we'll broadcast it to nearby pharmacies. They will reply instantly with availability.
            </p>

            <form onSubmit={handleSearch} className="max-w-xl mx-auto relative">
              <div className="relative flex items-center">
                <Search className="absolute left-4 text-muted-foreground w-5 h-5" />
                <input 
                  type="text" 
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="e.g. Paracetamol 500mg, Atorvastatin..." 
                  className="w-full pl-12 pr-4 py-4 rounded-full border border-border bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm text-lg"
                  required
                />
              </div>

              <div className="mt-8 bg-background p-4 rounded-2xl border border-border">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" /> Search Radius
                  </label>
                  <span className="text-sm font-bold text-primary">{radius} km</span>
                </div>
                <input 
                  type="range" 
                  min="1" max="20" 
                  value={radius} 
                  onChange={e => setRadius(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>Walking (~1km)</span>
                  <span>Driving (~10km)</span>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full mt-8 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:bg-primary/90 transition-transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2"
              >
                Broadcast Request <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">{query}</h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <MapPin className="w-4 h-4" /> Searching within {radius}km
                </div>
              </div>
              <button 
                onClick={() => { setIsSearching(false); setRequestId(null); setResponses([]); }}
                className="text-sm text-destructive hover:underline font-medium"
              >
                Cancel Search
              </button>
            </div>

            {radius > 2 && responses.length === 0 && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-accent text-accent-foreground p-4 rounded-xl text-sm flex items-center gap-3 font-medium"
              >
                <Loader2 className="w-5 h-5 animate-spin" />
                Smart Radius Expansion activated. Searching up to 5km now...
              </motion.div>
            )}

            <div className="space-y-4">
              <h3 className="font-semibold text-muted-foreground px-2">
                Live Responses ({responses.length})
              </h3>
              
              <AnimatePresence>
                {responses.length === 0 && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 text-muted-foreground"
                  >
                    <Loader2 className="w-10 h-10 animate-spin text-primary/50 mb-4" />
                    <p>Waiting for pharmacies to respond...</p>
                  </motion.div>
                )}

                {responses.map((resp) => (
                  <motion.div 
                    key={resp.id}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`bg-card p-5 rounded-2xl shadow-sm border-2 ${
                      resp.status === 'AVAILABLE' ? 'border-success/20 hover:border-success' : 
                      'border-border hover:border-primary/50'
                    } transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-bold text-lg">{resp.pharmacy.storeName}</h4>
                        <span className="text-xs font-semibold bg-secondary text-secondary-foreground px-2 py-1 rounded-md flex items-center gap-1">
                          ★ {resp.pharmacy.rating}
                        </span>
                        {resp.status === 'AVAILABLE' ? (
                          <span className="text-xs font-bold text-success bg-success/10 px-2 py-1 rounded-full flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> In Stock
                          </span>
                        ) : (
                          <span className="text-xs font-bold text-destructive bg-destructive/10 px-2 py-1 rounded-full flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> Out of Stock
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" /> {resp.distance}km away
                        </span>
                        {resp.price && (
                          <span className="font-semibold text-foreground">
                            ₹{resp.price}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                      {resp.status === 'AVAILABLE' && (
                        <button className="flex-1 sm:flex-none bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-bold hover:bg-primary/90 transition-colors">
                          Reserve & Chat
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
