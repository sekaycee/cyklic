import { Link } from 'react-router'
import { Zap, ShieldCheck, Leaf, ArrowRight, Play } from 'lucide-react'

const About = () => {
  const values = [
    {
      title: "Gidi-Engineered",
      desc: "We don't just import bikes; we re-engineer them for the humidity, heat, and unpredictable terrain of Lagos.",
      icon: <Zap className="text-green-600" />
    },
    {
      title: "Zero-Fuel Future",
      desc: "Our mission is to decouple Nigerian mobility from petrol price volatility. Energy independence for every rider.",
      icon: <Leaf className="text-green-700" />
    },
    {
      title: "Radical Support",
      desc: "A bike is only as good as the service behind it. Our mobile 'Gidi-Guard' fleet ensures you're never stranded.",
      icon: <ShieldCheck className="text-green-600" />
    }
  ]

  return (
    <div className="bg-white min-h-screen pt-16">
      
      {/* 1. The Manifesto Hero */}
      <section className="py-32 px-6 border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-up">
              <span className="text-green-600 font-black uppercase text-[10px] tracking-[0.4em] mb-6 block">Our Manifesto</span>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] text-slate-900 mb-10">
                SILENCE THE <br />
                <span className="text-slate-300 italic">STREETS.</span>
              </h1>
              <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-lg">
                Cyklic was born on the streets of Lagos. We saw a city that never stops, powered by noise and fumes. We decided it was time for a quieter, cleaner, and more efficient pulse.
              </p>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-green-500/5 blur-[100px] rounded-full group-hover:bg-green-500/10 transition-all"></div>
              <img 
                src="https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=1000" 
                alt="Cyklic Founder Vision" 
                className="relative rounded-[3rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <button className="absolute bottom-10 left-10 bg-white/10 backdrop-blur-xl border border-white/20 text-white p-6 rounded-full hover:scale-110 transition-transform">
                <Play fill="white" size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Problem & Solution (Stats) */}
      <section className="py-32 bg-slate-950 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            <div className="space-y-4">
              <h3 className="text-5xl font-black tracking-tighter">90%</h3>
              <p className="text-slate-400 text-sm uppercase tracking-widest font-bold">Reduction in Commute Costs</p>
              <div className="h-1 w-12 bg-green-600"></div>
            </div>
            <div className="space-y-4">
              <h3 className="text-5xl font-black tracking-tighter">1.2M</h3>
              <p className="text-slate-400 text-sm uppercase tracking-widest font-bold">Tons of CO<sub>2</sub> Removed by 2030</p>
              <div className="h-1 w-12 bg-green-600"></div>
            </div>
            <div className="space-y-4">
              <h3 className="text-5xl font-black tracking-tighter">100%</h3>
              <p className="text-slate-400 text-sm uppercase tracking-widest font-bold">Lagos Energy Sovereign</p>
              <div className="h-1 w-12 bg-green-600"></div>
            </div>
          </div>
        </div>
        {/* Decorative background text */}
        <div className="absolute -bottom-20 -left-10 text-[20vw] font-black text-white/[0.02] select-none pointer-events-none uppercase tracking-tighter">
          LAGOS
        </div>
      </section>

      {/* 3. Our Values (Bento Grid) */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter">BUILT ON <span className="text-green-600 italic">BELIEF.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="p-12 rounded-[3rem] bg-[#f5f5f7] border border-transparent hover:border-green-100 hover:bg-white hover:shadow-2xl transition-all duration-700">
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mb-10 shadow-sm">
                  {v.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4 tracking-tight">{v.title}</h4>
                <p className="text-slate-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Meet the Factory (Design Philosophy) */}
      <section className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
          <div className="flex-1 order-2 md:order-1">
             <img 
               src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80" 
               className="rounded-[3rem] shadow-2xl"
               alt="Cyklic Engineering Process"
             />
          </div>
          <div className="flex-1 order-1 md:order-2 space-y-8">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9]">
              LOCAL SOUL. <br />
              GLOBAL TECH.
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Every Cyklic frame is designed in our Victoria Island studio and assembled with high-performance cells and motors sourced from the world's leading EV innovators. We combine the best of global lithium technology with the ruggedness required for Nigerian roads.
            </p>
            <div className="flex items-center gap-6 pt-4">
              <div className="text-center">
                <p className="font-bold text-2xl">2023</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">Founded</p>
              </div>
              <div className="w-px h-10 bg-slate-200"></div>
              <div className="text-center">
                <p className="font-bold text-2xl">25+</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">Technicians</p>
              </div>
              <div className="w-px h-10 bg-slate-200"></div>
              <div className="text-center">
                <p className="font-bold text-2xl">Lagos</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">Headquarters</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA Join the Movement */}
      <section className="py-40 text-center bg-slate-950 text-white">
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-12 animate-pulse">
          JOIN THE <span className="italic text-green-500">PULSE.</span>
        </h2>
        <Link 
          to="/models" 
          className="inline-flex items-center gap-4 bg-white text-black px-12 py-5 rounded-full font-bold uppercase text-xs tracking-[0.3em] hover:scale-105 transition-all"
        >
          View The Lineup <ArrowRight size={16} />
        </Link>
      </section>

    </div>
  )
}

export default About