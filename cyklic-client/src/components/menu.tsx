import { Link } from 'react-router'
import { X, ArrowRight, Instagram, Twitter, MapPin } from 'lucide-react'

interface MobileMenuProps {
  isOpen: boolean
  toggleMenu: () => void
}

const MobileMenu = ({ isOpen, toggleMenu }: MobileMenuProps) => {
  const menuLinks = [
    { name: "Models", path: "/models" },
    { name: "Services", path: "/services" },
    { name: "Accessories", path: "/accessories" },
    { name: "Naira Savings", path: "/savings", highlight: true },
    { name: "Bike Finder", path: "/finder" },
    { name: "Contact", path: "/contact" },
    { name: "Support", path: "/faq" },
  ]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-white/80 backdrop-blur-3xl animate-in fade-in duration-300">
      {/* Header within Menu */}
      <div className="flex items-center justify-between px-6 h-16">
        <span className="text-xl font-black tracking-tighter uppercase">Cyklic</span>
        <button 
          onClick={toggleMenu}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <X size={28} />
        </button>
      </div>

      {/* Main Navigation Links */}
      <nav className="flex-1 px-8 pt-12">
        <ul className="space-y-6">
          {menuLinks.map((link, index) => (
            <li 
              key={link.name} 
              className="animate-in slide-in-from-bottom-4 duration-500 fill-mode-both"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Link 
                to={link.path} 
                onClick={toggleMenu}
                className={`text-4xl font-bold tracking-tighter flex items-center justify-between group ${
                  link.highlight ? 'text-blue-600' : 'text-slate-900'
                }`}
              >
                {link.name}
                <ArrowRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-slate-300" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer Info (Lagos Context) */}
      <div className="p-8 border-t border-slate-100 space-y-8 bg-white/30">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Flagship Location</p>
            <p className="text-sm font-medium flex items-center gap-1">
              <MapPin size={14} className="text-blue-600" /> Victoria Island, Lagos
            </p>
          </div>
          <div className="flex gap-4">
            <Instagram size={20} className="text-slate-400 hover:text-black transition-colors" />
            <Twitter size={20} className="text-slate-400 hover:text-black transition-colors" />
          </div>
        </div>
        
        <button 
          onClick={toggleMenu}
          className="w-full bg-black text-white py-5 rounded-full font-bold uppercase text-xs tracking-widest shadow-xl active:scale-95 transition-all"
        >
          Book a Test Ride
        </button>
      </div>
    </div>
  )
}

export default MobileMenu