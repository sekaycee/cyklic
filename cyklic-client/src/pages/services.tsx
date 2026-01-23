import { Wrench, MapPin, Smartphone, ShieldCheck, Zap, Clock } from 'lucide-react'

const Services = () => {
  return (
    <div className="bg-slate-950 text-slate-100">
      {/* Hero Section: Minimalist & Bold */}
      <section className="pt-32 pb-20 px-6 border-b border-slate-600">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-green-600 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">
            Cyklic Care
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            {/* The workshop that <br /> comes to you. */}
            We don't just build bikes. <br /> <span className='text-slate-500'>We keep you moving.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Lagos is unpredictable. Your ride shouldn’t be. Our mobile mechanic fleet covers the Island and Mainland with 90-minute response times.
          </p>
        </div>
      </section>

      {/* The Fleet Feature Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="rounded-[3rem] overflow-hidden shadow-2xl bg-black aspect-square md:aspect-video flex items-center justify-center relative">
            {/* Imagine a sleek, branded Cyklic repair van or eBike with a tool chest */}
            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80"
              alt="Cyklic Mobile Mechanic"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-12 text-white">
              <h3 className="text-2xl font-bold">The Gidi-Guard Fleet</h3>
              <p className="text-slate-300">Customized eBikes equipped with full diagnostic kits.</p>
            </div>
          </div>

          <div className="space-y-12 pl-0 md:pl-12">
            <div className="flex gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-sm h-fit">
                <MapPin className="text-green-600" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Island & Mainland Coverage</h4>
                <p className="text-slate-500">From Lekki Phase 1 to Ikeja GRA, our response time is under 90 minutes. We navigate through gridlock to reach your doorstep.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-sm h-fit">
                <Smartphone className="text-green-600" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Live Tracking</h4>
                <p className="text-slate-500">Book via the Cyklic app and track your mechanic in real-time. Transparent, predictable, and stress-free.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-sm h-fit">
                <Wrench className="text-green-600" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Full Diagnostics</h4>
                <p className="text-slate-500">95% of repairs—from brake bleeding to software updates—are completed on-site. No need for a tow truck.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Plans - Apple Style Pricing */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight">Cyklic Membership</h2>
          <p className="text-slate-500 mt-4">Predictable maintenance for a smooth ride.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Plan 1 */}
          <div className="p-10 rounded-[2.5rem] bg-slate-800 border border-slate-700 hover:border-slate-600 transition-all flex flex-col">
            <h3 className="text-lg font-bold uppercase tracking-widest text-slate-400 mb-2">Pay-as-you-go</h3>
            <p className="text-4xl font-bold mb-8">Free</p>
            <ul className="space-y-4 mb-10 text-slate-600 flex-grow">
              <li className="flex items-center gap-2"><Clock size={16} /> Scheduled appointments</li>
              <li className="flex items-center gap-2"><Wrench size={16} /> Parts & Labor billed</li>
              <li className="flex items-center gap-2 opacity-30"><ShieldCheck size={16} /> Priority Booking</li>
            </ul>
            <button className="w-full py-4 rounded-full border border-slate-900 font-bold hover:bg-slate-900 hover:text-white transition">Book a fix</button>
          </div>

          {/* Plan 2 - Featured */}
          <div className="p-10 rounded-[2.5rem] bg-slate-600 text-white shadow-2xl scale-105 relative z-10 flex flex-col">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-600 text-[10px] font-bold uppercase px-4 py-1 rounded-full tracking-widest">Most Popular</span>
            <h3 className="text-lg font-bold uppercase tracking-widest text-slate-500 mb-2">Cyklic Care+</h3>
            <p className="text-4xl font-bold mb-2">₦12,500 <span className="text-sm font-normal text-slate-400">/mo</span></p>
            <ul className="space-y-4 mb-10 text-slate-300 flex-grow">
              <li className="flex items-center gap-2"><Zap size={16} className="text-green-500" /> Priority response</li>
              <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-green-500" /> Quarterly deep-service</li>
              <li className="flex items-center gap-2"><Wrench size={16} className="text-green-500" /> Free labor on all repairs</li>
              <li className="flex items-center gap-2"><MapPin size={16} className="text-green-500" /> Roadside recovery</li>
            </ul>
            <button className="w-full py-4 rounded-full bg-slate-800 text-slate-200 font-bold hover:bg-slate-900 transition">Go Premium</button>
          </div>

          {/* Plan 3 */}
          <div className="p-10 rounded-[2.5rem] bg-slate-800 border border-slate-700 hover:border-slate-600 transition-all flex flex-col">
            <h3 className="text-lg font-bold uppercase tracking-widest text-slate-400 mb-2">Enterprise</h3>
            <p className="text-4xl font-bold mb-8 italic">Custom</p>
            <ul className="space-y-4 mb-10 text-slate-600 flex-grow">
              <li className="flex items-center gap-2"><Wrench size={16} /> Fleet management</li>
              <li className="flex items-center gap-2"><ShieldCheck size={16} /> On-site spare parts kit</li>
              <li className="flex items-center gap-2"><Clock size={16} /> 24/7 dedicated support</li>
            </ul>
            <button className="w-full py-4 rounded-full border border-slate-900 font-bold hover:bg-slate-900 hover:text-white transition">Contact Sales</button>
          </div>
        </div>
      </section>

      {/* Trust Quote / Outro */}
      <section className="py-32 bg-white text-center px-6">
        <div className="max-w-3xl mx-auto">
          <blockquote className="text-3xl md:text-4xl text-slate-800 font-medium tracking-tight leading-snug">
            "The goal wasn't just to build the best eBike in Nigeria, but to ensure that owning one is as effortless as riding one."
          </blockquote>
          <p className="mt-8 text-slate-400 font-bold uppercase tracking-[0.3em] text-xs">— Tunde Cyklic, CEO</p>
        </div>
      </section>
    </div>
  )
}

export default Services