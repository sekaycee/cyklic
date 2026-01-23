import { useState } from 'react'
import { Briefcase, MapPin, Cpu, Truck, Zap, Heart, ArrowRight, Star } from 'lucide-react'

const Careers = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const jobs = [
    { id: 1, title: "Battery Systems Engineer", dept: "Engineering", location: "VI Lab", type: "Full-time" },
    { id: 2, title: "Lead Industrial Designer", dept: "Design", location: "VI Studio", type: "Full-time" },
    { id: 3, title: "Gidi-Guard Fleet Manager", dept: "Logistics", location: "Mainland Hub", type: "Full-time" },
    { id: 4, title: "Senior React Native Engineer", dept: "Software", location: "Remote / Lagos", type: "Full-time" },
    { id: 5, title: "Mobile Service Technician", dept: "Operations", location: "Lekki Hub", type: "Contract" },
    { id: 6, title: "Growth Marketing Lead", dept: "Marketing", location: "VI Office", type: "Full-time" },
  ]

  const categories = ['All', 'Engineering', 'Design', 'Logistics', 'Software', 'Operations']

  const filteredJobs = activeCategory === 'All' 
    ? jobs 
    : jobs.filter(j => j.dept === activeCategory)

  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* 1. Impact Header */}
        <header className="mb-24">
          <div className="flex items-center gap-3 mb-8 reveal-up">
            <span className="bg-green-600 w-3 h-3 rounded-full animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Join the Pulse</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.8] mb-10">
            BUILD THE <br />
            <span className="text-slate-200 italic">FUTURE OF GIDI.</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl leading-relaxed">
            We aren't just building bikes; we are re-engineering how 22 million people move. We need the restless, the bold, and the brilliant.
          </p>
        </header>

        {/* 2. Culture Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
          <div className="md:col-span-2 bg-slate-950 rounded-[3rem] p-12 text-white relative overflow-hidden group">
            <Zap className="absolute -right-10 -bottom-10 text-green-600/20 w-64 h-64 group-hover:scale-110 transition-transform duration-1000" />
            <h3 className="text-3xl font-black italic uppercase mb-6">High Voltage Environment</h3>
            <p className="text-slate-400 max-w-md leading-relaxed">
              We move at the speed of Lagos. At Cyklic, you'll have the autonomy to solve massive infrastructure problems with immediate real-world impact.
            </p>
          </div>
          <div className="bg-green-50 rounded-[3rem] p-12 flex flex-col justify-between border border-green-100">
            <Star className="text-green-600" size={32} />
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight mb-2">Equity & Ownership</h3>
              <p className="text-slate-500 text-sm">Every full-time employee at Cyklic is an owner through our 2026 Stock Option Plan.</p>
            </div>
          </div>
        </section>

        {/* 3. Interactive Job Board */}
        <section>
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <h2 className="text-4xl font-black tracking-tighter italic uppercase">Open <span className="text-slate-300">Roles.</span></h2>
            
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2 bg-slate-100 p-1.5 rounded-3xl">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeCategory === cat ? 'bg-white text-black shadow-md' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <div 
                  key={job.id}
                  className="group bg-white border border-slate-100 p-8 rounded-[2.5rem] flex flex-col md:flex-row md:items-center justify-between hover:border-green-200 hover:shadow-xl transition-all duration-500 cursor-pointer"
                >
                  <div className="space-y-1 mb-4 md:mb-0">
                    <h4 className="text-2xl font-bold tracking-tight group-hover:text-green-600 transition-colors">{job.title}</h4>
                    <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                      <span className="flex items-center gap-1"><Cpu size={12}/> {job.dept}</span>
                      <span className="flex items-center gap-1"><MapPin size={12}/> {job.location}</span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded-full">{job.type}</span>
                    </div>
                  </div>
                  <button className="bg-slate-900 text-white w-12 h-12 rounded-full flex items-center justify-center group-hover:bg-green-600 group-hover:translate-x-2 transition-all">
                    <ArrowRight size={20} />
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
                <p className="text-slate-400 font-bold uppercase tracking-widest">No roles currently open in {activeCategory}.</p>
              </div>
            )}
          </div>
        </section>

        {/* 4. Benefits Section */}
        <section className="mt-40 grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-slate-100 pt-20">
          <div className="space-y-4">
            <Heart className="text-green-600" size={24} />
            <h5 className="font-black uppercase text-xs tracking-widest">Health & Wellness</h5>
            <p className="text-slate-500 text-xs leading-relaxed">Comprehensive HMO covering you and your immediate dependents.</p>
          </div>
          <div className="space-y-4">
            <Zap className="text-green-600" size={24} />
            <h5 className="font-black uppercase text-xs tracking-widest">Cyklic Perk</h5>
            <p className="text-slate-500 text-xs leading-relaxed">Free company e-bike for your daily commute through Lagos.</p>
          </div>
          <div className="space-y-4">
            <Briefcase className="text-green-600" size={24} />
            <h5 className="font-black uppercase text-xs tracking-widest">Growth Fund</h5>
            <p className="text-slate-500 text-xs leading-relaxed">₦500,000 annual budget for your professional development and courses.</p>
          </div>
          <div className="space-y-4">
            <Truck className="text-green-600" size={24} />
            <h5 className="font-black uppercase text-xs tracking-widest">Relocation</h5>
            <p className="text-slate-500 text-xs leading-relaxed">Support for top talent moving to Lagos from across the globe.</p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Careers