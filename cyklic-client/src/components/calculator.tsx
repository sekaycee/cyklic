/* import { useState } from 'react'

const Calculator = () => {
  const [km, setKm] = useState<number>(25) // Daily commute
  
  // 2026 Projections for Lagos
  const PETROL_PRICE_PER_LITRE = 1150; 
  const CAR_EFFICIENCY = 10; // 10km per litre
  const EBIKE_CHARGE_COST = 250; // Full charge cost on Band A
  const EBIKE_RANGE = 60; // km per charge

  const dailyPetrol = (km / CAR_EFFICIENCY) * PETROL_PRICE_PER_LITRE;
  const dailyElectric = (km / EBIKE_RANGE) * EBIKE_CHARGE_COST;
  const monthlySavings = (dailyPetrol - dailyElectric) * 22; // 22 working days

  return (
    <div className="max-w-3xl mx-auto py-20 px-6">
      <h2 className="text-4xl font-bold mb-2 tracking-tight">Beat the Pump.</h2>
      <p className="text-slate-500 mb-12">See how much you save switching from a car to a Cyklic eBike.</p>
      
      <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl">
        <label className="block text-sm uppercase tracking-widest mb-4">Daily Commute (km)</label>
        <input 
          type="range" min="5" max="100" value={km} 
          onChange={(e) => setKm(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-white"
        />
        <div className="flex justify-between mt-2 font-mono">{km} km</div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 border-t border-slate-700 pt-8">
          <div>
            <p className="text-slate-400 text-sm uppercase">Monthly Fuel Spend</p>
            <p className="text-2xl font-bold">₦{(dailyPetrol * 22).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-green-400 text-sm uppercase">Cyklic Monthly Cost</p>
            <p className="text-2xl font-bold">₦{(dailyElectric * 22).toLocaleString()}</p>
          </div>
        </div>

        <div className="mt-12 bg-white text-black p-6 rounded-2xl text-center">
          <p className="text-sm uppercase font-bold tracking-widest">Monthly Naira Gains</p>
          <p className="text-5xl font-black mt-2">₦{monthlySavings.toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}

export default Calculator */

import { useState } from 'react'
import { TrendingDown, ArrowRight, Info } from 'lucide-react'

const Calculator = () => {
  // 2026 Lagos Economic Variables
  const PETROL_PRICE_PER_LITRE = 1150 
  const BAND_A_KWH_PRICE = 210
  const CAR_MAINTENANCE_PER_KM = 45 // Oil, filters, brake pads
  const CYKLIC_MAINTENANCE_PER_KM = 5 // Minimal wear

  // User Inputs
  const [distance, setDistance] = useState(40) // Daily Round Trip in KM
  const [carEfficiency, setCarEfficiency] = useState(10) // KM per Litre (Lagos Traffic)
  
  // Calculation Logic
  const dailyCarFuel = (distance / carEfficiency) * PETROL_PRICE_PER_LITRE
  const dailyCarMaint = distance * CAR_MAINTENANCE_PER_KM
  const totalDailyCar = dailyCarFuel + dailyCarMaint

  const dailyCyklicPower = (distance / 80) * 1.5 * BAND_A_KWH_PRICE // Approx 1.5kWh for 80km
  const dailyCyklicMaint = distance * CYKLIC_MAINTENANCE_PER_KM
  const totalDailyCyklic = dailyCyklicPower + dailyCyklicMaint

  const dailySavings = totalDailyCar - totalDailyCyklic
  const monthlySavings = dailySavings * 22 // Average work days
  const yearlySavings = monthlySavings * 12

  return (
    <section className="mt-10 py-24 px-2 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="bg-slate-950 rounded-[3.5rem] p-8 md:p-20 text-white overflow-hidden relative">
          
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-600/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
            
            {/* Left: Input Controls */}
            <div className="space-y-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">
                  THE COST OF <br />
                  <span className="text-green-500 italic">WAITING.</span>
                </h2>
                <p className="text-slate-400 text-lg">
                  Adjust the sliders to see how much the Lagos gridlock is costing you in your current petrol vehicle.
                </p>
              </div>

              <div className="space-y-10">
                {/* Distance Slider */}
                <div className="space-y-5">
                  <div className="flex justify-between items-end">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Daily Commute (KM)</label>
                    <span className="text-2xl font-bold">{distance} km</span>
                  </div>
                  <input 
                    type="range" min="5" max="150" value={distance} 
                    onChange={(e) => setDistance(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-green-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-600 font-bold uppercase">
                    <span>Lekki to VI (10km)</span>
                    <span>Ikeja to VI (35km)</span>
                  </div>
                </div>

                {/* Efficiency Slider */}
                <div className="space-y-5">
                  <div className="flex justify-between items-end">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Car Fuel Efficiency (KM/L)</label>
                    <span className="text-2xl font-bold">{carEfficiency} km/L</span>
                  </div>
                  <input 
                    type="range" min="5" max="25" value={carEfficiency} 
                    onChange={(e) => setCarEfficiency(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-green-500"
                  />
                  <p className="text-[10px] text-slate-500 italic">Lagos traffic average is 8-12 km/L</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-6 bg-white/5 rounded-3xl border border-white/10">
                <Info size={20} className="text-green-500 shrink-0" />
                <p className="text-xs text-slate-400 leading-relaxed">
                  Calculations based on 2026 fuel prices (₦1,150/L) and Band A tariffs. Maintenance includes estimated savings on engine oil, filters, and brake wear.
                </p>
              </div>
            </div>

            {/* Right: The Ticker Results */}
            <div className="flex flex-col justify-center">
              <div className="bg-gradient-to-br from-slate-900 to-black p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
                <TrendingDown className="absolute -top-6 -right-6 text-green-500/10 w-48 h-48" />
                
                <div className="relative z-10 space-y-10">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] text-green-500 mb-2">Annual Savings</p>
                    <h3 className="text-7xl font-black tracking-tighter tabular-nums">
                      ₦{Math.round(yearlySavings).toLocaleString()}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                    <div>
                      <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Monthly</p>
                      <p className="text-2xl font-bold tracking-tight">₦{Math.round(monthlySavings).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Per Day</p>
                      <p className="text-2xl font-bold tracking-tight text-green-400">₦{Math.round(dailySavings).toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="pt-6">
                    <button className="w-full bg-green-600 hover:bg-green-500 text-white py-5 rounded-full font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-3 transition-all group">
                      Invest in a Cyklic <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                    <p className="text-center mt-4 text-[10px] text-slate-500 uppercase tracking-widest">
                      Your bike pays for itself in ~14 months
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Calculator