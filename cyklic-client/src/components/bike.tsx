import { useState } from 'react'
import { Link } from 'react-router'
import { Info, Zap, Gauge, Wind } from 'lucide-react'

type BikeModel = {
  name: string
  tagline: string
  range: string
  topSpeed: string
  accel: string
  price: string
  colors: { name: string; hex: string }[]
}

type BikeModels = {
  [key: string]: BikeModel
}

const bikeModels: BikeModels = {
  "Island": {
    name: "Cyklic Island",
    tagline: "The Urban Essential",
    range: "85km",
    topSpeed: "30km/h",
    accel: "3.2s",
    price: "1,250,000",
    colors: [
      { name: "Pearl White", hex: "#ffffff" },
      { name: "Slate Grey", hex: "#708090" },
      { name: "Obsidian Black", hex: "#000000" }
    ]
  },
  "Mainland": {
    name: "Cyklic Mainland",
    tagline: "Built for the Gidi Hustle",
    range: "110km",
    topSpeed: "45km/h",
    accel: "2.8s",
    price: "1,850,000",
    colors: [
      { name: "Satin Silver", hex: "#C0C0C0" },
      { name: "Deep Navy", hex: "#000080" },
      { name: "Obsidian Black", hex: "#000000" }
    ]
  }
}

export const BikeHero = () => {
  return (
    <section className="relative h-[90vh] bg-slate-950 flex flex-col justify-between items-center overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1593133259633-7111894a0b33?auto=format&fit=crop&q=90&w=2000"
          className="w-full h-full object-cover opacity-70 grayscale"
          alt="Cyklic Model Lineup"
        />
      </div>

      {/* Top Text Content */}
      <div className="relative z-10 pt-32 text-center animate-in fade-in slide-in-from-top-8 duration-1000">
        <h1 className="text-white text-6xl md:text-8xl font-black tracking-tighter mb-4 italic">
          EVOLUTION.
        </h1>
        <p className="text-slate-400 font-medium tracking-widest uppercase text-xs">
          Choose your machine
        </p>
      </div>

      {/* Bottom Spec HUD */}
      <div className="relative z-10 w-full max-w-4xl pb-20 px-6">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex gap-16">
            <div className="text-center">
              <p className="text-white text-3xl font-bold flex items-center gap-2"><Zap className="text-green-500" size={24} /> 110km</p>
              <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-1">Max Range</p>
            </div>
            <div className="text-center border-l border-white/10 pl-16">
              <p className="text-white text-3xl font-bold flex items-center gap-2"><Gauge className="text-green-500" size={24} /> 45km/h</p>
              <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-1">Top Speed</p>
            </div>
          </div>
          <Link to="/models/j1" className="bg-white text-black px-10 py-4 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-slate-200 transition">
            Configure Now
          </Link>
        </div>
      </div>
    </section>
  )
}

export const Configurator = () => {
  const [currentModel, setCurrentModel] = useState("Island")
  const [selectedColor, setSelectedColor] = useState(bikeModels["Island"].colors[0])

  const modelData = bikeModels[currentModel as string]

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-white overflow-hidden">
      {/* 1. Product Stage (Left/Center) */}
      <section className="relative flex-1 bg-[#f9f9f9] flex flex-col items-center justify-center p-12 transition-colors duration-700">
        <div className="absolute top-22 text-center">
          <h1 className="text-4xl font-bold tracking-tight">{modelData.name}</h1>
          <p className="text-slate-500 font-medium">{modelData.tagline}</p>
        </div>

        {/* Dynamic Bike Image Placeholder */}
        <div className="relative w-full max-w-4xl animate-in fade-in zoom-in duration-700">
          {/* In a real app, this would be a high-res PNG or 3D canvas */}
          <div
            className="w-full aspect-[16/9] rounded-3xl transition-all duration-500 shadow-sm"
            style={{ backgroundColor: selectedColor.hex, opacity: 0.1 }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-slate-300 font-black text-9xl uppercase tracking-tighter opacity-20">
              {currentModel}
            </span>
          </div>
        </div>

        {/* Bottom Specs Bar (Tesla Style) */}
        <div className="absolute bottom-12 flex space-x-12 md:space-x-24 items-center animate-up">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-2xl font-semibold">
              <Zap size={20} className="text-slate-400" /> {modelData.range}
            </div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Range (Est.)</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-2xl font-semibold">
              <Gauge size={20} className="text-slate-400" /> {modelData.topSpeed}
            </div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Top Speed</p>
          </div>
          <div className="hidden md:block text-center">
            <div className="flex items-center justify-center gap-1 text-2xl font-semibold">
              <Wind size={20} className="text-slate-400" /> {modelData.accel}
            </div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">0-20 km/h</p>
          </div>
        </div>
      </section>

      {/* 2. Configuration Sidebar (Right) */}
      <aside className="w-full lg:w-[400px] h-full overflow-y-auto border-l border-slate-100 p-10 bg-white">
        <div className="space-y-12">

          {/* Model Selector */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Select Model</h3>
            <div className="grid grid-cols-1 gap-3">
              {Object.keys(bikeModels).map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    setCurrentModel(m);
                    setSelectedColor(bikeModels[m].colors[0]);
                  }}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${currentModel === m ? 'border-black bg-slate-50' : 'border-slate-100 hover:border-slate-300'
                    }`}
                >
                  <div className="flex justify-between font-bold uppercase text-xs tracking-tighter">
                    <span>{m}</span>
                    <span>₦{bikeModels[m].price}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Color Selector */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2 text-center">Paint</h3>
            <p className="text-center text-sm font-medium mb-6">{selectedColor.name}</p>
            <div className="flex justify-center gap-4">
              {modelData.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  style={{ backgroundColor: color.hex }}
                  className={`w-12 h-12 rounded-full border-4 transition-all shadow-inner ${selectedColor.name === color.name ? 'border-green-500 scale-110' : 'border-white'
                    }`}
                />
              ))}
            </div>
          </div>

          {/* Performance Info */}
          <div className="p-6 bg-slate-50 rounded-3xl space-y-4">
            <div className="flex items-start gap-3">
              <Info size={18} className="text-green-600 mt-1" />
              <p className="text-xs text-slate-600 leading-relaxed">
                Prices include 2 years of Cyklic Care+ mobile service coverage within Lagos. Delivery within 14 days for Mainland models.
              </p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="pt-6">
            <button className="w-full py-4 bg-black text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-slate-800 transition shadow-xl">
              Order Your Cyklic
            </button>
            <p className="text-center mt-4 text-[10px] text-slate-400 uppercase tracking-widest">
              Available for delivery in Lagos & Abuja
            </p>
          </div>

        </div>
      </aside>
    </div>
  )
}

const ShowBike = () => {
  return (
    <div></div>
  )
}

export default ShowBike