import { Download, FileText, Camera, ExternalLink, Mail, Phone } from 'lucide-react'

const Press = () => {
  const releases = [
    {
      date: "Jan 12, 2026",
      title: "Cyklic Closes ₦1.2B Series A to Expand Solar-Swap Infrastructure in Lagos",
      category: "Financial"
    },
    {
      date: "Nov 20, 2025",
      title: "Announcing the Zenith X: The First E-Bike Capable of Crossing the Third Mainland Bridge in Under 12 Minutes",
      category: "Product"
    },
    {
      date: "Sept 05, 2025",
      title: "Cyklic Partners with Lagos State Government for 'Clean Air Gidi' Initiative",
      category: "Partnership"
    }
  ]

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <header className="mb-24 border-b border-slate-100 pb-16">
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase italic leading-[0.8] mb-8">
            PRESS <br /><span className="text-slate-200">ROOM.</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl font-medium">
            Resources and news for media partners covering the transition to silent, electric mobility in Nigeria.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          
          {/* Left Column: News Feed */}
          <div className="lg:col-span-2 space-y-12">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-green-600 mb-8">Latest Releases</h2>
            {releases.map((item, idx) => (
              <div key={idx} className="group cursor-pointer border-b border-slate-100 pb-12 last:border-0">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">{item.date} — {item.category}</p>
                <h3 className="text-3xl font-black tracking-tight leading-snug group-hover:text-green-600 transition-colors">
                  {item.title}
                </h3>
                <div className="flex gap-4 mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-900 border-b-2 border-black pb-1">Read Full Release</button>
                  <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">Download PDF</button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Media Kit & Assets */}
          <div className="space-y-12">
            <div className="bg-slate-950 rounded-[3rem] p-10 text-white shadow-2xl sticky top-32">
              <h3 className="text-xl font-black italic uppercase mb-8 tracking-tight">Brand Assets</h3>
              
              <div className="space-y-4">
                {[
                  { label: "Download Press Kit", icon: <FileText size={18}/>, meta: "PDF, 12MB" },
                  { label: "High-Res Photography", icon: <Camera size={18}/>, meta: "ZIP, 450MB" },
                  { label: "Brand Logos (SVG)", icon: <Download size={18}/>, meta: "ZIP, 2MB" },
                  { label: "Technical Fact Sheet", icon: <ExternalLink size={18}/>, meta: "Web Link" }
                ].map((asset, i) => (
                  <button key={i} className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group text-left">
                    <div className="flex items-center gap-4">
                      <div className="text-green-500">{asset.icon}</div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest">{asset.label}</p>
                        <p className="text-[9px] text-slate-500 font-bold">{asset.meta}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-white/10">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6">Media Contact</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail size={14} className="text-green-500" />
                    <span className="text-xs font-bold tracking-tight">press@cyklic.energy</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={14} className="text-green-500" />
                    <span className="text-xs font-bold tracking-tight">+234 800-CYKLIC</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Recognition Section */}
        <section className="mt-40 pt-20 border-t border-slate-100">
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-12 text-center">Featured In</p>
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 items-center opacity-40 grayscale hover:grayscale-0 transition-all">
             <div className="text-2xl font-black tracking-tighter italic">TECHCABAL</div>
             <div className="text-2xl font-black tracking-tighter italic">PULSE</div>
             <div className="text-2xl font-black tracking-tighter italic">ARISE NEWS</div>
             <div className="text-2xl font-black tracking-tighter italic">STEARS</div>
             <div className="text-2xl font-black tracking-tighter italic">NTA</div>
           </div>
        </section>
      </div>
    </div>
  )
}

export default Press