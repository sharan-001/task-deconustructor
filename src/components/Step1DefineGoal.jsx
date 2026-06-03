import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Bolt, Flower2, ArrowRight } from 'lucide-react'

function Step1DefineGoal({ objective, setObjective }) {
  const navigate = useNavigate()
  const [inputValue, setInputValue] = useState(objective)
  const [isShaking, setIsShaking] = useState(false)

  const chips = ['Finish Project Alpha', 'Strategic Planning', 'Review Budget']

  const handleNext = () => {
    if (inputValue.trim()) {
      setObjective(inputValue)
      navigate('/subdivision')
    } else {
      setIsShaking(true)
      setTimeout(() => setIsShaking(false), 500)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleNext()
    }
  }

  return (
    <div className="flex-grow flex flex-col items-center justify-center px-6 md:px-12 py-16 animate-fade-in">
      <div className="w-full max-w-[800px] text-center space-y-10">
        
        {/* Stepper Progress bar visual */}
        <div className="flex items-center justify-center gap-2">
          <span className="w-8 h-1.5 bg-[#326085] rounded-full"></span>
          <span className="w-2.5 h-1.5 bg-[#c2c7cf] rounded-full opacity-35"></span>
          <span className="w-2.5 h-1.5 bg-[#c2c7cf] rounded-full opacity-35"></span>
        </div>

        {/* Header Title */}
        <div className="space-y-3">
          <h1 className="font-sans text-4xl md:text-5xl font-bold text-[#191c1f] tracking-tight">
            The Big Picture
          </h1>
          <p className="text-base md:text-lg text-[#42474e] max-w-[600px] mx-auto">
            Reduce the noise. Define your clarity. Start with one single intention.
          </p>
        </div>

        {/* Central Objective Input Deck */}
        <div className="relative group w-full">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#326085]/10 to-[#4a654e]/10 rounded-2xl blur opacity-25 group-focus-within:opacity-100 transition duration-500"></div>
          <div 
            className={`relative bg-white border ${
              isShaking ? 'border-[#ba1a1a] animate-shake' : 'border-[#dfe3e6] focus-within:border-[#326085]'
            } rounded-2xl p-6 md:p-10 transition-all duration-300 shadow-sm`}
          >
            <label 
              htmlFor="goal-entry" 
              className="block font-sans text-xs font-semibold text-[#326085] mb-4 text-left uppercase tracking-widest"
            >
              Step 1: Primary Objective
            </label>
            <input 
              autoFocus
              id="goal-entry"
              type="text"
              placeholder="What is your primary objective today?" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-transparent border-none p-0 text-xl md:text-2xl text-[#191c1f] placeholder:text-[#c2c7cf] focus:outline-none focus:ring-0 text-center md:text-left"
            />
          </div>
        </div>

        {/* Suggestion Chips */}
        <div className="flex flex-wrap justify-center gap-3 opacity-90">
          {chips.map((chipText) => (
            <button
              key={chipText}
              type="button"
              onClick={() => setInputValue(chipText)}
              className="px-4 py-1.5 bg-[#326085]/10 text-[#326085] text-sm font-medium rounded-full cursor-pointer hover:bg-[#326085]/20 transition-all hover:scale-102 active:scale-98"
            >
              {chipText}
            </button>
          ))}
        </div>

        {/* Glassmorphic Description Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          <div className="bg-white/40 backdrop-blur-sm border border-[#c2c7cf]/20 rounded-2xl p-6 flex items-start gap-4 text-left shadow-sm">
            <div className="p-2 bg-[#326085]/10 rounded-xl text-[#326085]">
              <Bolt className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-[#191c1f] mb-1">Momentum Mode</h3>
              <p className="text-sm text-[#42474e] leading-relaxed">
                FocusFlow will prioritize tasks that build immediate deep-work flow.
              </p>
            </div>
          </div>
          
          <div className="bg-white/40 backdrop-blur-sm border border-[#c2c7cf]/20 rounded-2xl p-6 flex items-start gap-4 text-left shadow-sm">
            <div className="p-2 bg-[#4a654e]/10 rounded-xl text-[#4a654e]">
              <Flower2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-[#191c1f] mb-1">Calm Productivity</h3>
              <p className="text-sm text-[#42474e] leading-relaxed">
                Notifications suppressed. Environment optimized for steady progress.
              </p>
            </div>
          </div>
        </div>

        {/* Next Step Action Button */}
        <div className="flex flex-col items-center gap-3 pt-6">
          <button 
            type="button"
            onClick={handleNext}
            className="group flex items-center gap-2 bg-[#326085] text-white px-8 py-3.5 rounded-full font-semibold text-base hover:bg-[#4c799f] transition-all hover:scale-103 active:scale-97 shadow-md shadow-[#326085]/20 cursor-pointer"
          >
            <span>Define Actions</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
          <p className="text-xs text-[#72787f] tracking-wider uppercase">Press Enter to Continue</p>
        </div>

      </div>
    </div>
  )
}

export default Step1DefineGoal
