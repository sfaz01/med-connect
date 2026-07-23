"use client";

import Link from 'next/link';
import { Pill, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useState, Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

function SignupContent() {
  const searchParams = useSearchParams();
  const [role, setRole] = useState<'customer' | 'pharmacy'>('customer');

  useEffect(() => {
    if (searchParams.get('role') === 'pharmacy') {
      setRole('pharmacy');
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center p-4">
      <div className="bg-card w-full max-w-md p-8 rounded-3xl shadow-sm border border-border">
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 text-primary font-bold text-2xl">
            <Pill className="w-8 h-8" /> MedConnect
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-center mb-2">Create an account</h1>
        <p className="text-muted-foreground text-center mb-8">Join the MedConnect platform</p>

        <div className="flex bg-secondary p-1 rounded-xl mb-6">
          <button 
            onClick={() => setRole('customer')}
            className={`flex-1 text-sm font-bold py-2 rounded-lg transition-colors ${role === 'customer' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Customer
          </button>
          <button 
            onClick={() => setRole('pharmacy')}
            className={`flex-1 text-sm font-bold py-2 rounded-lg transition-colors ${role === 'pharmacy' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Pharmacy
          </button>
        </div>

        <form className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Full Name {role === 'pharmacy' && ' / Store Name'}</label>
            <div className="relative">
              <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="text" placeholder="John Doe" className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Email Address</label>
            <div className="relative">
              <Mail className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="email" placeholder="you@example.com" className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Password</label>
            <div className="relative">
              <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="password" placeholder="••••••••" className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
            </div>
          </div>

          <Link href={`/${role}/dashboard`} className="w-full mt-6 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-transform shadow-lg flex items-center justify-center gap-2">
            Create Account <ArrowRight className="w-5 h-5" />
          </Link>
        </form>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account? <Link href="/auth/login" className="text-primary font-bold hover:underline">Log in</Link>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-secondary flex items-center justify-center p-4">Loading...</div>}>
      <SignupContent />
    </Suspense>
  );
}
