# MedConnect 💊

🌐 **Live Demo:** [https://med-connect-rose.vercel.app](https://med-connect-rose.vercel.app)
MedConnect is a platform bridging the gap between customers and local pharmacies, allowing anyone to find critical medicines in real-time. Instead of calling ten different pharmacies or driving across town, you broadcast a request and nearby pharmacies reply with stock, price, and alternatives.

This repository holds the MVP, designed as a highly polished, interactive prototype.

## 🚀 Quick Start

Get it up and running locally in under a minute:

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Setup the database:**
   We use SQLite for the MVP so you don't need any complex Postgres setup.
   ```bash
   npm run db:migrate
   ```
3. **Seed mock data:**
   Populates the app with demo pharmacies, users, and geographic test data.
   ```bash
   npm run db:seed
   ```
4. **Boot it up:**
   ```bash
   npm run dev
   ```
   Head over to [http://localhost:3000](http://localhost:3000)

## 🏗️ Under the Hood

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS (v4) with Framer Motion for smooth micro-interactions
- **Real-time:** Custom Next.js server running Socket.IO for live medicine requests
- **Database:** Prisma ORM on SQLite 
- **Icons & Charts:** Lucide React & Recharts

## 🧪 Demo Mode (What's real vs simulated)

Since this is a showcase MVP, we've built a few clever tricks to make the demo feel instantly alive without requiring a fleet of actual pharmacies on the other end:

- **Live Broadcasts (Real):** The Socket.IO integration is fully functional. Requests broadcast to rooms instantly.
- **Auto-Responder Bots (Simulated):** When a request goes out, our custom Node server waits 2-6 seconds and automatically simulates replies from seeded pharmacies ("Available", "Out of Stock") so you can experience the live feed immediately.
- **Smart Radius (Real):** The frontend actually tracks a timer and expands the search radius (e.g. 2km -> 5km) if responses are too slow.
- **WhatsApp Integration (Simulated):** The dashboard toggle and preview are fully designed, but we aren't actually hooking into Meta's API yet.
- **Payments (Simulated):** The UI flow for the ₹15 commitment token is present but bypasses Stripe/Razorpay.

## 🔑 Test Accounts

You can log in right away using these seeded accounts:

- **Customer:** `test@customer.com` / `password`
- **Pharmacy:** `test@pharmacy.com` / `password`
- **Admin:** `admin@medconnect.com` / `password123`
