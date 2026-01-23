import { useState, type ReactNode } from "react"
import { Link } from "react-router"
import { ArrowLeft, ArrowRight, Check, Map, RotateCcw, Shield, ShoppingBag, Sparkles, X, Zap } from "lucide-react"

/* const BikeFinderOld = () => {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})

  const questions = [
    { id: 'terrain', q: "Where do you ride most?", options: ["Lagos Island (Flat)", "Mainland (Hilly/Potholes)"] },
    { id: 'need', q: "What's your primary goal?", options: ["Commuting to work", "Last-mile Delivery", "Weekend Leisure"] }
  ];

  const handleSelect = (ans: string) => {
    setAnswers({...answers, [questions[step].id]: ans});
    setStep(step + 1);
  };

  return (
    <div className="h-[80vh] flex items-center justify-center px-6">
      {step < questions.length ? (
        <div className="max-w-xl w-full">
          <span className="text-blue-600 font-bold mb-4 block">Step {step + 1} of 2</span>
          <h2 className="text-3xl font-bold mb-8">{questions[step].q}</h2>
          <div className="space-y-4">
            {questions[step].options.map(opt => (
              <button 
                key={opt}
                onClick={() => handleSelect(opt)}
                className="w-full p-6 border-2 border-slate-100 rounded-2xl text-left hover:border-black transition-all flex justify-between items-center group"
              >
                <span className="font-medium text-lg">{opt}</span>
                <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center animate-in fade-in zoom-in duration-500">
          <h2 className="text-4xl font-bold mb-4">We found your match.</h2>
          <div className="bg-slate-50 p-10 rounded-3xl inline-block">
             <div className="text-6xl mb-4">🚲</div>
             <h3 className="text-2xl font-bold uppercase tracking-tighter">The Cyklic "Eko-Pro"</h3>
             <p className="text-slate-500 mt-2">Heavy-duty suspension for Mainland roads.</p>
             <Link to="/models" className="mt-8 inline-block bg-black text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs">View Details</Link>
          </div>
        </div>
      )}
    </div>
  )
} */

interface QuizOption {
  label: string
  desc: string
  value: string
  icon?: ReactNode
}

interface QuizStep {
  id: string
  question: string
  options: QuizOption[]
}

interface Selections {
  terrain: string
  purpose: string
  distance: string
  priority: string
}

