import { useState } from 'react'
import { ChevronDown, ChevronUp, Zap, Shield, MapPin, CreditCard, Search } from 'lucide-react'

const faqData = [
  {
    category: "Power & Charging",
    icon: <Zap size={20} />,
    questions: [
      {
        q: "How do I charge my Cyklic in a power outage?",
        a: "Our batteries are removable. You can charge them at home or office using a standard wall outlet. We also offer an optional 'SunPower' portable solar mat designed specifically for the Lagos sun, allowing you to charge off-grid."
      },
      {
        q: "How much does a full charge cost on Band A?",
        a: "A full charge for a Cyklic Mainland (0-100%) costs approximately ₦250 - ₦350 based on current 2026 Band A tariffs, providing up to 110km of range."
      }
    ]
  },
  {
    category: "Lagos Terrain & Durability",
    icon: <MapPin size={20} />,
    questions: [
      {
        q: "Can the bike handle Mainland potholes?",
        a: "The Cyklic Mainland model features dual-suspension and reinforced 'Gidi-Tough' puncture-resistant tires specifically engineered for uneven road surfaces and debris."
      },
      {
        q: "Is the bike water-resistant during rainy season?",
        a: "Yes. All Cyklic bikes are IP65 rated. While we don't recommend riding through deep floods on the Island, the motor and battery are sealed against heavy tropical downpours."
      }
    ]
  },
  {
    category: "Security & Tracking",
    icon: <Shield size={20} />,
    questions: [
      {
        q: "What happens if my bike is stolen?",
        a: "Every Cyklic has a hidden GPS transponder. Through the Cyklic App, you can remotely lock the motor and track the live location. We also partner with local recovery services in Lagos."
      }
    ]
  },
  {
    category: "Legal & Logistics",
    icon: <CreditCard size={20} />,
    questions: [
      {
        q: "Do I need a driver's license or LASTMA registration?",
        a: "In Lagos, eBikes with a top speed capped at 25km/h are currently classified as bicycles and do not require a driver's license or plate numbers. Our 'Pro' modes are for private road use only."
      }
    ]
  }
]

const AccordionItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-slate-100 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left group"
      >
        <span className={`text-lg font-medium transition-colors ${isOpen ? 'text-green-600' : 'text-slate-900 group-hover:text-green-600'}`}>
          {question}
        </span>
        {isOpen ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
      </button>
      <div className={`overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <p className="text-slate-500 leading-relaxed max-w-2xl">{answer}</p>
      </div>
    </div>
  )
}

const FAQ = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
            QUESTIONS? <br />
            <span className="text-slate-300 italic">ANSWERS.</span>
          </h1>
          
          {/* Apple-style Search Bar */}
          <div className="relative max-w-md mx-auto mt-10">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search for range, security, or charging..." 
              className="w-full bg-slate-50 border-none rounded-full py-4 pl-12 pr-6 outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm"
            />
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-16">
          {faqData.map((section, idx) => (
            <div key={idx} className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-slate-950 text-white p-2 rounded-lg">
                  {section.icon}
                </div>
                <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400">
                  {section.category}
                </h2>
              </div>
              
              <div className="bg-white rounded-[2.5rem] border border-slate-100 p-2 md:p-8">
                {section.questions.map((item, qIdx) => (
                  <AccordionItem key={qIdx} question={item.q} answer={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Still Have Questions? */}
        <section className="mt-32 bg-slate-950 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Still have questions?</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
              Our support team is available via WhatsApp or at our VI Experience Center.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button className="bg-white text-black px-10 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-slate-200 transition">
                WhatsApp Us
              </button>
              <button className="bg-slate-800 text-white px-10 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-slate-700 transition">
                Email Support
              </button>
            </div>
          </div>
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-600/20 blur-[100px] -translate-y-1/2 translate-x-1/2" />
        </section>
      </div>
    </div>
  )
}

export default FAQ