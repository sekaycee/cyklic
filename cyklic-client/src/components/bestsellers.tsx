import { Star, Zap, Gauge, ArrowRight, TrendingUp } from 'lucide-react'
import { Link } from 'react-router'

const BestSellers = () => {
  const topBikes = [
    {
      id: 'j1',
      name: "Island S",
      tag: "1,200+ Units Sold",
      price: "₦1,850,000",
      stats: "95km Range",
      rating: "4.9",
      img: "https://images.unsplash.com/photo-1593133259633-7111894a0b33?auto=format&fit=crop&q=80&w=800",
      reason: "Perfect for VI to Lekki commutes."
    },
    {
      id: 'mainland-pro',
      name: "Mainland Pro",
      tag: "Rugged King",
      price: "₦2,100,000",
      stats: "110km Range",
      rating: "4.8",
      img: "https://images.unsplash.com/photo-1618762044398-ec1e7e048bbd?auto=format&fit=crop&q=80&w=800",
      reason: "Built for Ikorodu road terrain."
    }
  ]

  return (
    <section className="py-32 bg-[#f5f5f7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="reveal-up">
            <div className="flex items-center gap-2 mb-4">
               <TrendingUp size={16} className="text-green-600" />
               <span className="text-[10px] font-black uppercase tracking-[0.4em] text-green-600">The Leaderboard</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none uppercase italic">
              LAGOS <br /><span className="text-slate-300">FAVORITES.</span>
            </h2>
          </div>
          <Link to="/models" className="flex items-center gap-3 group text-[10px] font-black uppercase tracking-widest pb-2 border-b-2 border-black">
            View All Models <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        {/* Bento-Style Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {topBikes.map((bike) => (
            <div 
              key={bike.id} 
              className="bg-white rounded-[3.5rem] p-4 flex flex-col md:flex-row gap-8 hover:shadow-2xl transition-all duration-700 group border border-transparent hover:border-green-100"
            >
              {/* Product Image */}
              <div className="md:w-1/2 aspect-square rounded-[2.8rem] overflow-hidden bg-slate-100 relative">
                <img 
                  src={bike.img} 
                  alt={bike.name} 
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
                <div className="absolute top-6 left-6 bg-black text-white text-[9px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">
                  {bike.tag}
                </div>
              </div>

              {/* Product Info */}
              <div className="md:w-1/2 flex flex-col justify-between py-8 pr-8 pl-4 md:pl-0">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={12} fill="#2563eb" className="text-green-600" />
                      ))}
                    </div>
                    <span className="text-[10px] font-black text-slate-300">{bike.rating} / 5.0</span>
                  </div>
                  <h3 className="text-4xl font-black tracking-tighter uppercase italic mb-2">{bike.name}</h3>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed mb-6 italic">"{bike.reason}"</p>
                  
                  <div className="flex gap-4 mb-8">
                    <div className="flex items-center gap-2">
                      <Zap size={14} className="text-green-600" />
                      <span className="text-xs font-bold">{bike.stats}</span>
                    </div>
                    <div className="flex items-center gap-2 border-l border-slate-100 pl-4">
                      <Gauge size={14} className="text-green-600" />
                      <span className="text-xs font-bold">Fast Charge</span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-2xl font-black tracking-tighter mb-6">{bike.price}</p>
                  <Link 
                    to={`/bikes/${bike.id}`}
                    className="w-full block text-center bg-slate-950 text-white py-5 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-green-600 transition-colors shadow-xl"
                  >
                    Configure & Buy
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BestSellers