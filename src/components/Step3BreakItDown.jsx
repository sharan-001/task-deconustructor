import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { 
  Rocket, 
  MoreVertical, 
  PlusCircle, 
  ArrowLeft, 
  ArrowRight,
  Plus,
  Clock,
  Trash2
} from 'lucide-react'

function Step3BreakItDown({ 
  objective, 
  tasks, 
  completedTasks, 
  updateTaskTitle,
  updateTaskDuration,
  addSubtask,
  updateSubtaskText,
  deleteSubtask
}) {
  const navigate = useNavigate()
  const [activeAddId, setActiveAddId] = useState(null)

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
  const activeObjective = objective.trim() || 'Launch SaaS Product Beta'

  return (
    <div className="pt-8 pb-16 px-4 md:px-12 max-w-[1440px] mx-auto animate-fade-in relative text-left">
      
      {/* Stepper Progress Indicator */}
      <div className="max-w-[800px] mx-auto w-full flex justify-between items-center mb-6 px-2">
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
            className="w-6 h-6 rounded-full bg-[#326085]/20 text-[#326085] hover:bg-[#326085] hover:text-white flex items-center justify-center text-xs font-bold transition-all cursor-pointer active:scale-90"
            title="Step 2: Strategy"
          >
            2
          </button>
          <div className="h-0.5 w-8 bg-[#326085]/20 rounded-full"></div>
          <button
            type="button"
            onClick={() => navigate('/breakdown')}
            className="w-6 h-6 rounded-full bg-[#326085] text-white flex items-center justify-center text-xs font-bold shadow-sm shadow-[#326085]/30 cursor-pointer active:scale-90"
            title="Step 3: Structure"
          >
            3
          </button>
        </div>
        <span className="font-sans text-xs font-semibold text-[#585d5f] uppercase tracking-wider">STEP 3 OF 3</span>
      </div>

      {/* Goal Overview Section */}
      <section className="max-w-[800px] mx-auto mb-10">
        <div className="bg-white p-6 rounded-xl border border-[#dfe3e6] shadow-sm mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="font-sans text-xs font-semibold text-[#326085] uppercase tracking-wider mb-1 block">Active Goal</span>
              <h1 className="font-sans text-2xl font-bold text-[#191c1f] leading-tight">{activeObjective}</h1>
              <p className="text-sm text-[#42474e] mt-1 max-w-xl">
                A comprehensive decomposition of the initial release phases. Click task names and durations to customize them.
              </p>
            </div>
            <div className="bg-[#c9e8cb] text-[#4e6952] px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 shrink-0 shadow-sm">
              <Rocket className="w-4 h-4" />
              {progressPercent}% Momentum
            </div>
          </div>
          {/* Progress Gauge bar */}
          <div className="mt-6 bg-[#eceef1] h-2 rounded-full overflow-hidden">
            <div 
              className="bg-[#4a654e] h-full transition-all duration-700 ease-out" 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </section>

      {/* Task Decomposition View */}
      <div className="max-w-[800px] mx-auto">
        
        {/* Main Content: Task Hierarchy tree */}
        <section className="space-y-6 text-left">
          
          {tasks.length === 0 ? (
            <div className="p-8 text-center text-[#585d5f]">
              No tasks scaffolded yet. Go back to Step 1 to input your goal.
            </div>
          ) : (
            tasks.map((task, idx) => {
              const isCompleted = completedTasks.includes(task.id)
              
              return (
                <div 
                  key={task.id}
                  className={`group relative bg-white p-6 rounded-xl border border-[#dfe3e6] hover:shadow-md transition-all duration-300 ${
                    isCompleted ? 'bg-slate-50/50' : ''
                  }`}
                >
                  <div className="flex justify-between items-center mb-6 gap-4">
                    <div className="flex items-center gap-3 flex-grow">
                      {/* Task number badge */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                        idx === 0 
                          ? 'bg-[#cde5ff] text-[#001d32]' 
                          : idx === 1 
                            ? 'bg-[#c9e8cb] text-[#07200f]' 
                            : 'bg-[#eceef1] text-[#171c1f]'
                      }`}>
                        {idx + 1}
                      </div>

                      {/* Inline Editable Task Title */}
                      <input 
                        type="text"
                        value={task.title}
                        onChange={(e) => updateTaskTitle(task.id, e.target.value)}
                        className="w-full font-sans text-lg font-bold text-[#191c1f] bg-transparent border-none p-0.5 focus:outline-none focus:ring-1 focus:ring-[#326085] rounded-md transition-all ml-1"
                      />
                    </div>
                    
                    {/* Inline Editable Duration Badge */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center gap-1 bg-[#326085]/5 border border-[#326085]/10 rounded-full px-2.5 py-1">
                        <Clock className="w-3 h-3 text-[#326085]" />
                        <input 
                          type="text"
                          value={task.duration}
                          onChange={(e) => updateTaskDuration(task.id, e.target.value)}
                          className="w-10 bg-transparent border-none p-0 text-xs font-bold text-[#326085] focus:outline-none focus:ring-0 text-center"
                        />
                      </div>
                      
                      <button type="button" className="text-[#326085] hover:bg-[#326085]/10 p-1.5 rounded-full transition-colors shrink-0">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Hierarchical Subtasks Tree */}
                  <div className="ml-4 md:ml-8 space-y-3 relative">
                    
                    {/* Dynamic subtasks render */}
                    {task.subtasks.map((sub, sidx) => {
                      const subtaskId = `${task.id}-sub-${sidx}`
                      
                      return (
                        <div key={subtaskId} className="relative pl-6">
                          
                          {/* Tree Connectors */}
                          <div className="absolute left-[-1rem] top-[-0.75rem] bottom-[1.25rem] w-[2px] bg-[#c2c7cf]"></div>
                          <div className="absolute left-[-1rem] top-[0.8rem] w-[1rem] h-[2px] bg-[#c2c7cf]"></div>
                          
                          {/* Subtask Row Container */}
                          <div
                            className="w-full flex items-center justify-between p-3 bg-[#f2f4f7] rounded-lg border border-transparent hover:border-[#c2c7cf] transition-all duration-300 text-left group/task"
                          >
                            <div className="flex items-center gap-2.5 flex-grow">
                              {/* Decorative list dot tree node */}
                              <div className="w-2 h-2 rounded-full bg-[#326085]/60 shrink-0 ml-1.5 mr-1"></div>
                              <input
                                type="text"
                                value={sub}
                                onChange={(e) => updateSubtaskText(task.id, sidx, e.target.value)}
                                className="w-full text-sm text-[#191c1f] bg-transparent border-none p-0.5 focus:outline-none focus:ring-1 focus:ring-[#326085] rounded transition-all"
                                placeholder="Edit subtask..."
                              />
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => deleteSubtask(task.id, sidx)}
                                className="text-red-500 hover:text-red-700 opacity-0 group-hover/task:opacity-100 transition-opacity p-1 rounded hover:bg-red-55 cursor-pointer active:scale-95"
                                title="Delete Subtask"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          
                        </div>
                      )
                    })}

                    {/* Add subtask tree node - Fully functional input triggers */}
                    <div className="relative pl-6">
                      <div className="absolute left-[-1rem] top-[-0.75rem] bottom-[0.8rem] w-[2px] bg-[#c2c7cf]"></div>
                      <div className="absolute left-[-1rem] top-[0.6rem] w-[1rem] h-[2px] bg-[#c2c7cf]"></div>
                      
                      {activeAddId === task.id ? (
                        <div className="flex items-center gap-2 p-1.5 bg-[#f2f4f7] rounded-lg border border-[#326085] w-full">
                          <input 
                            type="text"
                            placeholder="Type new subtask & press Enter..."
                            autoFocus
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && e.target.value.trim()) {
                                addSubtask(task.id, e.target.value.trim())
                                e.target.value = '' // Clear input so they can keep typing another one!
                              } else if (e.key === 'Escape') {
                                setActiveAddId(null)
                              }
                            }}
                            onBlur={() => {
                              // Small timeout to allow click to complete
                              setTimeout(() => setActiveAddId(null), 200)
                            }}
                            className="w-full bg-transparent border-none text-xs text-[#191c1f] p-1 focus:outline-none focus:ring-0"
                          />
                        </div>
                      ) : (
                        <button 
                          type="button" 
                          onClick={() => setActiveAddId(task.id)}
                          className="flex items-center gap-1.5 text-[#326085] hover:text-[#4c799f] font-semibold text-xs py-2 px-3 hover:underline cursor-pointer active:scale-95 transition-all"
                        >
                          <PlusCircle className="w-4 h-4" />
                          <span>Add subtasks</span>
                        </button>
                      )}
                    </div>

                  </div>



                </div>
              )
            })
          )}

          {/* Calm Workspace Atmosphere Boost Card */}
          <div className="relative h-64 w-full rounded-xl overflow-hidden group shadow-sm border border-[#dfe3e6]">
            <img 
              alt="Deep work space" 
              className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnAIh3t0beZT6uyKFW2nw2epWAf2AiOMbjv8krMIUc0dJWkLrWDQL_zAXuWN9LK9xnAC00552_GC8YnbOuXl90TtuysFvBs9CQQK5XQkCT2vM77gBCdRw8WflomIMbtG--g5CrOqwzTTw7pspJafr5bPqMgDiiR2HvQ-BJQsTOpub-GVlkR6ym0PzwCU-fisG93pzfbOJAN4Ri0fX6d5ERIQQg1I8_vtnM3H8vlAmH4z0K8l20A-nvTwol0jypu6pJUfpb8EfgU-5Z"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#326085]/80 to-transparent flex flex-col justify-end p-6 text-white text-left">
              <span className="font-sans text-xs font-semibold uppercase tracking-widest mb-1 opacity-90">Environment Boost</span>
              <h3 className="font-sans text-lg md:text-xl font-bold">Enter Focus Mode</h3>
              <p className="text-xs md:text-sm opacity-90 max-w-md">
                Maximize productivity by muting all notifications for the next 45 minutes.
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
            <button 
              type="button"
              onClick={() => navigate('/subdivision')}
              className="flex items-center gap-1 font-semibold text-[#585d5f] hover:text-[#326085] transition-colors py-2 px-4 rounded-full hover:bg-[#f2f4f7] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Choose Strategy
            </button>
            
            <button 
              type="button"
              onClick={() => navigate('/action-plan')}
              className="w-full sm:w-auto bg-[#326085] text-white py-3 px-8 rounded-full font-semibold hover:bg-[#4c799f] transition-all flex items-center justify-center gap-2 group shadow-md shadow-[#326085]/10 cursor-pointer hover:scale-102"
            >
              <span>Continue to Action Plan</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </section>
      </div>

      {/* Floating Action Button (FAB) for New Decomposition */}
      <button 
        type="button"
        onClick={() => {
          navigate('/')
        }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#326085] hover:bg-[#4c799f] text-white shadow-xl flex items-center justify-center hover:scale-108 active:scale-95 transition-all z-40 group cursor-pointer"
      >
        <Plus className="w-6 h-6" />
        <span className="absolute right-full mr-4 px-3 py-1.5 bg-[#2e3134] text-white text-xs font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md">
          New Decomposition
        </span>
      </button>

    </div>
  )
}

export default Step3BreakItDown
