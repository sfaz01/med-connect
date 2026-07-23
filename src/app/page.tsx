"use client";

import { motion } from 'framer-motion';
import { Pill, Activity, MapPin, Zap, MessageCircle, FileText, CheckCircle2, ShieldCheck, Star } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

// Subcomponents
const FeatureCard = ({ icon: Icon, title, description, badge }: { icon: any, title: string, description: string, badge?: string }) => (
  <div className="bg-card text-card-foreground p-6 rounded-2xl shadow-sm border border-border/50 hover:border-primary/50 transition-colors">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-primary/10 rounded-xl">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      {badge && (
        <span className="text-xs font-medium bg-accent text-accent-foreground px-2 py-1 rounded-full">
          {badge}
        </span>
      )}
    </div>
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-muted-foreground text-sm">{description}</p>
  </div>
);

const AnimatedMockup = () => {
  const [messages, setMessages] = useState<{id: number, text: string, type: 'req' | 'res', delay: number}[]>([]);

  useEffect(() => {
    const sequence = [
      { id: 1, text: "Searching for Paracetamol 500mg within 2km...", type: 'req' as const, delay: 500 },
      { id: 2, text: "Apollo Pharmacy has it for ₹25 (0.8km away)", type: 'res' as const, delay: 2500 },
      { id: 3, text: "Wellness Forever has it for ₹22 (1.2km away)", type: 'res' as const, delay: 4000 },
      { id: 4, text: "Expanding search to 5km...", type: 'req' as const, delay: 6000 },
    ];
    
    let timeouts: NodeJS.Timeout[] = [];
    sequence.forEach((msg) => {
      const t = setTimeout(() => {
        setMessages(prev => [...prev, msg]);
      }, msg.delay);
      timeouts.push(t);
    });

    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative w-full max-w-sm mx-auto h-[500px] bg-background border-[8px] border-secondary-foreground rounded-[2.5rem] overflow-hidden shadow-2xl">
      <div className="absolute top-0 w-full h-6 bg-secondary-foreground flex justify-center rounded-b-xl">
        <div className="w-20 h-4 bg-background rounded-b-xl"></div>
      </div>
      <div className="p-4 pt-8 h-full bg-slate-50 dark:bg-slate-900 flex flex-col gap-3 overflow-y-auto">
        <div className="flex items-center gap-2 mb-4 text-primary">
          <Pill className="w-5 h-5" />
          <span className="font-semibold text-sm">MedConnect Live</span>
        </div>
        
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`p-3 rounded-2xl text-sm ${
              m.type === 'req' 
                ? 'bg-primary text-primary-foreground ml-auto max-w-[80%] rounded-tr-sm' 
                : 'bg-card text-card-foreground border border-border mr-auto max-w-[80%] rounded-tl-sm shadow-sm'
            }`}
          >
            {m.text}
          </motion.div>
        ))}
        
        <div className="mt-auto">
          <div className="animate-pulse flex gap-2 items-center text-xs text-muted-foreground">
            <Activity className="w-3 h-3" /> Live updates coming in...
          </div>
        </div>
      </div>
    </div>
  );
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      {/* Navbar */}
      <nav className="border-b border-border/40 backdrop-blur-md fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
            <Pill className="w-6 h-6" />
            MedConnect
          </div>
          <div className="flex gap-4">
            <Link href="/auth/login" className="text-sm font-medium px-4 py-2 text-muted-foreground hover:text-foreground transition-colors">
              Login
            </Link>
            <Link href="/auth/signup" className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors shadow-sm">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/50 text-accent-foreground text-sm font-medium mb-6">
              <Zap className="w-4 h-4" /> Real-time availability
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 text-foreground leading-[1.1]">
              Find any medicine, <br />
              <span className="text-primary">instantly.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Don't run from pharmacy to pharmacy. Broadcast your request and let nearby pharmacies confirm stock, price, and alternatives in real-time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/auth/signup" className="inline-flex justify-center items-center px-6 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5">
                Find Medicines Now
              </Link>
              <Link href="/auth/signup?role=pharmacy" className="inline-flex justify-center items-center px-6 py-3.5 bg-secondary text-secondary-foreground font-semibold rounded-full hover:bg-secondary/80 transition-all">
                I'm a Pharmacy Owner
              </Link>
            </div>
            
            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success" /> 500+ Pharmacies</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-success" /> 10k+ Medicines found</div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full"></div>
            <AnimatedMockup />
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4 text-foreground">How MedConnect Works</h2>
            <p className="text-muted-foreground">Three simple steps to get the medicine you need without the hassle.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-border/50 z-0"></div>
            
            {[
              { step: "01", title: "Search or Upload", desc: "Type your medicine or let our AI scan your prescription.", icon: FileText },
              { step: "02", title: "Pharmacies Respond", desc: "Nearby pharmacies confirm stock and price instantly.", icon: Zap },
              { step: "03", title: "Reserve & Collect", desc: "Pay a small token to reserve, then collect without waiting.", icon: ShieldCheck }
            ].map((item, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center bg-background dark:bg-slate-950 p-8 rounded-3xl border border-border shadow-sm">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-lg shadow-primary/20">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center text-foreground">Next-Generation Pharmacy Tech</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={MapPin}
              title="Smart Radius Expansion"
              description="If nearby pharmacies don't have stock, we automatically expand the search radius in real-time."
              badge="Live"
            />
            <FeatureCard 
              icon={FileText}
              title="AI Prescription OCR"
              description="Just upload a photo of your prescription. Our AI instantly extracts the medicines and doses."
              badge="AI Powered"
            />
            <FeatureCard 
              icon={MessageCircle}
              title="WhatsApp Integration"
              description="Pharmacies can receive requests and reply directly from their existing WhatsApp Business app."
              badge="Beta"
            />
            <FeatureCard 
              icon={ShieldCheck}
              title="Commitment Tokens"
              description="Pay a tiny ₹15 token to reserve your medicine so it's guaranteed to be there when you arrive."
            />
            <FeatureCard 
              icon={Activity}
              title="Smart Out-of-Stock"
              description="We remember who is out of stock to prevent spamming pharmacies for the same medicine."
            />
            <FeatureCard 
              icon={Star}
              title="Reliability Scores"
              description="Both customers and pharmacies earn trust scores based on successful reservations and pickups."
            />
          </div>
        </div>
      </section>

      {/* Testimonials (Seeded data demo) */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Trusted by thousands</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-primary-foreground/10 p-8 rounded-2xl backdrop-blur-sm text-left">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-current text-yellow-400" />)}
              </div>
              <p className="text-lg font-medium mb-6">"I used to spend hours visiting different shops for my father's rare heart medication. Now I just broadcast it on MedConnect and find it in 5 minutes."</p>
              <div className="font-semibold">- Rahul Sharma, Customer</div>
            </div>
            
            <div className="bg-primary-foreground/10 p-8 rounded-2xl backdrop-blur-sm text-left">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-current text-yellow-400" />)}
              </div>
              <p className="text-lg font-medium mb-6">"MedConnect increased our daily sales by 30%. The WhatsApp integration means my staff doesn't even need to learn a new app to respond to customers."</p>
              <div className="font-semibold">- Apollo Pharmacy, Gomti Nagar</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 text-primary font-bold text-xl mb-4 md:mb-0">
            <Pill className="w-6 h-6" />
            MedConnect
          </div>
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} MedConnect MVP Demo.
          </div>
        </div>
      </footer>
    </div>
  );
}
