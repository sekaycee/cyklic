import { useState } from 'react'
import { Cookie, Settings, ShieldCheck, BarChart3, Target, Info, X, Check } from 'lucide-react'
import { Link } from 'react-router'

interface Preferences {
  essential: boolean
  analytics: boolean
  experience: boolean
  marketing: boolean
}

type PreferenceKey = keyof Preferences

export const CookieSettings = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [preferences, setPreferences] = useState<Preferences>({
    essential: true, // Always true
    analytics: false,
    experience: true,
    marketing: false,
  })

  const [isSaved, setIsSaved] = useState(false)

  const handleSave = () => {
    setIsSaved(true)
    setTimeout(() => {
      setIsSaved(false)
      onClose()
    }, 1500)
  }

  if (!isOpen) return null

  const togglePreference = (key: PreferenceKey) => {
    if (key === 'essential') return
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">

        {/* Header */}
        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h2 className="text-2xl font-black tracking-tighter uppercase">Privacy Center</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Configure your digital footprint</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Settings List */}
        <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto">

          {/* Preference Item Factory */}
          {[
            { id: 'essential' as const, label: 'Essential', icon: <ShieldCheck size={20} />, desc: 'Necessary for the site to function and for your security.' },
            { id: 'analytics' as const, label: 'Analytics', icon: <BarChart3 size={20} />, desc: 'Helps us optimize Cyklic for Lagos network speeds.' },
            { id: 'experience' as const, label: 'Experience', icon: <Settings size={20} />, desc: 'Remembers your Design Studio configurations and color choices.' },
            { id: 'marketing' as const, label: 'Marketing', icon: <Target size={20} />, desc: 'Tailors our Switch-to-Electric campaigns to your interests.' },
          ].map((item) => (
            <div
              key={item.id}
              onClick={() => togglePreference(item.id)}
              className={`flex items-center gap-6 p-6 rounded-3xl border-2 transition-all cursor-pointer ${preferences[item.id] ? 'border-green-600 bg-green-50/30' : 'border-slate-100 bg-white hover:border-slate-200'
                }`}
            >
              <div className={`p-3 rounded-2xl ${preferences[item.id] ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-sm uppercase tracking-wider">{item.label}</h4>
                  {item.id === 'essential' && (
                    <span className="text-[9px] font-black bg-slate-200 text-slate-500 px-2 py-0.5 rounded-full uppercase">Required</span>
                  )}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>

              {/* Custom Toggle Switch */}
              <div className={`w-12 h-6 rounded-full relative transition-colors ${preferences[item.id] ? 'bg-green-600' : 'bg-slate-200'}`}>
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${preferences[item.id] ? 'left-7' : 'left-1'}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-8 bg-white border-t border-slate-100 flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleSave}
            disabled={isSaved}
            className="flex-1 bg-black text-white py-4 rounded-full font-bold uppercase text-[10px] tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl active:scale-95 disabled:bg-green-600"
          >
            {isSaved ? <><Check size={16} /> Settings Applied</> : 'Confirm My Choices'}
          </button>
          <button
            onClick={() => setPreferences({ essential: true, analytics: true, experience: true, marketing: true })}
            className="px-8 py-4 rounded-full font-bold uppercase text-[10px] tracking-[0.2em] text-slate-400 hover:text-black transition-colors"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  )
}

const CookiesPolicy = () => {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const cookieTypes = [
    {
      title: "Essential Cookies",
      description: "Mandatory for site security and account authentication. These allow you to stay logged into your Cyklic dashboard and manage your fleet.",
      icon: <ShieldCheck className="text-green-600" />,
      status: "Always Active"
    },
    {
      title: "Performance & Analytics",
      description: "Used to understand how Lagos riders interact with our platform. This data helps us optimize loading speeds on slower network connections.",
      icon: <BarChart3 className="text-slate-900" />,
      status: "Optional"
    },
    {
      title: "Experience Preferences",
      description: "These remember your saved configurations in the Design Studio, such as your preferred bike color and regional delivery settings.",
      icon: <Settings className="text-slate-900" />,
      status: "Optional"
    },
    {
      title: "Marketing & Reach",
      description: "Helps us measure the effectiveness of our 'Switch to Electric' campaigns across social platforms.",
      icon: <Target className="text-slate-900" />,
      status: "Optional"
    }
  ]

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-6 font-sans">
      <div className="max-w-5xl mx-auto">

        {/* Header Section */}
        <header className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-slate-50 p-3 rounded-2xl">
              <Cookie className="text-green-600" size={24} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Digital footprint</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 leading-[0.85] mb-8">
            DATA. <br />
            <span className="text-slate-300 italic">REFINED.</span>
          </h1>
          <p className="max-w-xl text-slate-500 text-lg font-medium leading-relaxed">
            We use cookies to create a seamless journey—from your first click in the Design Studio to your daily commute through the Island.
          </p>
        </header>

        {/* Modular Grid of Cookie Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {cookieTypes.map((type, idx) => (
            <div
              key={idx}
              className="p-10 rounded-[2.5rem] border border-slate-100 bg-[#f9f9fb] hover:bg-white hover:shadow-2xl transition-all duration-500"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="p-4 bg-white rounded-2xl shadow-sm">
                  {type.icon}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${type.status === 'Always Active' ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-500'
                  }`}>
                  {type.status}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">{type.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {type.description}
              </p>
            </div>
          ))}
        </div>

        {/* Detailed Explanation Section */}
        <section className="space-y-12 max-w-3xl">
          <div className="border-l-2 border-slate-100 pl-8 py-2">
            <h2 className="text-xl font-bold mb-4">What are cookies?</h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Cookies are small text files stored on your device. They act as a memory for the Cyklic website, allowing us to recognize your browser and serve you the most relevant content, such as your saved Naira savings calculations.
            </p>
          </div>

          <div className="border-l-2 border-slate-100 pl-8 py-2">
            <h2 className="text-xl font-bold mb-4">Managing your preferences</h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              You can choose which cookies to accept through your browser settings or our on-site cookie banner. Disabling certain cookies may impact your ability to use specific features, like the interactive 3D bike configurator.
            </p>
            <button
              onClick={() => setSettingsOpen(true)}
              className="bg-black text-white px-8 py-4 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-slate-800 transition">
              Adjust Cookie Settings
            </button>
            <CookieSettings isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
          </div>
        </section>

        {/* Footer Contact for Compliance */}
        <div className="mt-32 p-10 bg-slate-50 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-100">
          <div className="flex items-center gap-4">
            <Info className="text-green-600" size={24} />
            <p className="text-sm text-slate-600 max-w-md">
              Cyklic is compliant with the **Nigeria Data Protection Act (NDPA)**. For deeper insights into our data practices, visit our Privacy Policy.
            </p>
          </div>
          <Link to="/privacy" className="text-green-600 font-bold text-sm underline underline-offset-4">
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CookiesPolicy