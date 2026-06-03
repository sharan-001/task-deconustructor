import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { 
  Play, 
  Plus, 
  ShieldCheck, 
  Trash2, 
  ArrowRight,
  GitBranch,
  Rocket,
  AlertTriangle,
  X
} from 'lucide-react'

function Dashboard({ 
  objective, 
  tasks, 
  completedTasks, 
  sessions, 
  clearAllWorkspaceData, 
  updateObjective 
}) {
  const navigate = useNavigate()

  const handleResume = () => {
    navigate('/action-plan')
  }

  const handleStartNew = () => {
    navigate('/')
  }

  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [showSuccessToast, setShowSuccessToast] = useState(false)

  const handleClearData = () => {
    setShowConfirmModal(true)
  }

  const handleConfirmWipe = () => {
    if (clearAllWorkspaceData) {
      clearAllWorkspaceData()
    }
    setShowConfirmModal(false)
    setShowSuccessToast(true)
    setTimeout(() => {
      setShowSuccessToast(false)
    }, 3000)
  }

  const handleSelectSession = (session) => {
    if (session.id === 'session-active') {
      navigate('/action-plan')
    } else {
      updateObjective(session.title)
      navigate('/action-plan')
    }
  }

  // Calculate active session progress dynamically
  const activeTotalCount = tasks.length + tasks.reduce((acc, t) => acc + (t.subtasks ? t.subtasks.length : 0), 0)
  const activeCompletedCount = completedTasks.filter(id => {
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
  const activeProgressPercent = activeTotalCount > 0 ? Math.round((activeCompletedCount / activeTotalCount) * 100) : 0
  const activeObjective = objective.trim()
  const displaySessions = sessions || []

  return (
    <div className="pt-8 pb-16 px-4 md:px-12 max-w-[1200px] mx-auto animate-fade-in text-left">
      
      {/* Hero Welcome Section */}
      <section className="mb-12">
        <div className="bg-white/80 backdrop-blur border border-[#dfe3e6] rounded-2xl p-6 md:p-10 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="relative z-10 max-w-xl text-left">
            <h1 className="font-sans text-3xl md:text-4xl font-bold text-[#191c1f] mb-2">Welcome</h1>
            <p className="text-sm md:text-base text-[#585d5f] mb-8 leading-relaxed">
              {activeObjective 
                ? 'Ready to dive back into your deep work? Your active session is waiting.'
                : 'Reduce the noise. Deconstruct your tasks. Start your next deep work session.'}
            </p>
            {activeObjective ? (
              <button 
                onClick={handleResume}
                className="w-full sm:w-auto bg-[#326085] text-white px-6 py-4 rounded-xl text-sm font-semibold hover:bg-[#4c799f] transition-all active:scale-98 flex items-center justify-center gap-3 shadow-md shadow-[#326085]/10 cursor-pointer group"
              >
                <Play className="w-5 h-5 fill-white group-hover:translate-x-0.5 transition-transform" />
                <span>Resume Last Session: {activeObjective}</span>
              </button>
            ) : (
              <button 
                onClick={handleStartNew}
                className="w-full sm:w-auto bg-[#326085] text-white px-6 py-4 rounded-xl text-sm font-semibold hover:bg-[#4c799f] transition-all active:scale-98 flex items-center justify-center gap-3 shadow-md shadow-[#326085]/10 cursor-pointer group"
              >
                <Plus className="w-5 h-5" />
                <span>Start New Session</span>
              </button>
            )}
          </div>
          <div className="hidden lg:block relative z-10 w-80 h-48 rounded-xl overflow-hidden border border-[#dfe3e6] shadow-sm">
            <img 
              className="w-full h-full object-cover opacity-90" 
              alt="Deep Work Workspace"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHWhB-TQcC8-HRFFGmGT4WmB272WZ3LHs8JO-yhH8coy-0tMoIgKziVYSequqrdUxvT3mrMmn6ni_1Tjst6BXZ3kC8cmwOQI_6AS2b47wYhYmheh8BX2Ctg1U4_e2zuIRjGcZ-7ypznYV340-5iz9-l8jVgkhzn00-kdDP07tUO9owbZts5yY8anN-6jnxRn3jw9ovdnzEfxcN_dGnNoqth1L2gmDW--s_2u16g9_EqOfbgHNOjyrA7qe11puaukxzC4MKyEjO9kbe"
            />
          </div>
          {/* Subtle Background Accent */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#326085] opacity-[0.03] rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Active Sessions Grid */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-sans text-xl md:text-2xl font-bold text-[#191c1f]">Active Local Sessions</h2>
          {displaySessions.length > 0 && (
            <button 
              onClick={handleStartNew}
              className="text-[#326085] font-semibold text-sm hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>View all sessions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displaySessions.length === 0 ? (
            <div className="col-span-full border border-[#dfe3e6] bg-white/50 backdrop-blur-sm rounded-2xl p-10 flex flex-col items-center justify-center text-center py-16 shadow-sm w-full">
              <div className="w-16 h-16 rounded-full bg-[#4a654e]/10 text-[#4a654e] flex items-center justify-center mb-4">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-sans text-lg font-bold text-[#191c1f] mb-1">Your Workspace is Completely Clean</h3>
              <p className="text-xs text-[#585d5f] max-w-sm leading-relaxed mb-6">
                All custom tasks, active objectives, and session progress have been permanently wiped from local browser storage.
              </p>
              <button
                onClick={handleStartNew}
                className="bg-[#326085] text-white px-6 py-3.5 rounded-xl text-sm font-semibold hover:bg-[#4c799f] transition-all active:scale-95 flex items-center gap-2 cursor-pointer shadow-md shadow-[#326085]/10"
              >
                <Plus className="w-4 h-4" />
                <span>Start New Project</span>
              </button>
            </div>
          ) : (
            <>
              {displaySessions.map((session) => {
                const isActive = session.id === 'session-active'
                const progress = isActive ? activeProgressPercent : session.progress
                const title = isActive ? (activeObjective || session.title) : session.title
                
                return (
                  <div 
                    key={session.id}
                    onClick={() => handleSelectSession(session)}
                    className="bg-white border border-[#dfe3e6] hover:border-[#326085]/60 rounded-2xl p-6 shadow-sm flex flex-col justify-between transition-all duration-200 transform hover:translate-y-[-2px] hover:shadow-md cursor-pointer group text-left"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isActive 
                            ? 'bg-[#4a654e]/10 text-[#4a654e]' 
                            : 'bg-[#326085]/10 text-[#326085]'
                        }`}>
                          {isActive ? <Rocket className="w-5 h-5 animate-pulse" /> : <GitBranch className="w-5 h-5" />}
                        </div>
                        <span className="bg-[#eceef1] text-[#42474e] px-2.5 py-1 rounded-full text-[11px] font-semibold">
                          {isActive ? 'Current Active' : session.status}
                        </span>
                      </div>
                      <h3 className={`font-sans text-lg font-bold text-[#191c1f] mb-1 transition-colors font-sans truncate ${
                        isActive ? 'group-hover:text-[#4a654e]' : 'group-hover:text-[#326085]'
                      }`}>
                        {title}
                      </h3>
                      <p className="text-xs text-[#585d5f] mb-6 leading-relaxed line-clamp-2">
                        {session.description}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[11px] font-bold text-[#585d5f]">
                        <span>Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-[#eceef1] rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${
                            isActive ? 'bg-[#4a654e]' : 'bg-[#326085]'
                          }`}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )
              })}
              
              {/* Session Card 3 (Empty State Action) */}
              <div 
                onClick={handleStartNew}
                className="border-2 border-dashed border-[#c2c7cf] hover:border-[#326085]/50 bg-[#f8f9fd] hover:bg-[#326085]/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center group cursor-pointer transition-all duration-200 transform hover:translate-y-[-2px] hover:shadow-sm"
              >
                <div className="w-12 h-12 rounded-full bg-[#eceef1] group-hover:bg-[#326085]/10 flex items-center justify-center text-[#585d5f] group-hover:text-[#326085] mb-4 group-hover:scale-105 transition-all">
                  <Plus className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-[#191c1f] font-sans">Start New Project</h3>
                <p className="text-xs text-[#585d5f] mt-1 max-w-[200px] leading-relaxed">
                  Create a focused session for your next big idea.
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Privacy & Clean Tasks Zone */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16 pt-12 border-t border-[#dfe3e6]">
        {/* Privacy Card */}
        <div className="flex gap-4 p-6 bg-[#326085]/5 border border-[#326085]/10 rounded-2xl text-left">
          <ShieldCheck className="w-8 h-8 text-[#326085] shrink-0 mt-0.5" />
          <div>
            <h4 className="font-sans text-sm font-bold text-[#191c1f] mb-1">Local Data Security</h4>
            <p className="text-xs text-[#585d5f] leading-relaxed">
              Your productivity data is stored locally on this device. FocusFlow does not sync or store your sessions on external servers, ensuring absolute privacy for your deep work sessions.
            </p>
          </div>
        </div>

        {/* Clean Tasks Card */}
        <div className="p-6 rounded-2xl border border-red-200 bg-red-50/30 flex flex-col justify-between gap-6 text-left">
          <div>
            <h4 className="font-sans text-sm font-bold text-red-600 mb-1">Clean Your Tasks</h4>
            <p className="text-xs text-[#585d5f] leading-relaxed">
              Need to wipe your local environment? This action cannot be undone and will delete all customized tasks.
            </p>
          </div>
          <button 
            onClick={handleClearData}
            className="w-fit border border-red-200 hover:border-red-500 bg-white text-red-600 hover:bg-red-500 hover:text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 shadow-sm shadow-red-500/5"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clean All Tasks</span>
          </button>
        </div>
      </section>

      {/* Dynamic Success Toast */}
      {showSuccessToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#4a654e] text-white border border-[#4a654e]/20 px-5 py-4 rounded-xl shadow-lg flex items-center gap-2.5 animate-slide-in-right">
          <ShieldCheck className="w-5 h-5" />
          <div className="text-xs font-semibold">Workspace successfully cleaned and storage purged!</div>
        </div>
      )}

      {/* Dynamic Glassmorphic Confirm Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#191c1f]/40 backdrop-blur-md animate-fade-in">
          <div className="bg-white/95 backdrop-blur border border-red-100 rounded-3xl p-6 md:p-8 shadow-2xl max-w-md w-full animate-scale-in text-center relative overflow-hidden flex flex-col items-center">
            
            {/* Close Button */}
            <button 
              onClick={() => setShowConfirmModal(false)}
              className="absolute top-4 right-4 text-[#585d5f] hover:bg-[#eceef1] p-1.5 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing Danger Badge */}
            <div className="w-16 h-16 rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-5 shadow-inner animate-pulse">
              <AlertTriangle className="w-8 h-8" />
            </div>

            {/* Content */}
            <h3 className="font-sans text-xl font-bold text-[#191c1f] mb-2">Clean Your Workspace?</h3>
            <p className="text-sm text-[#585d5f] leading-relaxed mb-6 max-w-sm">
              This action is permanent and cannot be undone. All custom tasks, subtasks, active objectives, and local session data will be completely wiped from browser storage.
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3 w-full">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 border border-[#c2c7cf] hover:bg-[#eceef1] text-[#42474e] font-semibold text-sm py-3 rounded-xl transition-all cursor-pointer active:scale-98"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmWipe}
                className="flex-1 bg-red-600 hover:bg-red-500 text-white font-semibold text-sm py-3 rounded-xl transition-all cursor-pointer active:scale-98 flex items-center justify-center gap-1.5 shadow-md shadow-red-500/10"
              >
                <Trash2 className="w-4 h-4" />
                <span>Confirm Wipe</span>
              </button>
            </div>
            
            {/* Accent backdrop highlight */}
            <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-red-500 opacity-[0.02] rounded-full blur-3xl"></div>
          </div>
        </div>
      )}

    </div>
  )
}

export default Dashboard
