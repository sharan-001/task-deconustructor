import { useState, useEffect } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Step1DefineGoal from './components/Step1DefineGoal'
import Step2ChooseSubdivision from './components/Step2ChooseSubdivision'
import Step3BreakItDown from './components/Step3BreakItDown'
import Step4ActionPlan from './components/Step4ActionPlan'
import Dashboard from './components/Dashboard'

function App() {
  const [objective, setObjective] = useState(() => {
    return localStorage.getItem('focusflow_objective') || ''
  })
  const [subdivisionLevel, setSubdivisionLevel] = useState(() => {
    const saved = localStorage.getItem('focusflow_subdivisionLevel')
    return saved ? parseInt(saved, 10) : 3
  })
  const [completedTasks, setCompletedTasks] = useState(() => {
    const saved = localStorage.getItem('focusflow_completedTasks')
    return saved ? JSON.parse(saved) : []
  })
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('focusflow_tasks')
    return saved ? JSON.parse(saved) : []
  })
  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('focusflow_sessions')
    if (saved) return JSON.parse(saved)
    return [
      {
        id: 'session-1',
        title: 'Strategic Planning',
        description: 'Quarterly planning for team expansion and product roadmap prioritization.',
        progress: 64,
        status: 'In Progress'
      },
      {
        id: 'session-2',
        title: 'SaaS Beta Launch',
        description: 'Finalizing documentation and landing page optimization for early access.',
        progress: 28,
        status: 'Active'
      }
    ]
  })

  // Dynamic pool of tasks adapted to user's selected objective and subdivision level
  const getDefaultTasksForObjective = (obj, level) => {
    const goalTitle = obj.trim() || 'Launch SaaS Product Beta'
    const pool = [
      {
        id: 'task-1',
        phase: '1. User Flow & Logic',
        title: `Map out primary ${goalTitle} user journey`,
        description: '',
        duration: '45m',
        subtasks: []
      },
      {
        id: 'task-2',
        phase: '1. User Flow & Logic',
        title: `Identify ${goalTitle} edge-case error states`,
        description: '',
        duration: '20m',
        subtasks: []
      },
      {
        id: 'task-3',
        phase: '2. Visual Design System',
        title: `Finalize ${goalTitle} color palette & compliance`,
        description: '',
        duration: '30m',
        subtasks: []
      },
      {
        id: 'task-4',
        phase: '2. Visual Design System',
        title: `Audit ${goalTitle} core component library`,
        description: '',
        duration: '60m',
        subtasks: []
      },
      {
        id: 'task-5',
        phase: '3. Technical Integration',
        title: `Verify ${goalTitle} core environment`,
        description: '',
        duration: '45m',
        subtasks: []
      }
    ]
    return pool.slice(0, level)
  }

  // Persist states to localStorage automatically on update
  useEffect(() => {
    localStorage.setItem('focusflow_objective', objective)
  }, [objective])

  useEffect(() => {
    localStorage.setItem('focusflow_subdivisionLevel', subdivisionLevel.toString())
  }, [subdivisionLevel])

  useEffect(() => {
    localStorage.setItem('focusflow_completedTasks', JSON.stringify(completedTasks))
  }, [completedTasks])

  useEffect(() => {
    localStorage.setItem('focusflow_tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('focusflow_sessions', JSON.stringify(sessions))
  }, [sessions])

  // Custom handlers to update states and conditionally regenerate tasks when core choices change
  const updateObjective = (newObj) => {
    if (newObj.trim() !== objective.trim()) {
      setObjective(newObj)
      setCompletedTasks([])
      setTasks(getDefaultTasksForObjective(newObj, subdivisionLevel))
      
      // Update the active session in our sessions list (or add it if not exists)
      setSessions(prev => {
        const cleanObj = newObj.trim()
        const hasSession = prev.some(s => s.id === 'session-active')
        const activeSess = {
          id: 'session-active',
          title: cleanObj,
          description: 'Your current active deep-work session.',
          progress: 0,
          status: 'In Progress'
        }
        if (hasSession) {
          return prev.map(s => s.id === 'session-active' ? activeSess : s)
        } else {
          return [activeSess, ...prev]
        }
      })
    }
  }

  const updateSubdivisionLevel = (level) => {
    if (level !== subdivisionLevel) {
      setSubdivisionLevel(level)
      if (objective.trim()) {
        setTasks(getDefaultTasksForObjective(objective, level))
        setCompletedTasks([])
      }
    }
  }

  const toggleTaskCompletion = (idToToggle) => {
    setCompletedTasks((prev) => {
      let nextCompleted = [...prev]
      const isSubtask = idToToggle.includes('-sub-')

      if (isSubtask) {
        // Toggle the subtask completion
        if (nextCompleted.includes(idToToggle)) {
          nextCompleted = nextCompleted.filter((id) => id !== idToToggle)
        } else {
          nextCompleted.push(idToToggle)
        }

        // Parse parent task info to see if we should auto-complete/uncomplete parent
        const match = idToToggle.match(/^(.+)-sub-(\d+)$/)
        if (match) {
          const parentId = match[1]
          const parentTask = tasks.find((t) => t.id === parentId)
          if (parentTask && parentTask.subtasks && parentTask.subtasks.length > 0) {
            // Check if ALL of its subtasks are now completed
            const allSubtasksCompleted = parentTask.subtasks.every((_, sidx) => {
              const subId = `${parentId}-sub-${sidx}`
              return nextCompleted.includes(subId)
            })

            if (allSubtasksCompleted) {
              // Add parent task to completed list
              if (!nextCompleted.includes(parentId)) {
                nextCompleted.push(parentId)
              }
            } else {
              // Remove parent task from completed list
              nextCompleted = nextCompleted.filter((id) => id !== parentId)
            }
          }
        }
      } else {
        // Parent task toggled
        const parentTask = tasks.find((t) => t.id === idToToggle)
        const isCurrentlyCompleted = prev.includes(idToToggle)

        if (parentTask) {
          const subtaskIds = (parentTask.subtasks || []).map((_, sidx) => `${idToToggle}-sub-${sidx}`)

          if (isCurrentlyCompleted) {
            // Uncheck parent task and all of its subtasks
            nextCompleted = nextCompleted.filter(
              (id) => id !== idToToggle && !subtaskIds.includes(id)
            )
          } else {
            // Check parent task and all of its subtasks
            if (!nextCompleted.includes(idToToggle)) {
              nextCompleted.push(idToToggle)
            }
            subtaskIds.forEach((subId) => {
              if (!nextCompleted.includes(subId)) {
                nextCompleted.push(subId)
              }
            })
          }
        } else {
          // If task not found in main tasks array, fallback to simple toggle
          if (nextCompleted.includes(idToToggle)) {
            nextCompleted = nextCompleted.filter((id) => id !== idToToggle)
          } else {
            nextCompleted.push(idToToggle)
          }
        }
      }
      return nextCompleted
    })
  }

  const updateTaskTitle = (taskId, newTitle) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, title: newTitle } : t))
    )
  }

  const updateTaskDuration = (taskId, newDuration) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, duration: newDuration } : t))
    )
  }

  const addSubtask = (taskId, newSubtaskText) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, subtasks: [...t.subtasks, newSubtaskText] }
          : t
      )
    )
  }

  const updateSubtaskText = (taskId, subtaskIndex, newText) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              subtasks: t.subtasks.map((sub, idx) =>
                idx === subtaskIndex ? newText : sub
              )
            }
          : t
      )
    )
  }

  const deleteSubtask = (taskId, subtaskIndex) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              subtasks: t.subtasks.filter((_, idx) => idx !== subtaskIndex)
            }
          : t
      )
    )
  }

  const clearAllWorkspaceData = () => {
    setObjective('')
    setTasks([])
    setCompletedTasks([])
    setSessions([])
    localStorage.removeItem('focusflow_objective')
    localStorage.removeItem('focusflow_subdivisionLevel')
    localStorage.removeItem('focusflow_completedTasks')
    localStorage.removeItem('focusflow_tasks')
    localStorage.removeItem('focusflow_sessions')
    localStorage.removeItem('focusflow_showTimerPanel')
    localStorage.removeItem('focusflow_timeLeft')
    localStorage.removeItem('focusflow_initialTime')
    localStorage.removeItem('focusflow_focusSubject')
  }

  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/dashboard"
            element={
              <Dashboard 
                objective={objective}
                tasks={tasks}
                completedTasks={completedTasks}
                sessions={sessions}
                clearAllWorkspaceData={clearAllWorkspaceData} 
                updateObjective={updateObjective}
              />
            }
          />
          <Route
            path="/"
            element={
              <Step1DefineGoal
                objective={objective}
                setObjective={updateObjective}
              />
            }
          />
          <Route
            path="/subdivision"
            element={
              <Step2ChooseSubdivision
                objective={objective}
                subdivisionLevel={subdivisionLevel}
                setSubdivisionLevel={updateSubdivisionLevel}
              />
            }
          />
          <Route
            path="/breakdown"
            element={
              <Step3BreakItDown
                objective={objective}
                subdivisionLevel={subdivisionLevel}
                tasks={tasks}
                completedTasks={completedTasks}
                toggleTaskCompletion={toggleTaskCompletion}
                updateTaskTitle={updateTaskTitle}
                updateTaskDuration={updateTaskDuration}
                addSubtask={addSubtask}
                updateSubtaskText={updateSubtaskText}
                deleteSubtask={deleteSubtask}
              />
            }
          />
          <Route
            path="/action-plan"
            element={
              <Step4ActionPlan
                objective={objective}
                subdivisionLevel={subdivisionLevel}
                tasks={tasks}
                completedTasks={completedTasks}
                toggleTaskCompletion={toggleTaskCompletion}
                updateTaskTitle={updateTaskTitle}
                updateTaskDuration={updateTaskDuration}
                addSubtask={addSubtask}
                updateSubtaskText={updateSubtaskText}
                deleteSubtask={deleteSubtask}
              />
            }
          />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
