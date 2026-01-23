import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { Zap, Gauge, Shield, ArrowRight, ShieldCheck, Battery, Sun } from 'lucide-react'

const bikeModels = [
  {
    id: 'j1', // "island-s"
    name: "J1", // "Island S",
    series: "Premium", // "Urban Performance",
    price: "₦1,850,000",
    range: '95', // "95km",
    speed: '45', // "45km/h",
    battery: "4.5",
    image: "https://images.unsplash.com/photo-1593133259633-7111894a0b33?auto=format&fit=crop&q=80&w=800",
    color: "Stealth Black",
    tag: "Best Seller"
  },
  {
    id: 'mainland-pro',
    name: "Mainland Pro",
    series: "Adventure", // "Rugged Utility",
    price: "₦2,100,000",
    range: "110km",
    speed: "50km/h",
    battery: "4.5",
    image: "https://images.unsplash.com/photo-1618762044398-ec1e7e048bbd?auto=format&fit=crop&q=80&w=800",
    color: "Desert Sand",
    tag: "Heavy Duty"
  },
  {
    id: 'gidi-cargo',
    name: "Gidi Cargo",
    series: "Fleet", // "Logistics",
    price: "₦2,450,000",
    range: "80km",
    speed: "35km/h",
    battery: "3.5",
    image: "https://images.unsplash.com/photo-1596131397999-bb0153321556?auto=format&fit=crop&q=80&w=800",
    color: "Safety Yellow",
    tag: "Business"
  },
  {
    id: 'eco-lite',
    name: "Eco Lite",
    series: "Compact", // "Commuter",
    price: "₦1,200,000",
    range: "60km",
    speed: "30km/h",
    battery: "2.5",
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77891?auto=format&fit=crop&q=80&w=800",
    color: "Cloud White",
    tag: "Entry Level"
  },
  {
    id: 'zenith-x',
    name: "Zenith X",
    series: "Premium", // "Premium Grand Tourer",
    price: "₦3,200,000",
    range: "150km",
    speed: "55km/h",
    battery: "4.5",
    image: "https://images.unsplash.com/photo-1605152276897-4f618f831968?auto=format&fit=crop&q=80&w=800",
    color: "Chrome Silver",
    tag: "Limited"
  },
  {
    id: 'cross-lagos',
    name: "Cross Lagos",
    series: "Adventure", // "Off-Road Adventure",
    price: "₦2,300,000",
    range: "100km",
    speed: "48km/h",
    battery: "3.5",
    image: "https://images.unsplash.com/photo-1544191696-4021eeea359a?auto=format&fit=crop&q=80&w=800",
    color: "Jungle Green",
    tag: "Adventure"
  },
  {
    id: 'mini-volt',
    name: "Mini Volt",
    series: "Compact", // "Compact/Folding",
    price: "₦950,000",
    range: "45km",
    speed: "25km/h",
    battery: "2.5",
    image: "https://images.unsplash.com/photo-1595111181413-149f10901e95?auto=format&fit=crop&q=80&w=800",
    color: "Electric Blue",
    tag: "Last Mile"
  },
  {
    id: 'fleet-titan',
    name: "Fleet Titan",
    series: "Fleet", // "Industrial Fleet",
    price: "Custom Quote",
    range: "120km",
    speed: "40km/h",
    battery: "3.5",
    image: "https://images.unsplash.com/photo-1558538337-aab544368de8?auto=format&fit=crop&q=80&w=800",
    color: "Steel Gray",
    tag: "Enterprise"
  }
]