const BikeFinder = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  interface HandleSelect {
    (value: string): void
  }

  const [step, setStep] = useState<number>(0)
  const [selections, setSelections] = useState<Selections>({
    terrain: '',
    purpose: '',
    distance: '',
    priority: ''
  })

  const quizSteps: QuizStep[] = [
    {
      id: 'terrain',
      question: "WHERE WILL YOU SPEND MOST OF YOUR TIME?",
      options: [
        { label: "The Island", desc: "Smooth paved roads (mostly).", value: "island", icon: <Sparkles /> },
        { label: "The Mainland", desc: "Potholes and rugged terrain.", value: "mainland", icon: <Map /> }
      ]
    },
    {
      id: 'purpose',
      question: "WHAT IS THE MISSION?",
      options: [
        { label: "The Commute", desc: "Beating traffic to the office.", value: "commute", icon: <Zap /> },
        { label: "Logistics", desc: "Moving goods or deliveries.", value: "cargo", icon: <ShoppingBag /> },
        { label: "Leisure", desc: "Weekend cruises on the beach.", value: "leisure", icon: <Shield /> }
      ]
    },
    {
      id: 'distance',
      question: "DAILY ROUND TRIP DISTANCE?",
      options: [
        { label: "Short Pulse", desc: "Under 30km (Local runs).", value: "short" },
        { label: "Power Move", desc: "30km - 70km (Island to Mainland).", value: "medium" },
        { label: "Long Haul", desc: "70km+ (Heavy commute).", value: "long" }
      ]
    }
  ]

  const getRecommendation = () => {
    const { terrain, purpose, distance } = selections
    if (purpose === 'cargo') return 'Gidi Cargo'
    if (terrain === 'mainland' || distance === 'long') return 'Mainland Pro'
    if (distance === 'short' && purpose === 'commute') return 'Eco Lite'
    return 'Island S'
  }

  const handleSelect: HandleSelect = (value) => {
    const currentField: keyof Selections = quizSteps[step].id as keyof Selections
    setSelections({ ...selections, [currentField]: value })
    if (step < quizSteps.length - 1) {
      setStep(step + 1)
    } else {
      setStep(100) // Trigger results
    }
  }
  
  const [isSaved, setIsSaved] = useState(false)

  const handleSave = () => {
    setIsSaved(true)
    setTimeout(() => {
      setIsSaved(false)
      onClose()
    }, 1500)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-3xl rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">

        {/* Header */}
        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h2 className="text-2xl font-black tracking-tighter uppercase">Bike Finder</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Get your perfect match</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Progress Indicator */}
        {step < 100 && (
          <div className="mb-12 p-8">
            <div className="flex justify-between items-end mb-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-600">Question {step + 1} of {quizSteps.length}</span>
              <span className="text-xs font-base text-slate-300 italic">Cyklic Guide v1.0</span>
            </div>
            <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-700"
                style={{ width: `${((step + 1) / quizSteps.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {step < 100 ? (
          /* Quiz Interface */
          <div className="p-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h2 className="text-xl md:text-2xl font-black tracking-tighter italic uppercase leading-none mb-12">
              {quizSteps[step].question}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {quizSteps[step].options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleSelect(opt.value)}
                  className="group relative p-10 rounded-[3rem] border-2 border-slate-100 bg-white hover:border-blue-600 transition-all text-left"
                >
                  <div className="flex justify-between items-start mb-16">
                    <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {opt.icon || <ArrowRight size={24} />}
                    </div>
                    <ArrowRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight mb-2 italic">{opt.label}</h3>
                  <p className="text-slate-400 font-medium">{opt.desc}</p>
                </button>
              ))}
            </div>

            {step > 0 && (
              <button
                onClick={() => setStep(step - 1)}
                className="mt-12 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-black transition-colors"
              >
                <ArrowLeft size={14} /> Back
              </button>
            )}
          </div>
        ) : (
          /* Results View */
          <div className="p-8 animate-in zoom-in-95 duration-700 text-center">
            <div className="mb-8 flex justify-center">
              <div className="bg-blue-600 text-white p-6 rounded-[2.5rem] shadow-2xl">
                <Sparkles size={48} />
              </div>
            </div>
            <span className="text-blue-600 font-bold uppercase text-[10px] tracking-[0.4em] mb-4 block">Recommended for You</span>
            <h2 className="text-7xl md:text-9xl font-bold tracking-tighter italic uppercase leading-none mb-10">
              {getRecommendation()}.
            </h2>
            <p className="text-slate-500 max-w-lg mx-auto text-lg mb-12 font-medium">
              Based on your commute from the {selections.terrain}, we’ve matched you with our most durable machine. Built for speed, efficiency, and the Gidi pulse.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/models" className="w-full sm:w-auto bg-black text-white px-12 py-6 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-slate-800 transition-all">
                Configure Yours
              </Link>
              <button
                onClick={() => { setStep(0); setSelections({ terrain: '', purpose: '', distance: '', priority: '' }); }}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-black p-6"
              >
                <RotateCcw size={14} /> Restart Quiz
              </button>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        {/* <div className="p-8 bg-white border-t border-slate-100 flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleSave}
            disabled={isSaved}
            className="flex-1 bg-black text-white py-4 rounded-full font-bold uppercase text-[10px] tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl active:scale-95 disabled:bg-green-600"
          >
            {isSaved ? <><Check size={16} /> Close Finder</> : 'Confirm My Choices'}
          </button>
          <button
            onClick={() => {}}
            className="px-8 py-4 rounded-full font-bold uppercase text-[10px] tracking-[0.2em] text-slate-400 hover:text-black transition-colors"
          >
            Accept All
          </button>
        </div> */}
      </div>
    </div>
  )
}

export default BikeFinder