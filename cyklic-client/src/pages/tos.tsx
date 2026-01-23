import { Scale, Zap, ShieldAlert, Truck, CreditCard, ChevronRight } from 'lucide-react';

const TermsOfService = () => {
  const sections = [
    {
      title: "1. Hardware & Ownership",
      icon: <Zap size={20} className="text-green-600" />,
      content: "Ownership of the Cyklic machine transfers upon full payment. For 'Flex-Lease' subscribers, ownership remains with Cyklic until the final buyout. Any unauthorized hardware modifications (battery tampering or motor 'shunting') void the 2-year Gidi-Tough warranty immediately."
    },
    {
      title: "2. The Gidi-Guard Protocol",
      icon: <ShieldAlert size={20} className="text-red-600" />,
      content: "Our bikes feature remote immobilization. You agree that Cyklic may de-authorize motor function in cases of reported theft or significant payment default. We are not liable for vehicle placement after remote locking; the rider is responsible for safe parking before any remote intervention."
    },
    {
      title: "3. Service Level Agreements",
      icon: <Truck size={20} className="text-green-600" />,
      content: "Our 90-minute mobile mechanic response time applies to the Island and Ikeja GRA hubs. Response times may vary during extreme weather or civil disruptions. Maintenance must be performed by Cyklic certified technicians to maintain the safety certification."
    },
    {
      title: "4. Payments & Tariffs",
      icon: <CreditCard size={20} className="text-green-600" />,
      content: "All prices are in Naira (₦). We utilize real-time inflation-adjustment for 'Cyklic-Care' subscription renewals. Refunds are processed within 14 business days, subject to a 5% inspection fee for returned hardware under the FCCPC 2026 guidelines."
    }
  ]

  return (
    <div className="bg-[#f5f5f7] min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Hero Section */}
        <header className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-black text-white p-2 rounded-lg">
              <Scale size={24} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Governance 2026</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 leading-[0.85] mb-8">
            THE RULES. <br />
            <span className="text-slate-400">FAIR & FAST.</span>
          </h1>
          <p className="max-w-xl text-slate-500 text-lg font-medium leading-relaxed">
            By riding with Cyklic, you're entering a partnership. We provide the power; you provide the responsibility. Here is how we move together.
          </p>
        </header>

        {/* The "Legal Bento" Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {sections.map((section, idx) => (
            <div 
              key={idx} 
              className="bg-white p-10 rounded-[3rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-transparent hover:border-green-100 group"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="bg-slate-50 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                  {section.icon}
                </div>
                <span className="text-[10px] font-bold text-slate-300">SECTION 0{idx + 1}</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight text-slate-900">{section.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                {section.content}
              </p>
              <div className="flex items-center gap-2 text-green-600 font-bold text-[10px] uppercase tracking-widest cursor-pointer">
                Detailed Clause <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Provisions (The "Small Print" but Styled) */}
        <section className="bg-white rounded-[3rem] p-10 md:p-16 border border-slate-100">
          <h2 className="text-3xl font-bold mb-10 tracking-tight">Additional Provisions</h2>
          <div className="space-y-12">
            <div>
              <h4 className="font-bold text-slate-900 mb-2 uppercase text-xs tracking-widest">5. Liability Limitation</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Cyklic is not liable for accidents resulting from reckless riding, violation of Lagos State traffic laws, or failure to wear the provided Cyklic safety gear. Total liability is capped at the purchase price of the specific machine involved.
              </p>
            </div>
            <div className="border-t border-slate-50 pt-8">
              <h4 className="font-bold text-slate-900 mb-2 uppercase text-xs tracking-widest">6. Dispute Resolution</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Any disagreements will first be settled via our internal 24-hour mediation. If unresolved, disputes are subject to the exclusive jurisdiction of the Lagos Multi-Door Courthouse (LMDC).
              </p>
            </div>
          </div>
        </section>

        {/* Quick Help Footer */}
        <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-8 bg-slate-900 rounded-[2.5rem] p-10 text-white">
          <div>
            <h3 className="text-xl font-bold mb-2">Need a legal summary?</h3>
            <p className="text-slate-400 text-sm">Download our 1-page "Common Sense" guide for riders.</p>
          </div>
          <button className="bg-white text-black px-10 py-4 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-slate-200 transition whitespace-nowrap">
            Download PDF
          </button>
        </div>
      </div>
    </div>
  )
}

export default TermsOfService