const Models = () => {
  const [filter, setFilter] = useState('All')
  const categories = ['All', 'Compact', 'Adventure', 'Fleet', 'Premium']

  const filteredBikes = filter === 'All'
    ? bikeModels
    : bikeModels.filter(b => b.series === filter)

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header & Filter */}
        <header className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="reveal-up">
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-4">
              THE <span className="text-slate-300 italic">FLEET.</span>
            </h1>
            <p className="text-slate-500 font-medium tracking-widest uppercase text-xs">{bikeModels.length} Machines. 1 Mission.</p>
          </div>
          
          <div className="flex bg-slate-100 p-1.5 rounded-full">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  filter === cat ? 'bg-white text-black shadow-sm' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        {/* Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {filteredBikes.map((bike, idx) => (
            <div 
              key={bike.id} 
              className="group animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-slate-100 mb-6">
                <img 
                  src={bike.image} 
                  alt={bike.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale hover:grayscale-0"
                />
                {bike.tag && (
                  <span className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-xl">
                    {bike.tag}
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <Link to={`/bikes/${bike.id}`} className="w-full bg-white text-black py-4 rounded-full font-bold uppercase text-[10px] tracking-widest text-center">
                    View Details
                  </Link>
                </div>
              </div>

              {/* Text Info */}
              <div className="px-2 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-black tracking-tight group-hover:text-green-600 transition-colors uppercase italic">{bike.name}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{bike.series}</p>
                  </div>
                  <p className="text-lg font-bold tracking-tighter">{bike.price}</p>
                </div>

                {/* Quick Specs HUD */}
                <div className="flex gap-4 pt-4 border-t border-slate-100 mt-4">
                  <div className="flex items-center gap-1.5">
                    <Zap size={14} className="text-green-600" />
                    <span className="text-[11px] font-bold">{bike.range}</span>
                  </div>
                  <div className="flex items-center gap-1.5 border-l border-slate-200 pl-4">
                    <Gauge size={14} className="text-green-600" />
                    <span className="text-[11px] font-bold">{bike.speed}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Tech Banner */}
        <section className="mt-32 bg-slate-950 rounded-[4rem] p-12 md:p-24 text-white overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9] mb-8">
              WHY <span className="text-green-500 italic">CYKLIC?</span>
            </h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <Shield className="shrink-0 text-green-500" size={32} />
                <p className="text-slate-400 text-sm leading-relaxed">
                  <strong>Gidi-Tough Frame:</strong> Every model features reinforced alloy frames and IP67-rated waterproof electronics to handle Lagos rainy seasons.
                </p>
              </div>
              <div className="flex gap-6">
                <Zap className="shrink-0 text-green-500" size={32} />
                <p className="text-slate-400 text-sm leading-relaxed">
                  <strong>Dual-Swap Batteries:</strong> No need for a generator. Swap batteries in 15 seconds or charge directly from your solar inverter.
                </p>
              </div>
            </div>
          </div>
          {/* Decorative SVG/Image of motor structure */}
          <div className="absolute right-0 bottom-0 w-1/2 opacity-20 translate-x-1/4 translate-y-1/4 select-none pointer-events-none">
             <div className="text-[30vw] font-black tracking-tighter">EV</div>
          </div>
        </section>

      </div>
    </div>
  )
}

