"use client";

import { Pill, Users, Activity, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const dummyData = [
  { name: 'Mon', requests: 400, fulfilled: 320 },
  { name: 'Tue', requests: 300, fulfilled: 250 },
  { name: 'Wed', requests: 550, fulfilled: 480 },
  { name: 'Thu', requests: 450, fulfilled: 390 },
  { name: 'Fri', requests: 600, fulfilled: 520 },
  { name: 'Sat', requests: 800, fulfilled: 750 },
  { name: 'Sun', requests: 750, fulfilled: 680 },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-secondary flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <div className="flex items-center gap-2 text-primary font-bold text-lg">
            <Pill className="w-5 h-5" /> Admin Panel
          </div>
        </div>
        <nav className="p-4 space-y-2">
          <div className="bg-primary text-primary-foreground px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3 shadow-sm">
            <TrendingUp className="w-5 h-5" /> Analytics
          </div>
          <div className="text-muted-foreground hover:bg-secondary px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3 cursor-pointer">
            <Users className="w-5 h-5" /> Pharmacies
            <span className="ml-auto bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded-full">3</span>
          </div>
        </nav>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-8">Platform Overview</h1>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Requests Today', value: '1,284', trend: '+12%', icon: Activity, color: 'text-blue-500' },
            { label: 'Fulfillment Rate', value: '88.5%', trend: '+2.1%', icon: CheckCircle2, color: 'text-success' },
            { label: 'Active Pharmacies', value: '256', trend: '+5', icon: Users, color: 'text-primary' },
            { label: 'Pending Verifications', value: '3', trend: '-2', icon: AlertCircle, color: 'text-warning' },
          ].map((stat, i) => (
            <div key={i} className="bg-card p-6 rounded-2xl border border-border shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl bg-secondary ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-success bg-success/10 px-2 py-1 rounded-full">{stat.trend}</span>
              </div>
              <div className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-2xl font-bold">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
            <h3 className="text-lg font-bold mb-6">Weekly Volume vs Fulfillment</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dummyData}>
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                  <Tooltip cursor={{fill: 'var(--secondary)'}} contentStyle={{borderRadius: '0.5rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                  <Bar dataKey="requests" fill="var(--primary)" opacity={0.3} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="fulfilled" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col">
            <h3 className="text-lg font-bold mb-6">Pending Verifications</h3>
            <div className="flex-1 flex flex-col gap-3">
              {[
                { name: 'City Medico', address: 'Indira Nagar, Lucknow', docs: 'GST, Drug License' },
                { name: 'Relief Pharmacy', address: 'Aliganj, Lucknow', docs: 'Drug License only' },
                { name: 'Sunrise Medicals', address: 'Gomti Nagar, Lucknow', docs: 'Pending Upload' },
              ].map((p, i) => (
                <div key={i} className="p-4 border border-border rounded-xl flex items-center justify-between hover:bg-secondary/50 transition-colors cursor-pointer">
                  <div>
                    <div className="font-bold">{p.name}</div>
                    <div className="text-sm text-muted-foreground">{p.address}</div>
                    <div className="text-xs font-medium text-primary mt-2">Docs: {p.docs}</div>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-success text-success-foreground font-bold text-sm rounded-lg hover:bg-success/90">Approve</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
