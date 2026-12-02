import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Flag, ListTree, Target } from 'lucide-react'
import GoalScene from './GoalScene'

const examples = ['Launch a portfolio', 'Plan a workshop', 'Review the budget']

const workflow = [
  { title: 'Define your goal', description: 'Write down what you want to accomplish.', icon: Target },
  { title: 'Choose a structure', description: 'Decide how many parts make sense.', icon: ListTree },
  { title: 'Build your plan', description: 'Refine your tasks, then start working.', icon: Flag },
]

function Step1DefineGoal({ objective, setObjective }) {
  const navigate = useNavigate()
  const heroRef = useRef(null)
  const goalInput = useRef(null)
  const [inputValue, setInputValue] = useState(objective)
  const [showError, setShowError] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const goal = inputValue.trim()

    if (!goal) {
      setShowError(true)
      goalInput.current?.focus()
      return
    }

    setObjective(goal)
    navigate('/subdivision')
  }

  return (
    <div className="workspace-frame goal-page animate-fade-in">
      <div className="goal-grid" ref={heroRef}>
        <section aria-labelledby="goal-heading" className="goal-intro">
          <p className="goal-kicker"><span /> THE TASK DECONSTRUCTOR</p>
          <h1 id="goal-heading">Big goals.<br /><em>Small steps.</em></h1>
          <p className="goal-description">Turn an overwhelming project into a clear, doable plan. Start with one thing you want to get done.</p>

          <form className="goal-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="goal-entry">What do you want to accomplish?</label>
            <div className="goal-form-controls">
              <input
                ref={goalInput}
                id="goal-entry"
                type="text"
                required
                placeholder="e.g. Launch my personal website"
                value={inputValue}
                aria-invalid={showError || undefined}
                aria-describedby={showError ? 'goal-error' : undefined}
                onChange={(event) => {
                  setInputValue(event.target.value)
                  setShowError(false)
                }}
              />
              <button className="workspace-primary" type="submit">Break it down <ArrowRight size={17} aria-hidden="true" /></button>
            </div>
            {showError && <p id="goal-error" className="goal-error" role="alert">Enter a goal to continue.</p>}
            <div className="goal-examples">
              <span>Try:</span>
              {examples.map((example) => (
                <button key={example} type="button" onClick={() => {
                  setInputValue(example)
                  setShowError(false)
                  goalInput.current?.focus()
                }}>
                  {example} <ArrowUpRight size={12} aria-hidden="true" />
                </button>
              ))}
            </div>
          </form>
        </section>
        <GoalScene heroRef={heroRef} />
      </div>

      <section className="goal-workflow" aria-labelledby="workflow-heading">
        <h2 id="workflow-heading">FROM GOAL TO ACTION</h2>
        <ol>
          {workflow.map(({ title, description, icon: Icon }, index) => (
            <li key={title} aria-current={index === 0 ? 'step' : undefined}>
              <div className="goal-step-icon"><Icon size={19} aria-hidden="true" /></div>
              <div><span>STEP 0{index + 1}</span><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}

export default Step1DefineGoal
