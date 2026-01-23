// import { useState } from 'react'
import { MessageSquare, Phone, MapPin, Send, ArrowUpRight, Clock } from 'lucide-react'

const Contact = () => {
  // const [formState, setFormState] = useState({ name: '', email: '', model: 'Island', message: '' })

  return (
    <div className="bg-[#f5f5f7] min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero: Kinetic Typography style */}
        <header className="mb-20">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 leading-[0.9]">
            CONNECT. <br />
            <span className="text-slate-400">START THE RIDE.</span>
          </h1>
          <p className="mt-8 text-slate-500 text-lg max-w-xl font-medium">
            Whether you're looking to electrify your daily commute or need enterprise fleet solutions, our team is ready in the heart of Gidi.
          </p>
        </header>

        {/* Quick Action Cards (Bento Style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <a href="https://wa.me/234..." className="group bg-white p-8 rounded-[2.5rem] flex flex-col justify-between hover:bg-green-50 transition-all duration-500">
            <div className="bg-green-100 w-12 h-12 rounded-2xl flex items-center justify-center text-green-600 mb-12 group-hover:scale-110 transition-transform">
              <MessageSquare size={24} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">WhatsApp Business</p>
              <h3 className="text-xl font-bold flex items-center gap-2">Chat with Sales <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" /></h3>
            </div>
          </a>

          <div className="bg-white p-8 rounded-[2.5rem] flex flex-col justify-between">
            <div className="bg-blue-100 w-12 h-12 rounded-2xl flex items-center justify-center text-blue-600 mb-12">
              <Phone size={24} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Direct Line</p>
              <h3 className="text-xl font-bold">+234 (0) 800 CYKLIC</h3>
            </div>
          </div>

          <div className="bg-slate-950 text-white p-8 rounded-[2.5rem] flex flex-col justify-between shadow-2xl">
            <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-12">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Response Time</p>
              <h3 className="text-xl font-bold italic">Under 60 Minutes</h3>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* 1. The Minimalist Form */}
          <section className="bg-white rounded-[3rem] p-10 md:p-16 shadow-sm">
            <h2 className="text-3xl font-bold mb-10 tracking-tight">Send a message</h2>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative border-b border-slate-200 focus-within:border-black transition-colors py-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-1">Full Name</label>
                  <input type="text" placeholder="Tunde Afolayan" className="w-full bg-transparent outline-none text-lg font-medium placeholder:text-slate-200" />
                </div>
                <div className="relative border-b border-slate-200 focus-within:border-black transition-colors py-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-1">Email Address</label>
                  <input type="email" placeholder="tunde@example.com" className="w-full bg-transparent outline-none text-lg font-medium placeholder:text-slate-200" />
                </div>
              </div>

              <div className="relative border-b border-slate-200 focus-within:border-black transition-colors py-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-1">Model of Interest</label>
                <select className="w-full bg-transparent outline-none text-lg font-medium appearance-none">
                  <option>Island (Urban)</option>
                  <option>Mainland (Rugged)</option>
                  <option>Fleet / Enterprise</option>
                </select>
              </div>

              <div className="relative border-b border-slate-200 focus-within:border-black transition-colors py-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-1">How can we help?</label>
                <textarea rows={4} placeholder="Tell us about your commute..." className="w-full bg-transparent outline-none text-lg font-medium placeholder:text-slate-200 resize-none" />
              </div>

              <button className="group w-full md:w-auto bg-black text-white px-12 py-5 rounded-full font-bold uppercase text-xs tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-95 shadow-xl">
                Send Inquiry <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </section>

          {/* 2. Locations & Experience Center */}
          <section className="space-y-6">
            <div className="bg-white rounded-[3rem] p-10 overflow-hidden relative group">
               <div className="relative z-10">
                  <span className="text-blue-600 font-bold uppercase text-[10px] tracking-widest">Flagship Showroom</span>
                  <h3 className="text-2xl font-bold mt-2">Victoria Island</h3>
                  <p className="text-slate-500 mt-4 leading-relaxed">
                    166 Ozumba Mbadiwe St, <br />
                    Victoria Island, Lagos.
                  </p>
                  <div className="mt-8 flex items-center gap-4 text-sm font-bold">
                    <span className="flex items-center gap-1 text-green-600 underline cursor-pointer"><MapPin size={16}/> Get Directions</span>
                    <span className="text-slate-300">|</span>
                    <span className="text-slate-400">Open 9:00 AM — 6:00 PM</span>
                  </div>
               </div>
               {/* Aesthetic Map Placeholder */}
               <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-100 -rotate-12 translate-x-16 group-hover:rotate-0 group-hover:translate-x-0 transition-all duration-1000 opacity-50" />
            </div>

            <div className="bg-white rounded-[3rem] p-10">
               <span className="text-blue-600 font-bold uppercase text-[10px] tracking-widest">Mainland Service Hub</span>
               <h3 className="text-2xl font-bold mt-2">Ikeja GRA</h3>
               <p className="text-slate-500 mt-4 leading-relaxed">
                 77 Opebi Road, <br />
                 Ikeja, Lagos.
               </p>
               <div className="mt-8 flex items-center gap-4 text-sm font-bold">
                  <span className="flex items-center gap-1 text-green-600 underline cursor-pointer"><MapPin size={16}/> Get Directions</span>
               </div>
            </div>

            {/* Test Ride Banner */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[3rem] p-10 text-white shadow-2xl">
               <h3 className="text-2xl font-bold mb-4">Want to feel the torque?</h3>
               <p className="text-blue-100 mb-8">Schedule a 15-minute test ride around the Island. No pressure, just power.</p>
               <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-blue-50 transition shadow-lg">
                 Book a Test Ride
               </button>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}

export default Contact