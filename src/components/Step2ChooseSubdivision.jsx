import { useNavigate } from 'react-router-dom'
import { Flag, ArrowLeft, ArrowRight, Columns, Menu, List, Layers } from 'lucide-react'
import PlanningScene from './PlanningScene'

function Step2ChooseSubdivision({ objective, subdivisionLevel, setSubdivisionLevel }) {
  const navigate = useNavigate()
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
      colorClass: 'bg-[var(--accent-hover)]/10 text-[var(--accent)]'
    },
    {
      level: 4,
      title: 'Detailed',
      desc: 'Great for breaking down complex project phases.',
      icon: List,
      colorClass: 'bg-[var(--line)] text-[var(--muted)]'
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
            className="w-6 h-6 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center text-xs font-bold transition-all cursor-pointer active:scale-90"
            title="Step 1: Input"
          >
            1
          </button>
          <div className="h-0.5 w-8 bg-[var(--accent)]/20 rounded-full"></div>
          <button
            type="button"
            onClick={() => navigate('/subdivision')}
            className="w-6 h-6 rounded-full bg-[var(--accent)] text-white flex items-center justify-center text-xs font-bold shadow-sm shadow-[var(--accent)]/30 cursor-pointer active:scale-90"
            title="Step 2: Strategy"
          >
            2
          </button>
          <div className="h-0.5 w-8 bg-[var(--tint)] rounded-full"></div>
          <button
            type="button"
            onClick={() => navigate('/breakdown')}
            className="w-6 h-6 rounded-full bg-[var(--tint)] text-[var(--muted)] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center text-xs font-bold transition-all cursor-pointer active:scale-90"
            title="Step 3: Structure"
          >
            3
          </button>
        </div>
        <span className="font-sans text-xs font-semibold text-[var(--muted)] uppercase tracking-wider">STEP 2 OF 3</span>
      </div>

      {/* Context Header: Active Goal card */}
      <section className="w-full mb-10 text-left">
        <div className="flex items-center gap-2 mb-2">
          <Flag className="w-4 h-4 text-[var(--accent)]" />
          <span className="font-sans text-xs font-semibold text-[var(--muted)] tracking-wider uppercase">Current Focus</span>
        </div>
        <div className="p-5 bg-white border border-[var(--line)] rounded-xl shadow-sm">
          <h1 className="font-sans text-lg md:text-xl font-semibold text-[var(--ink)] leading-tight">
            {activeObjective}
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">
            Synthesizing intention into an actionable visual roadmap.
          </p>
        </div>
      </section>

      {/* Subdivision Choice cards grid */}
      <section className="w-full space-y-8 text-center md:text-left">
        <div className="space-y-2">
          <h2 className="workspace-display text-3xl sm:text-4xl">
            Choose a structure
          </h2>
          <p className="text-sm md:text-base text-[var(--muted)]">
            Pick how many parts to break your goal into. You can edit the tasks next.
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
                aria-pressed={isSelected}
                onClick={() => setSubdivisionLevel(strategy.level)}
                className={`group p-5 bg-white rounded-xl text-left border cursor-pointer transition-all duration-300 transform active:scale-95 hover:translate-y-[-2px] hover:shadow-md ${
                  isSelected 
                    ? 'border-2 border-[var(--accent)] ring-2 ring-[var(--accent)]/10 shadow-sm'
                    : 'border-[var(--line)] hover:border-[var(--accent)]/30'
                }`}
              >
                {/* Icon Circle */}
                <div className={`w-12 h-12 ${strategy.colorClass} rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-108`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="font-sans text-xl font-semibold text-[var(--accent)] mb-0.5">
                  {strategy.level}
                </div>
                <div className="font-sans text-sm font-bold text-[var(--ink)]">
                  {strategy.title}
                </div>
                <p className="text-[11px] text-[var(--muted)] mt-1.5 leading-relaxed">
                  {strategy.desc}
                </p>
              </button>
            )
          })}
        </div>

        <div className="mt-10"><PlanningScene parts={subdivisionLevel} /></div>

        {/* Navigation Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <button 
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-1 font-semibold text-[var(--muted)] hover:text-[var(--accent)] transition-colors py-2 px-4 rounded-full hover:bg-[var(--canvas)] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Edit Goal
          </button>
          
          <button 
            type="button"
            onClick={() => navigate('/breakdown')}
            className="w-full sm:w-auto bg-[var(--accent)] text-white py-3 px-8 rounded-full font-semibold hover:bg-[var(--accent-hover)] transition-all flex items-center justify-center gap-2 group shadow-md shadow-[var(--accent)]/10 cursor-pointer hover:scale-102"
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
