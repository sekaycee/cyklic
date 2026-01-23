import {
  Wrench,
  Users,
  Zap,
  ShieldCheck,
  MessageCircle,
  Clock,
  Plus,
  ArrowUpRight
} from 'lucide-react'

const CyklicCare = () => {
  const benefits = [
    {
      title: "90-Min Rescue",
      desc: "Stranded? Our 'Gidi-Guard' mobile mechanics reach any point in the Island or Ikeja within 90 minutes.",
      icon: <Clock className="text-green-600" />,
      color: "bg-green-50"
    },
    {
      title: "Charge Network",
      desc: "Free access to 50+ Cyklic Power Hubs across Lagos. Just swap your battery and keep moving.",
      icon: <Zap className="text-yellow-600" />,
      color: "bg-yellow-50"
    },
    {
      title: "Annual Tune-Up",
      desc: "Two comprehensive safety inspections per year included in every Cyklic purchase.",
      icon: <Wrench className="text-slate-900" />,
      color: "bg-slate-100"
    },
    {
      title: "The Gidi-Link",
      desc: "Exclusive access to our 'Riders-Only' WhatsApp community and weekend group cruises.",
      icon: <Users className="text-green-600" />,
      color: "bg-green-50"
    }
  ]

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header Section */}
        <header className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10">
          <div className="reveal-up">
            <span className="text-green-600 font-black uppercase text-[10px] tracking-[0.4em] mb-4 block">Membership</span>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-6">
              CYKLIC <br />
              <span className="text-slate-300 italic">CARE.</span>
            </h1>
            <p className="text-xl text-slate-500 font-medium max-w-xl">
              Buying a bike is just the beginning. We’ve built an infrastructure of support to keep you moving through the Gidi pulse.
            </p>
          </div>
          <button className="bg-black text-white px-10 py-5 rounded-full font-black uppercase text-[10px] tracking-widest flex items-center gap-3 hover:bg-slate-800 transition-all shadow-xl">
            Register Your Bike <Plus size={16} />
          </button>
        </header>

        {/* Benefits Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {benefits.map((item, idx) => (
            <div
              key={idx}
              className="p-10 rounded-[3rem] border border-slate-100 flex flex-col justify-between hover:shadow-2xl hover:border-green-100 transition-all duration-700 group"
            >
              <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <div>
                <h3 className="text-2xl font-black italic uppercase mb-4 tracking-tight">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Support Access Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32">
          {/* Live Support */}
          <div className="lg:col-span-2 bg-slate-950 rounded-[3.5rem] p-12 text-white relative overflow-hidden">
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <h2 className="text-4xl font-black tracking-tighter mb-4 uppercase italic">Live Support</h2>
                <p className="text-slate-400 max-w-md mb-12">Our Lagos-based experts are ready to assist with tech specs, route planning, or battery health diagnostics.</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <button className="bg-green-600 px-8 py-4 rounded-full font-bold uppercase text-[10px] tracking-widest flex items-center gap-2 hover:bg-green-500 transition">
                  <MessageCircle size={16} /> WhatsApp Support
                </button>
                <button className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-white/20 transition">
                  Schedule a Visit
                </button>
              </div>
            </div>
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-600/20 blur-[100px]" />
          </div>

          {/* Warranty Card */}
          <div className="bg-[#f5f5f7] rounded-[3.5rem] p-12 border border-slate-200 group">
            <ShieldCheck size={48} className="text-green-600 mb-8" />
            <h3 className="text-2xl font-black italic uppercase mb-4">The 2026 Guarantee</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">2-year warranty on your motor and battery. 5-year warranty on the frame. No questions asked.</p>
            <a href="/terms" className="text-xs font-black uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
              Read Warranty Terms <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* Community Pulse Section */}
        <section className="bg-white border-t border-slate-100 pt-32">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
            <h2 className="text-5xl font-black tracking-tighter uppercase italic">Community <span className="text-slate-300">Pulse.</span></h2>
            <div className="flex gap-4">
              <div className="text-center">
                <p className="text-3xl font-black tracking-tight">2.4k</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Active Riders</p>
              </div>
              <div className="w-px h-10 bg-slate-200"></div>
              <div className="text-center">
                <p className="text-3xl font-black tracking-tight">12</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Gidi Hubs</p>
              </div>
            </div>
          </div>

          {/* Featured Community Member */}
          <div className="relative rounded-[3rem] h-[500px] overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1500"
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
              alt="Cyklic Riders Lagos"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-12 flex flex-col justify-end">
              <span className="bg-green-600 text-white w-fit text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">Rider Story</span>
              <h3 className="text-white text-4xl font-black tracking-tighter mb-4 max-w-xl">"Commuting from Ikorodu used to be a nightmare. Now, it's my favorite part of the day."</h3>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">— Segun A., Cyklic Mainland Pro User</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}

export default CyklicCare