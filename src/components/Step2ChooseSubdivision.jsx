import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Flag, ArrowLeft, ArrowRight, Columns, Menu, List, Layers, ChevronLeft, ChevronRight } from 'lucide-react'

function Step2ChooseSubdivision({ objective, subdivisionLevel, setSubdivisionLevel }) {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRsJSb_biyVMv7mzD7a9VS36pxTM6kz1sp8PREDqcRWCQg-jCnP5oQwDpAgHXet-sT0Ts3i2To16eX2kFZ-7d519fxhnUvAi5HI1Tau-2iJeFtM6dYZSBmdDEwdWSwxsFD73SK93AJ7yxSCKXHUPVCwrRt788V9hGKx9vTL4JuT1w8dCRRBa5VKmm0_f9jGPU8T33TE3jQjbKjj1gqpZUVYoPBQSoqHIKEEYAvFCuO_6oSonZma83e0QqYns_tzpPmwuzt_8astk9K",
      quote: "\"Complexity is the enemy of execution.\" — Divide and conquer."
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnAIh3t0beZT6uyKFW2nw2epWAf2AiOMbjv8krMIUc0dJWkLrWDQL_zAXuWN9LK9xnAC00552_GC8YnbOuXl90TtuysFvBs9CQQK5XQkCT2vM77gBCdRw8WflomIMbtG--g5CrOqwzTTw7pspJafr5bPqMgDiiR2HvQ-BJQsTOpub-GVlkR6ym0PzwCU-fisG93pzfbOJAN4Ri0fX6d5ERIQQg1I8_vtnM3H8vlAmH4z0K8l20A-nvTwol0jypu6pJUfpb8EfgU-5Z",
      quote: "\"Focus is a muscle, and you build it through steady, uninterrupted momentum.\" — Deep Work."
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7rDDfJjkWjwcGsdhQHDZ1YQC_SGanVbbr8W_BpRvflexXEqh_3rBMMuMc0ELLRyt3p8y7WRO2T9V_rK6Q26pCJukHtCzxF1iAlOBU6pHWdAXQMDsiI8SefZ-MitxcdJp90bM4ruUWwxhRH4Wj6tMDRVjVqXmmAm24dGYP0wTltCqQtHkuTjEqBogqc_0zhNPTt4OollaxvoVK7InBxARLEJigN2dIPHcToEhTMuHC8IWQOqitBkWRLwspQkAU1g5T2PTRwvYQ-A5k",
      quote: "\"Simplicity is the ultimate sophistication.\" — Leonardo da Vinci."
    },
    {
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHWhB-TQcC8-HRFFGmGT4WmB272WZ3LHs8JO-yhH8coy-0tMoIgKziVYSequqrdUxvT3mrMmn6ni_1Tjst6BXZ3kC8cmwOQI_6AS2b47wYhYmheh8BX2Ctg1U4_e2zuIRjGcZ-7ypznYV340-5iz9-l8jVgkhzn00-kdDP07tUO9owbZts5yY8anN-6jnxRn3jw9ovdnzEfxcN_dGnNoqth1L2gmDW--s_2u16g9_EqOfbgHNOjyrA7qe11puaukxzC4MKyEjO9kbe",
      quote: "\"One single focus. Reduce the noise. Silence the distractions.\" — FocusFlow."
    }
  ]

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }
  
  const strategies = [
    {
      level: 2,
      title: 'Simple',
      desc: 'Perfect for quick tasks or binary decisions.',
      icon: Columns,
      colorClass: 'bg-[#c9e8cb] text-[#4e6952]'
    },
    {
      level: 3,
      title: 'Moderate',
      desc: 'The standard approach for deep work sessions.',
      icon: Menu,
      colorClass: 'bg-[#4c799f]/10 text-[#326085]'
    },
    {
      level: 4,
      title: 'Detailed',
      desc: 'Great for breaking down complex project phases.',
      icon: List,
      colorClass: 'bg-[#dfe3e6] text-[#585d5f]'
    },
    {
      level: 5,
      title: 'Deep Focus',
      desc: 'Maximum resolution for long-term objectives.',
      icon: Layers,
      colorClass: 'bg-[#e6e8ec] text-[#72787f]'
    }
  ]

  const activeObjective = objective.trim() || 'Redesign the FocusFlow Dashboard Experience'

  return (
    <div className="pt-8 pb-16 px-6 md:px-12 flex flex-col items-center max-w-[800px] mx-auto animate-fade-in">
      
      {/* Stepper Progress Header */}
      <div className="w-full flex justify-between items-center mb-6 px-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-6 h-6 rounded-full bg-[#326085]/20 text-[#326085] hover:bg-[#326085] hover:text-white flex items-center justify-center text-xs font-bold transition-all cursor-pointer active:scale-90"
            title="Step 1: Input"
          >
            1
          </button>
          <div className="h-0.5 w-8 bg-[#326085]/20 rounded-full"></div>
          <button
            type="button"
            onClick={() => navigate('/subdivision')}
            className="w-6 h-6 rounded-full bg-[#326085] text-white flex items-center justify-center text-xs font-bold shadow-sm shadow-[#326085]/30 cursor-pointer active:scale-90"
            title="Step 2: Strategy"
          >
            2
          </button>
          <div className="h-0.5 w-8 bg-[#eceef1] rounded-full"></div>
          <button
            type="button"
            onClick={() => navigate('/breakdown')}
            className="w-6 h-6 rounded-full bg-[#eceef1] text-[#42474e] hover:bg-[#326085] hover:text-white flex items-center justify-center text-xs font-bold transition-all cursor-pointer active:scale-90"
            title="Step 3: Structure"
          >
            3
          </button>
        </div>
        <span className="font-sans text-xs font-semibold text-[#585d5f] uppercase tracking-wider">STEP 2 OF 3</span>
      </div>

      {/* Context Header: Active Goal card */}
      <section className="w-full mb-10 text-left">
        <div className="flex items-center gap-2 mb-2">
          <Flag className="w-4 h-4 text-[#326085]" />
          <span className="font-sans text-xs font-semibold text-[#585d5f] tracking-wider uppercase">Current Focus</span>
        </div>
        <div className="p-5 bg-white border border-[#dfe3e6] rounded-xl shadow-sm">
          <h1 className="font-sans text-lg md:text-xl font-semibold text-[#191c1f] leading-tight">
            {activeObjective}
          </h1>
          <p className="text-sm text-[#42474e] mt-1">
            Synthesizing intention into an actionable visual roadmap.
          </p>
        </div>
      </section>

      {/* Subdivision Choice cards grid */}
      <section className="w-full space-y-8 text-center md:text-left">
        <div className="space-y-2">
          <h2 className="font-sans text-2xl font-bold text-[#326085]">
            How many parts would you like to divide this into?
          </h2>
          <p className="text-sm md:text-base text-[#585d5f]">
            Choose your subdivision level to set the granularity of your decomposition.
          </p>
        </div>

        {/* Strategies Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pt-2">
          {strategies.map((strategy) => {
            const IconComponent = strategy.icon
            const isSelected = subdivisionLevel === strategy.level
            
            return (
              <button
                key={strategy.level}
                type="button"
                onClick={() => setSubdivisionLevel(strategy.level)}
                className={`group p-5 bg-white rounded-xl text-left border cursor-pointer transition-all duration-300 transform active:scale-95 hover:translate-y-[-2px] hover:shadow-md ${
                  isSelected 
                    ? 'border-2 border-[#326085] ring-2 ring-[#326085]/10 shadow-sm' 
                    : 'border-[#dfe3e6] hover:border-[#326085]/30'
                }`}
              >
                {/* Icon Circle */}
                <div className={`w-12 h-12 ${strategy.colorClass} rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-108`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="font-sans text-xl font-semibold text-[#326085] mb-0.5">
                  {strategy.level}
                </div>
                <div className="font-sans text-sm font-bold text-[#191c1f]">
                  {strategy.title}
                </div>
                <p className="text-[11px] text-[#585d5f] mt-1.5 leading-relaxed">
                  {strategy.desc}
                </p>
              </button>
            )
          })}
        </div>

        {/* Visual Anchor Interactive Slider (Carousel) */}
        <div className="relative w-full h-[240px] mt-10 rounded-xl overflow-hidden shadow-sm group select-none">
          {/* Active Image */}
          <img 
            alt="Calm office environment" 
            className="w-full h-full object-cover transition-all duration-500 ease-in-out" 
            src={slides[currentSlide].image}
          />
          {/* Glassmorphic Overlay for Text & Controls */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#191c1f]/85 via-[#191c1f]/35 to-transparent flex flex-col justify-end p-6 text-left">
            <p className="text-white font-sans text-sm italic font-medium max-w-[85%] animate-fade-in" key={currentSlide}>
              {slides[currentSlide].quote}
            </p>
          </div>

          {/* Left Arrow Button */}
          <button 
            type="button"
            onClick={handlePrevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 text-white flex items-center justify-center transition-all cursor-pointer opacity-0 group-hover:opacity-100 active:scale-90"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Button */}
          <button 
            type="button"
            onClick={handleNextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/40 text-white flex items-center justify-center transition-all cursor-pointer opacity-0 group-hover:opacity-100 active:scale-90"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Slide Indicator Dots */}
          <div className="absolute bottom-4 right-6 flex items-center gap-1.5 z-10">
            {slides.map((_, idx) => (
              <span 
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all duration-300 ${
                  currentSlide === idx ? 'bg-white w-5' : 'bg-white/40 hover:bg-white/60'
                }`}
              ></span>
            ))}
          </div>
        </div>

        {/* Navigation Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <button 
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-1 font-semibold text-[#585d5f] hover:text-[#326085] transition-colors py-2 px-4 rounded-full hover:bg-[#f2f4f7] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Edit Goal
          </button>
          
          <button 
            type="button"
            onClick={() => navigate('/breakdown')}
            className="w-full sm:w-auto bg-[#326085] text-white py-3 px-8 rounded-full font-semibold hover:bg-[#4c799f] transition-all flex items-center justify-center gap-2 group shadow-md shadow-[#326085]/10 cursor-pointer hover:scale-102"
          >
            <span>Continue to Decomposition</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </section>
    </div>
  )
}

export default Step2ChooseSubdivision
