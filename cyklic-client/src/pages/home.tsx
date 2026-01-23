/* import { Link } from "react-router"

const Home = () => (
  <div className="relative h-screen bg-white overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1593133259633-7111894a0b33?auto=format&fit=crop&q=80" className="w-full h-full object-cover opacity-90" alt="Lagos" />
    </div>
    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white bg-black/30">
      <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 animate-up">CYKLIC ONE</h1>
      <p className="text-xl md:text-2xl font-light tracking-wide mb-8">Move through Lagos. Undisturbed.</p>
      <div className="flex space-x-4">
        <Link to="/models" className="bg-white text-black px-12 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-slate-200 transition">Order Now</Link>
        <Link to="/finder" className="bg-black/20 backdrop-blur-md border border-white/30 text-white px-12 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-black transition">Test Ride</Link>
      </div>
    </div>
  </div>
)

export default Home */

import { useState } from 'react'
import { Link } from 'react-router'
import { ChevronRight, ArrowRight, Zap, Leaf, ShieldCheck } from 'lucide-react'
import BestSellers from '../components/bestsellers'

// --- Sub-Component: Integrated Savings Section ---
const SavingsSection = () => {
  const [km, setKm] = useState(30)
  const PETROL_PRICE = 1150; // per litre in NGN
  const CAR_LITRE_PER_KM = 0.1 // 10km per litre
  const monthlySavings = ((km * CAR_LITRE_PER_KM * PETROL_PRICE) - (km * 5)) * 22

  return (
    <section className="py-32 px-6 bg-slate-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-5xl font-bold tracking-tighter mb-6">
            The math is simple. <br />
            <span className="text-slate-500">The gains are massive.</span>
          </h2>
          <p className="text-slate-400 text-lg mb-12 max-w-md">
            With petrol prices fluctuating, switching to electric isn't just better for the air—it's better for your wallet.
          </p>
          
          <div className="space-y-8">
            <div>
              <div className="flex justify-between text-sm uppercase tracking-widest mb-4 font-bold">
                <span>Daily Commute</span>
                <span className="text-green-500">{km} KM</span>
              </div>
              <input 
                type="range" min="5" max="100" value={km} 
                onChange={(e) => setKm(+e.target.value)}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-green-500"
              />
            </div>
            
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
              <p className="text-slate-500 text-xs uppercase tracking-[0.2em] mb-2 font-bold">Estimated Monthly Savings</p>
              <p className="text-6xl font-black tracking-tighter text-white">
                ₦{Math.round(monthlySavings).toLocaleString()}
              </p>
              <p className="text-slate-500 text-sm mt-4 italic">*Based on average 2026 fuel and Band A electricity tariffs in Lagos.</p>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="absolute -inset-4 bg-green-500/10 blur-3xl rounded-full"></div>
          <img 
            src="https://images.unsplash.com/photo-1620361251910-c41934c97977?auto=format&fit=crop&q=80" 
            alt="Cyklic Battery" 
            className="relative rounded-[3rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </div>
    </section>
  )
}

// --- Sub-Component: Integrated Bike Finder (Apple-Style Card) ---
const FinderSection = () => {
  return (
    <section className="py-32 px-6 bg-white text-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="bg-slate-100 rounded-[3rem] p-12 md:p-24 flex flex-col md:flex-row items-center justify-between overflow-hidden">
          <div className="max-w-lg mb-12 md:mb-0">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Which Jovico Bike is <br /> right for you?</h2>
            <p className="text-slate-500 text-lg mb-10">
              Answer a few questions about your Lagos commute and we’ll find your perfect electric match.
            </p>
            <Link 
              to="/finder" 
              className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-900 text-white px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:gap-4 transition-all"
            >
              Take the Quiz <ArrowRight size={16} />
            </Link>
          </div>
          <div className="relative w-full md:w-1/2 flex justify-center">
            <div className="w-64 h-64 bg-slate-200 rounded-full animate-pulse blur-2xl absolute"></div>
            <img 
              src="https://images.unsplash.com/photo-1593133259633-7111894a0b33?auto=format&fit=crop&q=80" 
              className="relative z-10 w-full max-w-sm drop-shadow-2xl"
              alt="Cyklic Finder"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

// --- Main Home Component ---
const Home = () => {
  return (
    <div className="overflow-x-hidden">
      {/* 1. Full-Height Hero */}
      <section className="relative h-screen flex items-center justify-center bg-slate-950">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay loop muted playsInline 
            className="w-full h-full object-cover opacity-60"
          >
            <source src="https://path-to-your-cinematic-video.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-white text-6xl md:text-8xl font-black tracking-tighter mb-6">
            CYKLIC
          </h1>
          <p className="text-white/80 text-xl md:text-2xl font-light tracking-wide mb-10 max-w-2xl mx-auto leading-relaxed">
            Engineered for the Island. Rugged for the Mainland. <br />
            Powered by the Sun.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link to="/models" className="bg-white text-black px-12 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-slate-200 transition shadow-xl">
              Shop Models
            </Link>
            <Link to="/services" className="bg-slate-900 backdrop-blur-xl border border-slate-800 text-white px-12 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-black transition">
              Learn Service
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white animate-bounce">
          <p className="text-[10px] uppercase tracking-[0.5em] opacity-50">Scroll to Explore</p>
        </div>
      </section>

      {/* 2. Brand Value Props */}
      <section className="py-24 px-6 border-b border-slate-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="flex flex-col items-center">
            <Zap className="text-green-600 mb-4" size={32} />
            <h3 className="font-bold text-lg mb-2 uppercase tracking-tighter">Fast Charging</h3>
            <p className="text-slate-500 text-sm">0 to 80% in under 2 hours on any standard outlet.</p>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="text-green-600 mb-4" size={32} />
            <h3 className="font-bold text-lg mb-2 uppercase tracking-tighter">Theft Tracking</h3>
            <p className="text-slate-500 text-sm">GPS integrated directly into the frame. Track via App.</p>
          </div>
          <div className="flex flex-col items-center">
            <Leaf className="text-green-600 mb-4" size={32} />
            <h3 className="font-bold text-lg mb-2 uppercase tracking-tighter">Zero Emission</h3>
            <p className="text-slate-500 text-sm">Contribute to a cleaner Lagos with every pedal stroke.</p>
          </div>
        </div>
      </section>

      {/* 3. Best Sellers */}
      <BestSellers />

      {/* 4. Savings Calculator Integration */}
      <SavingsSection />

      {/* 5. Bike Finder Integration */}
      <FinderSection />

      {/* 6. Final CTA */}
      <section className="py-32 text-center text-slate-500 bg-white">
        <h2 className="text-5xl font-black tracking-tighter mb-8 italic">Ready to ride?</h2>
        <Link to="/models" className="text-green-600 font-bold flex items-center justify-center gap-2 hover:gap-4 transition-all text-xl">
          View all models <ChevronRight />
        </Link>
      </section>
    </div>
  )
}

export default Home