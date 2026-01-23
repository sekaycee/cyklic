import { ShieldCheck, Zap, Frame, Clock, AlertCircle, CheckCircle2 } from 'lucide-react'

const Warranty = () => {
  const coverage = [
    {
      title: "Gidi-Core Components",
      period: "2 Years / 20,000 KM",
      icon: <Zap size={24} className="text-green-600" />,
      items: ["Graphene Battery Cells", "Mid-drive Motor Assembly", "Electronic Control Unit (ECU)", "Digital Cockpit Display"]
    },
    {
      title: "The Skeleton",
      period: "5 Years",
      icon: <Frame size={24} className="text-green-600" />,
      items: ["Aeronautical Grade Alloy Frame", "Front Suspension Forks", "Rear Swingarm", "Main Pivot Bearings"]
    }
  ]

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Hero Section */}
        <header className="mb-24">
          <div className="flex items-center gap-3 mb-8">
            <ShieldCheck className="text-green-600" size={32} />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Cyklic Assurance</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.8] mb-10">
            BUILT TO <br />
            <span className="text-slate-200 italic">ENDURE.</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl leading-relaxed">
            Every Cyklic machine is stress-tested for the humidity and heat of West Africa. Our warranty is our bond that your investment is protected.
          </p>
        </header>

        {/* Major Coverage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-32">
          {coverage.map((section, idx) => (
            <div key={idx} className="bg-[#f5f5f7] rounded-[3.5rem] p-12 border border-transparent hover:border-green-100 transition-all duration-700 group">
              <div className="flex justify-between items-start mb-12">
                <div className="bg-white p-5 rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                  {section.icon}
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Coverage Period</p>
                  <p className="text-2xl font-black tracking-tighter text-green-600 uppercase italic">{section.period}</p>
                </div>
              </div>
              <h3 className="text-3xl font-black italic uppercase mb-8 tracking-tight">{section.title}</h3>
              <ul className="space-y-4">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600 font-medium">
                    <CheckCircle2 size={18} className="text-green-500" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* The "Gidi-Guard" Service Promise */}
        <section className="bg-slate-950 rounded-[4rem] p-12 md:p-24 text-white overflow-hidden relative mb-32">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9] mb-8 uppercase italic">
                NO-STALL <br />SERVICE.
              </h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                Warranty claims in Lagos shouldn't take weeks. With <b>Cyklic Care</b>, if a warranty-covered component fails, our mobile mechanics will swap the part at your home or office within 48 hours.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-green-500" />
                  <span className="text-xs font-bold uppercase tracking-widest">48hr Resolution</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={20} className="text-green-500" />
                  <span className="text-xs font-bold uppercase tracking-widest">Certified Techs</span>
                </div>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-xl">
              <h4 className="text-green-500 font-black uppercase text-[10px] tracking-widest mb-6">What's Excluded?</h4>
              <ul className="space-y-4">
                {[
                  "Normal wear on tires and brake pads",
                  "Damage from unauthorized modifications",
                  "Submersion in floodwaters above 40cm",
                  "Theft (Covered separately by Gidi-Guard)"
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs text-slate-300">
                    <AlertCircle size={14} className="text-slate-500 mt-0.5" /> {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="absolute right-0 top-0 w-64 h-64 bg-green-600/10 blur-[100px]" />
        </section>

        {/* Final CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-8">Need to initiate a claim?</h3>
          <button className="bg-black text-white px-12 py-5 rounded-full font-black uppercase text-[10px] tracking-[0.3em] hover:bg-slate-800 transition-all shadow-xl active:scale-95">
            Contact Claims Dept
          </button>
        </div>

      </div>
    </div>
  )
}

export default Warranty