export const Bike = () => {
  const { model } = useParams()
  const bike = bikeModels.find(b => b.id === model)
  const [selectedColor, setSelectedColor] = useState('Stealth')
  const [riderWeight, setRiderWeight] = useState(75) // kg
  const [terrain, setTerrain] = useState('Flat') // Flat, Hilly
  const [estimatedRange, setEstimatedRange] = useState(95)

  const colors = [
    { name: 'Stealth', hex: '#111111', img: 'https://images.unsplash.com/photo-1593133259633-7111894a0b33' },
    { name: 'Titanium', hex: '#71717a', img: 'https://images.unsplash.com/photo-1618762044398-ec1e7e048bbd' },
    { name: 'Cobalt', hex: '#1d4ed8', img: 'https://images.unsplash.com/photo-1605152276897-4f618f831968' }
  ]

  if (!bike) {
    return <div className="min-h-screen flex items-center justify-center">Bike model not found.</div>
  }

  // Live Range Estimator Logic
  useEffect(() => {
    let baseRange = 120 // Max theoretical
    const weightImpact = (riderWeight - 60) * 0.4
    const terrainImpact = terrain === 'Hilly' ? 15 : 0
    setEstimatedRange(Math.max(40, Math.round(baseRange - weightImpact - terrainImpact)))
  }, [riderWeight, terrain])

  return (
    <div className="bg-white min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* 1. Left: Dynamic Image Gallery */}
          <div className="sticky top-32">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-[#f5f5f7]">
              <img 
                src={`${colors.find(c => c.name === selectedColor)?.img}?auto=format&fit=crop&q=80&w=1200`} 
                alt={bike.name}
                className="w-full h-full object-cover animate-in fade-in duration-700"
              />
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full flex gap-4 shadow-xl">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">360° Vision</span>
              </div>
            </div>
            
            {/* Engineering Highlights */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square bg-slate-50 rounded-3xl border border-slate-100 hover:border-green-200 transition-colors"></div>
              ))}
            </div>
          </div>

          {/* 2. Right: Configuration Studio */}
          <div className="space-y-12">
            <header>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-green-600 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">In Stock: VI Warehouse</span>
              </div>
              <h1 className="text-6xl font-black tracking-tighter uppercase italic italic">{bike.name}</h1>
              <p className="text-2xl font-bold tracking-tighter mt-2 text-slate-500">{bike.price}</p>
            </header>

            {/* Range Estimator Interactive Tool */}
            <div className="bg-slate-950 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-green-500">Range Physics Engine</h3>
                  <div className="flex items-center gap-2">
                    <Battery className="text-green-500" size={18} />
                    <span className="text-2xl font-black tabular-nums">{estimatedRange} KM</span>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      <span>Rider Weight: {riderWeight}kg</span>
                    </div>
                    <input 
                      type="range" min="50" max="150" value={riderWeight} 
                      onChange={(e) => setRiderWeight(Number(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-full appearance-none accent-green-500 cursor-pointer" 
                    />
                  </div>

                  <div className="flex gap-4">
                    {['Flat', 'Hilly'].map(t => (
                      <button 
                        key={t}
                        onClick={() => setTerrain(t)}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                          terrain === t ? 'bg-green-600 border-green-600' : 'bg-transparent border-white/10 hover:border-white/30'
                        }`}
                      >
                        {t} Terrain
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Color Swatch Selector */}
            <div className="space-y-6">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Select Finish: <span className="text-black">{selectedColor}</span></p>
              <div className="flex gap-4">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-12 h-12 rounded-full p-1 border-2 transition-all ${
                      selectedColor === color.name ? 'border-green-600 scale-110' : 'border-transparent'
                    }`}
                  >
                    <div className="w-full h-full rounded-full" style={{ backgroundColor: color.hex }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Specs Bento */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <Gauge className="text-green-600 mb-4" size={24} />
                <p className="text-[10px] font-bold uppercase text-slate-400">Peak Speed</p>
                <p className="text-xl font-black italic">{bike.speed} KM/H</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <Zap className="text-blue-600 mb-4" size={24} />
                <p className="text-[10px] font-bold uppercase text-slate-400">Battery</p>
                <p className="text-xl font-black italic">{bike.battery} KWH</p>
              </div>
            </div>

            {/* CTA Group */}
            <div className="space-y-4 pt-8">
              <button className="w-full bg-black text-white py-6 rounded-full font-black uppercase text-xs tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-95 shadow-2xl">
                Add to Cart <ArrowRight size={16} />
              </button>
              <div className="flex items-center justify-center gap-6 py-4">
                 <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <ShieldCheck size={14} className="text-green-600" /> 2yr Warranty
                 </div>
                 <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <Sun size={14} className="text-blue-600" /> Solar Ready
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Deep Dive */}
        <section className="mt-40">
           <div className="text-center mb-20">
             <h2 className="text-5xl font-black tracking-tighter">ENGINEERED FOR <span className="text-blue-600 italic">GIDIPULSE.</span></h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
             <div className="space-y-6 p-10 bg-slate-50 rounded-[3rem]">
               <h3 className="text-2xl font-black italic uppercase">Thermal Management</h3>
               <p className="text-slate-500 leading-relaxed">The {bike.name} features an innovative passive cooling array. Designed for the 35°C+ Lagos heat, our motor casing dissipates heat 40% faster than standard commuters, ensuring no power drop-off in gridlock.</p>
             </div>
             <div className="space-y-6 p-10 bg-slate-50 rounded-[3rem]">
               <h3 className="text-2xl font-black italic uppercase">Gidi-Safe Braking</h3>
               <p className="text-slate-500 leading-relaxed">Hydraulic disc brakes with oversized rotors provide absolute control during rainy season floods or sudden third-mainland bridge stops. Safety isn't an option; it's the foundation.</p>
             </div>
           </div>
        </section>

      </div>
    </div>
  )
}

export default Models