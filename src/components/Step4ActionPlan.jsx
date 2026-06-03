import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { 
  Check, 
  Share2, 
  Play, 
  Lightbulb, 
  Clock, 
  TrendingUp, 
  ArrowLeft,
  ChevronRight,
  ListTodo
} from 'lucide-react'

function Step4ActionPlan({ 
  objective, 
  tasks, 
  completedTasks, 
  toggleTaskCompletion,
  updateTaskDuration
}) {
  const navigate = useNavigate()

  // Timer-related States
  const [showTimerPanel, setShowTimerPanel] = useState(() => {
    return localStorage.getItem('focusflow_showTimerPanel') === 'true'
  })
  const [isTimerActive, setIsTimerActive] = useState(false) // Always start paused on mount
  const [timeLeft, setTimeLeft] = useState(() => {
    const saved = localStorage.getItem('focusflow_timeLeft')
    return saved ? parseInt(saved, 10) : 0
  })
  const [initialTime, setInitialTime] = useState(() => {
    const saved = localStorage.getItem('focusflow_initialTime')
    return saved ? parseInt(saved, 10) : 0
  })
  const [focusSubject, setFocusSubject] = useState(() => {
    const saved = localStorage.getItem('focusflow_focusSubject')
    return saved || (objective.trim() || 'Mobile App Prototype')
  })

  // Persist timer states to localStorage
  useEffect(() => {
    localStorage.setItem('focusflow_showTimerPanel', showTimerPanel)
  }, [showTimerPanel])

  useEffect(() => {
    localStorage.setItem('focusflow_timeLeft', timeLeft)
  }, [timeLeft])

  useEffect(() => {
    localStorage.setItem('focusflow_initialTime', initialTime)
  }, [initialTime])

  useEffect(() => {
    localStorage.setItem('focusflow_focusSubject', focusSubject)
  }, [focusSubject])

  const playChime = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (!AudioContext) return
      const ctx = new AudioContext()
      const playNote = (freq, startTime, duration) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, startTime)
        gain.gain.setValueAtTime(0.3, startTime)
        gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration)
        osc.start(startTime)
        osc.stop(startTime + duration)
      }
      const now = ctx.currentTime
      playNote(523.25, now, 0.4) // C5
      playNote(659.25, now + 0.15, 0.4) // E5
      playNote(783.99, now + 0.3, 0.6) // G5
      playNote(1046.50, now + 0.45, 0.8) // C6
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => {
    let interval = null
    if (isTimerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsTimerActive(false)
            playChime()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [isTimerActive, timeLeft])

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    const pad = (val) => String(val).padStart(2, '0')
    if (h > 0) {
      return `${pad(h)}:${pad(m)}:${pad(s)}`
    }
    return `${pad(m)}:${pad(s)}`
  }

  // Calculate total items (tasks + subtasks)
  const totalCount = tasks.length + tasks.reduce((acc, t) => acc + (t.subtasks ? t.subtasks.length : 0), 0)
  
  // Calculate completed items (completed tasks + completed subtasks)
  const completedCount = completedTasks.filter(id => {
    if (tasks.some(t => t.id === id)) return true
    const match = id.match(/^(.+)-sub-(\d+)$/)
    if (match) {
      const taskId = match[1]
      const subIdx = parseInt(match[2], 10)
      const task = tasks.find(t => t.id === taskId)
      if (task && task.subtasks && subIdx < task.subtasks.length) {
        return true
      }
    }
    return false
  }).length

  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
  const activeObjective = objective.trim() || 'Mobile App Prototype'

  // Parse a duration string (e.g. "3h 20m", "90m", "45s") into total seconds
  const parseDurationToSeconds = (durationStr) => {
    if (!durationStr) return 1800
    const cleanStr = durationStr.toLowerCase().trim()
    const hourMatch = cleanStr.match(/(\d+)\s*h/)
    const minMatch = cleanStr.match(/(\d+)\s*m/)
    const secMatch = cleanStr.match(/(\d+)\s*s/)
    
    let totalSeconds = 0
    if (hourMatch) totalSeconds += parseInt(hourMatch[1], 10) * 3600
    if (minMatch) totalSeconds += parseInt(minMatch[1], 10) * 60
    if (secMatch) totalSeconds += parseInt(secMatch[1], 10)
    
    if (!hourMatch && !minMatch && !secMatch) {
      const rawNum = parseInt(cleanStr, 10)
      if (!isNaN(rawNum)) return rawNum * 60 // Default to minutes
      return 1800
    }
    return totalSeconds
  }

  // Calculate total focus seconds dynamically
  const totalEstimatedSeconds = tasks.reduce((acc, t) => {
    return acc + parseDurationToSeconds(t.duration)
  }, 0)

  const estHours = Math.floor(totalEstimatedSeconds / 3600)
  const estMins = Math.floor((totalEstimatedSeconds % 3600) / 60)
  const estSecs = totalEstimatedSeconds % 60

  const formattedDuration = (() => {
    const parts = []
    if (estHours > 0) parts.push(`${estHours}h`)
    if (estMins > 0) parts.push(`${estMins}m`)
    if (estSecs > 0) parts.push(`${estSecs}s`)
    return parts.length > 0 ? parts.join(' ') : '0m'
  })()

  // Calculate remaining incomplete focus seconds dynamically
  const remainingEstimatedSeconds = tasks.reduce((acc, t) => {
    const isTaskCompleted = completedTasks.includes(t.id)
    if (isTaskCompleted) return acc
    return acc + parseDurationToSeconds(t.duration)
  }, 0)

  const remHours = Math.floor(remainingEstimatedSeconds / 3600)
  const remMins = Math.floor((remainingEstimatedSeconds % 3600) / 60)
  const remSecs = remainingEstimatedSeconds % 60

  const formattedRemainingDuration = (() => {
    const parts = []
    if (remHours > 0) parts.push(`${remHours}h`)
    if (remMins > 0) parts.push(`${remMins}m`)
    if (remSecs > 0) parts.push(`${remSecs}s`)
    return parts.length > 0 ? parts.join(' ') : '0m'
  })()



  return (
    <div className="pt-8 pb-16 px-4 md:px-12 max-w-[1200px] mx-auto animate-fade-in text-left">
      
      {/* Visual Breadcrumb Progress Bar */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none text-xs text-[#585d5f]">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-1 opacity-50 shrink-0 hover:opacity-100 hover:text-[#326085] cursor-pointer transition-all focus:outline-none"
        >
          <span>1. Input</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => navigate('/subdivision')}
          className="flex items-center gap-1 opacity-50 shrink-0 hover:opacity-100 hover:text-[#326085] cursor-pointer transition-all focus:outline-none"
        >
          <span>2. Analyze</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => navigate('/breakdown')}
          className="flex items-center gap-1 opacity-50 shrink-0 hover:opacity-100 hover:text-[#326085] cursor-pointer transition-all focus:outline-none"
        >
          <span>3. Structure</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => navigate('/action-plan')}
          className="flex items-center gap-1 text-[#326085] font-bold shrink-0 hover:opacity-80 cursor-pointer transition-all focus:outline-none"
        >
          <span className="underline decoration-2 underline-offset-4">4. Your Action Plan</span>
        </button>
      </div>

      {/* Focus Timer Panel */}
      {showTimerPanel && (
        <div className="bg-[#f0f4f8] border border-[#326085]/20 rounded-2xl p-6 shadow-md mb-8 flex flex-col sm:flex-row items-center justify-between gap-6 animate-fade-in text-left">
          <div className="flex items-center gap-6 w-full sm:w-auto">
            {/* Circle Progress Timer */}
            <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="56"
                  cy="56"
                  r="48"
                  className="stroke-[#cdd8e4]"
                  strokeWidth="6"
                  fill="transparent"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="48"
                  className="stroke-[#326085] transition-all duration-1000 ease-linear"
                  strokeWidth="6"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 48}
                  strokeDashoffset={initialTime > 0 ? (2 * Math.PI * 48) - (timeLeft / initialTime) * (2 * Math.PI * 48) : 0}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute text-center">
                <span className="font-sans text-xl font-bold text-[#191c1f] tracking-tight">{formatTime(timeLeft)}</span>
              </div>
            </div>

            <div>
              <span className="font-sans text-xs font-bold text-[#326085] uppercase tracking-widest block mb-1">Focusing On</span>
              <h3 className="font-sans text-lg font-bold text-[#191c1f] leading-tight max-w-[300px] md:max-w-[450px] truncate">{focusSubject}</h3>
              <p className="text-xs text-[#585d5f] mt-1">
                {isTimerActive ? '🕒 Timer active. Deep work in progress...' : '⏸️ Timer paused.'}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto justify-end sm:justify-start">
            <button
              type="button"
              onClick={() => setIsTimerActive(!isTimerActive)}
              className="bg-[#326085] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#4c799f] transition-all active:scale-95 cursor-pointer flex items-center gap-1.5 shadow-sm shadow-[#326085]/10"
            >
              {isTimerActive ? (
                <>
                  <span className="w-2.5 h-2.5 bg-white rounded-sm inline-block"></span>
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Resume</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setTimeLeft(initialTime)
                setIsTimerActive(false)
              }}
              className="border border-[#c2c7cf] hover:bg-[#eceef1] text-[#42474e] px-4 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 cursor-pointer"
            >
              Reset
            </button>

            <button
              type="button"
              onClick={() => {
                setIsTimerActive(false)
                setShowTimerPanel(false)
              }}
              className="border border-red-200 hover:bg-red-50 text-red-600 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 cursor-pointer"
            >
              Stop
            </button>
          </div>
        </div>
      )}

      {/* Header Title Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
        <div className="max-w-[650px]">
          <div className="flex items-center gap-1.5 text-[#4a654e] mb-2">
            <Check className="w-4 h-4" />
            <span className="font-sans text-xs font-bold uppercase tracking-wider">Action Plan Ready</span>
          </div>
          <h1 className="font-sans text-3xl font-bold text-[#191c1f] leading-tight mb-2">
            {activeObjective}
          </h1>
          <p className="text-sm md:text-base text-[#42474e] leading-relaxed">
            Your project has been decomposed into {totalCount} actionable steps. Total estimated focus time: {formattedDuration}.
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button 
            type="button"
            className="flex-1 md:flex-none flex items-center justify-center gap-2 border border-[#c2c7cf] px-5 py-3 rounded-xl text-sm font-semibold text-[#42474e] hover:bg-[#eceef1] transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Export</span>
          </button>
          
          <button 
            type="button"
            onClick={() => {
              const secs = remainingEstimatedSeconds > 0 ? remainingEstimatedSeconds : 0
              setInitialTime(secs)
              setTimeLeft(secs)
              setFocusSubject(activeObjective)
              setShowTimerPanel(true)
              setIsTimerActive(true)
            }}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#326085] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:opacity-90 active:scale-98 shadow-sm transition-all cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>Start Work</span>
          </button>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Checklist Tree Column */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Overall Progress Card */}
          <div className="bg-white border border-[#dfe3e6] rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-[#191c1f]">Overall Completion</span>
              <span className="text-sm font-bold text-[#4a654e]">{completedCount} / {totalCount} Tasks</span>
            </div>
            <div className="w-full h-2 bg-[#eceef1] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#4a654e] transition-all duration-700 ease-out shadow-[0_0_12px_rgba(74,101,78,0.2)]" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          {/* Hierarchical Task Tree */}
          <div className="space-y-6">
            {tasks.length === 0 ? (
              <div className="p-8 text-center text-[#585d5f] bg-white border border-[#dfe3e6] rounded-xl">
                No tasks available. Please go back and scaffold your workspace.
              </div>
            ) : (
              <div className="space-y-3">
                
                {/* Tasks Heading */}
                <div className="flex items-center gap-2 px-1">
                  <ListTodo className="w-5 h-5 text-[#326085]" />
                  <h3 className="font-sans text-base font-bold text-[#191c1f]">Tasks</h3>
                </div>

                {/* Tasks List */}
                <div className="space-y-3">
                  {tasks.map((task) => {
                    const isTaskCompleted = completedTasks.includes(task.id)
                    
                    return (
                      <div
                        key={task.id}
                        className="w-full bg-white border border-[#dfe3e6] hover:border-[#326085]/40 rounded-xl p-5 flex flex-col gap-3 transition-all duration-200 transform hover:translate-y-[-2px] hover:shadow-sm text-left group"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4 mr-4 flex-grow">
                            <button
                              type="button"
                              onClick={() => toggleTaskCompletion(task.id)}
                              className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                                isTaskCompleted 
                                  ? 'bg-[#4a654e] border-[#4a654e]' 
                                  : 'border-[#c2c7cf] hover:border-[#326085]'
                              }`}
                            >
                              {isTaskCompleted && <Check className="w-4 h-4 text-white" />}
                            </button>
                            
                            <div>
                              <span className={`font-sans text-base font-semibold block p-0.5 ${
                                isTaskCompleted ? 'line-through text-[#42474e]/60 font-normal' : 'text-[#191c1f]'
                              }`}>
                                {task.title}
                              </span>
                              {task.description && (
                                <p className={`text-xs text-[#42474e] mt-0.5 ${
                                  isTaskCompleted ? 'opacity-55' : ''
                                }`}>
                                  {task.description}
                                </p>
                              )}
                            </div>
                          </div>
                          
                          {/* Editable Duration Badge & Focus Action */}
                          <div className="flex items-center gap-2 shrink-0">
                            <div className="flex items-center gap-1.5 bg-[#326085]/5 border border-[#326085]/10 rounded-full px-2.5 py-1">
                              <Clock className="w-3 h-3 text-[#326085]" />
                              <input 
                                type="text"
                                value={task.duration}
                                onChange={(e) => updateTaskDuration(task.id, e.target.value)}
                                className="w-10 bg-transparent border-none p-0 text-xs font-bold text-[#326085] focus:outline-none focus:ring-0 text-center"
                              />
                            </div>
                            {!isTaskCompleted && (
                              <button
                                type="button"
                                onClick={() => {
                                  const secs = parseDurationToSeconds(task.duration)
                                  setInitialTime(secs)
                                  setTimeLeft(secs)
                                  setFocusSubject(task.title)
                                  setShowTimerPanel(true)
                                  setIsTimerActive(true)
                                }}
                                className="bg-[#326085]/10 hover:bg-[#326085] hover:text-white text-[#326085] p-1.5 rounded-lg transition-all cursor-pointer active:scale-95 flex items-center justify-center"
                                title={`Focus on: ${task.title}`}
                              >
                                <Play className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Subtasks rendering in Step 4 */}
                        {task.subtasks && task.subtasks.length > 0 && (
                          <div className="pl-10 space-y-2.5 mt-1 border-t border-[#dfe3e6]/50 pt-3">
                            {task.subtasks.map((sub, sidx) => {
                              const subtaskId = `${task.id}-sub-${sidx}`
                              const isSubCompleted = completedTasks.includes(subtaskId)
                              return (
                                <div 
                                  key={subtaskId}
                                  className="flex items-center gap-3 text-xs py-1"
                                >
                                  <div className="flex items-center gap-2.5 flex-grow">
                                    <button
                                      type="button"
                                      onClick={() => toggleTaskCompletion(subtaskId)}
                                      className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-colors ${
                                        isSubCompleted
                                          ? 'bg-[#4a654e] border-[#4a654e]'
                                          : 'border-[#c2c7cf] hover:border-[#326085]'
                                      }`}
                                    >
                                      {isSubCompleted && <Check className="w-3 h-3 text-white" />}
                                    </button>
                                    <span className={`text-xs text-[#191c1f] font-medium block p-0.5 ${
                                      isSubCompleted ? 'line-through text-[#42474e]/60 font-normal' : ''
                                    }`}>
                                      {sub}
                                    </span>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Nav Actions */}
          <div className="flex items-center pt-2">
            <button 
              type="button"
              onClick={() => navigate('/breakdown')}
              className="flex items-center gap-1 font-semibold text-[#585d5f] hover:text-[#326085] transition-colors py-2.5 px-5 rounded-full hover:bg-[#f2f4f7] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Structure
            </button>
          </div>

        </div>

        {/* Stats & Insights Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Flow Insight Card */}
          <div className="bg-[#cde5ff] text-[#001d32] rounded-xl p-5 flex flex-col gap-3 shadow-sm border border-[#326085]/10">
            <div className="flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider">
              <Lightbulb className="w-4 h-4" />
              <span>Flow Insight</span>
            </div>
            <p className="text-xs md:text-sm leading-relaxed">
              Morning focus sessions (8:00 AM - 10:00 AM) are 40% more effective for the &quot;Visual Design System&quot; phase. Plan your start time accordingly.
            </p>
          </div>

          {/* Metrics Bento Box */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-[#dfe3e6] rounded-xl p-5 shadow-sm flex flex-col justify-center items-center text-center">
              <Clock className="w-5 h-5 text-[#326085] mb-2" />
              <p className="font-sans text-xl font-bold text-[#191c1f]">{formattedRemainingDuration}</p>
              <p className="text-[10px] uppercase font-bold text-[#585d5f] tracking-wider mt-0.5">Remaining</p>
            </div>
            <div className="bg-white border border-[#dfe3e6] rounded-xl p-5 shadow-sm flex flex-col justify-center items-center text-center">
              <TrendingUp className="w-5 h-5 text-[#4a654e] mb-2" />
              <p className="font-sans text-lg font-bold text-[#191c1f]">Deep</p>
              <p className="text-[10px] uppercase font-bold text-[#585d5f] tracking-wider mt-0.5">Work Mode</p>
            </div>
          </div>

          {/* Preview Image Card */}
          <div className="rounded-xl overflow-hidden aspect-video border border-[#dfe3e6] shadow-sm">
            <img 
              alt="Workstation Inspiration" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7rDDfJjkWjwcGsdhQHDZ1YQC_SGanVbbr8W_BpRvflexXEqh_3rBMMuMc0ELLRyt3p8y7WRO2T9V_rK6Q26pCJukHtCzxF1iAlOBU6pHWdAXQMDsiI8SefZ-MitxcdJp90bM4ruUWwxhRH4Wj6tMDRVjVqXmmAm24dGYP0wTltCqQtHkuTjEqBogqc_0zhNPTt4OollaxvoVK7InBxARLEJigN2dIPHcToEhTMuHC8IWQOqitBkWRLwspQkAU1g5T2PTRwvYQ-A5k"
            />
          </div>

        </div>

      </div>

    </div>
  )
}

export default Step4ActionPlan
