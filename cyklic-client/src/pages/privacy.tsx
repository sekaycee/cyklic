import { Shield, Lock, Eye, Database, Smartphone, Globe } from 'lucide-react'

const PrivacyPolicy = () => {
  const lastUpdated = "January 22, 2026";

  const sections = [
    {
      title: "Data We Collect",
      icon: <Database size={20} />,
      content: "We collect information to improve your ride. This includes your contact details, payment information through our secure partners, and telemetry data from your Cyklic eBike (speed, battery health, and system diagnostics)."
    },
    {
      title: "Location & GPS",
      icon: <Smartphone size={20} />,
      content: "To power our anti-theft and recovery features in Lagos, we collect precise location data from your bike. This data is encrypted and only accessible by you via the Cyklic App, or by our recovery team upon your explicit request."
    },
    {
      title: "How We Use Data",
      icon: <Eye size={20} />,
      content: "Your data helps us predict maintenance needs before they happen. We do not sell your personal information to third-party advertisers. We use it strictly for service optimization and safety updates."
    },
    {
      title: "Security Measures",
      icon: <Lock size={20} />,
      content: "We employ industry-standard AES-256 encryption for all data at rest. Our servers are monitored 24/7 to ensure the integrity of the Cyklic network."
    },
    {
      title: "Nigerian Data Protection",
      icon: <Globe size={20} />,
      content: "Cyklic operates in full compliance with the Nigeria Data Protection Act (NDPA). You have the right to access, rectify, or request the deletion of your personal data at any time."
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <header className="mb-20 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
            <Shield className="text-green-600" size={32} />
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-slate-400">Legal Standard</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 mb-6">
            PRIVACY. <br />
            <span className="text-slate-300 italic">BY DESIGN.</span>
          </h1>
          <p className="text-slate-500 font-medium italic">Last Updated: {lastUpdated}</p>
        </header>

        {/* Policy Body */}
        <div className="space-y-16">
          <section className="prose prose-slate max-w-none">
            <p className="text-xl leading-relaxed text-slate-600 font-light">
              At Cyklic, we believe privacy is a fundamental human right. As we move Lagos toward a sustainable future, we are committed to protecting the data that makes your journey possible.
            </p>
          </section>

          {/* Structured Bento Grid for Policy Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sections.map((section, index) => (
              <div 
                key={index} 
                className="p-8 rounded-[2.5rem] bg-[#f5f5f7] border border-transparent hover:border-slate-200 transition-all group"
              >
                <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center text-slate-900 mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {section.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 tracking-tight">{section.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          {/* Contact for Privacy Rights */}
          <section className="mt-20 p-10 rounded-[3rem] border-2 border-slate-100 bg-white">
            <h2 className="text-2xl font-bold mb-4 tracking-tight">Data Rights Inquiries</h2>
            <p className="text-slate-500 mb-6">
              To request a copy of your data or to exercise your rights under the NDPA, please contact our Data Protection Officer.
            </p>
            <a 
              href="mailto:privacy@cyklic.com" 
              className="inline-block bg-black text-white px-8 py-4 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-slate-800 transition shadow-lg"
            >
              Contact DPO
            </a>
          </section>
        </div>

        {/* Footer Note */}
        <footer className="mt-24 pt-12 border-t border-slate-100 text-center">
          <p className="text-slate-400 text-xs uppercase tracking-[0.2em] font-bold">
            Cyklic Nigeria — Moving Gidi Safely
          </p>
        </footer>
      </div>
    </div>
  )
}

export default PrivacyPolicy