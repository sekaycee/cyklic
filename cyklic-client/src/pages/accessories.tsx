import { useState } from 'react'
import { Plus, ShieldCheck, Zap } from 'lucide-react'

const products = [
  {
    id: 1,
    name: "Cyklic UltraLock",
    category: "Security",
    price: "45,000",
    image: "https://images.unsplash.com/photo-1583394838336-acd977730f8a?auto=format&fit=crop&q=80&w=400",
    tag: "Essential",
  },
  {
    id: 2,
    name: "SunPower Portable Panel",
    category: "Power",
    price: "120,000",
    image: "https://images.unsplash.com/photo-1509391366360-fe5bb584850a?auto=format&fit=crop&q=80&w=400",
    tag: "New",
  },
  {
    id: 3,
    name: "Island Commuter Pannier",
    category: "Storage",
    price: "35,000",
    image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?auto=format&fit=crop&q=80&w=400",
    tag: null,
  },
  {
    id: 4,
    name: "Neural Helmet v2",
    category: "Safety",
    price: "55,000",
    image: "https://images.unsplash.com/photo-1557053512-4f707f168f69?auto=format&fit=crop&q=80&w=400",
    tag: "Best Seller",
  },
  {
    id: 5,
    name: "Fast Charge Brick (120W)",
    category: "Power",
    price: "28,500",
    image: "https://images.unsplash.com/photo-1619130002160-c41934c97977?auto=format&fit=crop&q=80&w=400",
    tag: null,
  },
  {
    id: 6,
    name: "Handlebar Phone Mount",
    category: "Utility",
    price: "15,000",
    image: "https://images.unsplash.com/photo-1586214614131-01103c200740?auto=format&fit=crop&q=80&w=400",
    tag: null,
  }
]

const Accessories = () => {
  const [filter, setFilter] = useState('All')
  const categories = ['All', 'Security', 'Power', 'Storage', 'Safety']

  const filteredProducts = filter === 'All'
    ? products
    : products.filter(p => p.category === filter)

  return (
    <div className="bg-[#f5f5f7] min-h-screen pt-30 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="mb-16">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6">
            Mix. Match. <br /><span className="text-slate-400">Ride your way.</span>
          </h1>

          {/* Horizontal Filter - Apple Style */}
          <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === cat
                    ? 'bg-black text-white shadow-lg'
                    : 'bg-white text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-[2.5rem] p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between overflow-hidden"
            >
              {product.tag && (
                <span className="absolute top-8 left-8 text-[10px] font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-3 py-1 rounded-full z-10">
                  {product.tag}
                </span>
              )}

              <div className="aspect-square flex items-center justify-center mb-8">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div>
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{product.name}</h3>
                    <p className="text-slate-500 text-sm">{product.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">₦{product.price}</p>
                    <button className="mt-2 bg-slate-100 p-2 rounded-full hover:bg-black hover:text-white transition-colors">
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lagos Support Banner */}
        <section className="mt-24 bg-black text-white rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between overflow-hidden relative">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-4xl font-bold mb-6 italic tracking-tighter">Designed for the Gidi hustle.</h2>
            <p className="text-slate-400 text-lg mb-8">
              From anti-theft tracking to rainy season mudguards, our accessories are tested on the streets of Victoria Island and Yaba.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-sm font-bold uppercase">
                <ShieldCheck className="text-blue-500" /> 2-Year Warranty
              </div>
              <div className="flex items-center gap-2 text-sm font-bold uppercase">
                <Zap className="text-yellow-500" /> Mainland Delivery
              </div>
            </div>
          </div>
          <div className="mt-12 md:mt-0 opacity-20 md:opacity-100 transform md:scale-125">
            {/* Abstract bike part or icon decoration */}
            <div className="w-64 h-64 border-4 border-slate-800 rounded-full flex items-center justify-center">
              <div className="w-48 h-48 border-4 border-slate-700 rounded-full" />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Accessories