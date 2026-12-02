import { useId } from 'react'
import { Pause, Play, RotateCcw, Square } from 'lucide-react'
import './focus-timer.css'

const dialMarks = Array.from({ length: 48 }, (_, index) => index)

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor(seconds / 60) % 60
  const pad = (value) => String(value).padStart(2, '0')
  const shortTime = `${pad(minutes)}:${pad(seconds % 60)}`
  return hours ? `${pad(hours)}:${shortTime}` : shortTime
}

function FocusTimer({ subject, timeLeft, initialTime, isActive, onToggle, onReset, onStop }) {
  const dialGradient = useId()
  const titleId = useId()
  const remaining = Math.max(0, timeLeft || 0)
  const fraction = initialTime > 0 ? Math.min(remaining / initialTime, 1) : 0
  const status = remaining === 0
    ? (initialTime > 0 ? 'Session complete' : 'No time remaining')
    : (isActive ? 'Focusing' : 'Paused')
  const ToggleIcon = isActive && remaining > 0 ? Pause : Play

  return (
    <section className="focus-timer animate-fade-in" aria-labelledby={titleId}>
      <div className="focus-dial">
        <svg viewBox="0 0 176 176" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={dialGradient} x1="0" x2="1" y1="0" y2="1">
              <stop stopColor="#bb9ffb" />
              <stop offset="1" stopColor="#f3d9fb" />
            </linearGradient>
          </defs>
          <circle className="focus-dial-track" cx="88" cy="88" r="78" />
          {fraction > 0 && (
            <circle
              className="focus-dial-progress"
              cx="88" cy="88" r="78" pathLength="100"
              stroke={`url(#${dialGradient})`}
              strokeDasharray="100"
              strokeDashoffset={100 * (1 - fraction)}
              transform="rotate(-90 88 88)"
            />
          )}
          {dialMarks.map((index) => (
            <line key={index} className={index % 12 ? 'focus-dial-tick' : 'focus-dial-tick focus-dial-tick--major'}
              x1="88" x2="88" y1={index % 12 ? 22 : 20} y2="26" transform={`rotate(${index * 7.5} 88 88)`}
            />
          ))}
        </svg>
        <div className="focus-dial-reading">
          <span className="focus-dial-label">TIME LEFT</span>
          <span className="focus-dial-digits" role="timer" aria-label="Time left">{formatTime(remaining)}</span>
        </div>
      </div>

      <div className="focus-timer-details">
        <p className="focus-timer-kicker">FOCUS SESSION</p>
        <h2 id={titleId}>{subject}</h2>
        <p className="focus-timer-status" data-running={isActive && remaining > 0} role="status"><span />{status}</p>
      </div>

      <div className="focus-timer-controls">
        <button type="button" className="focus-timer-toggle" onClick={onToggle} disabled={!remaining}>
          <ToggleIcon size={15} aria-hidden="true" /> {isActive && remaining > 0 ? 'Pause' : 'Resume'}
        </button>
        <button type="button" onClick={onReset} disabled={!initialTime}><RotateCcw size={14} aria-hidden="true" /> Reset</button>
        <button type="button" onClick={onStop}><Square size={12} aria-hidden="true" /> Stop</button>
      </div>
    </section>
  )
}

export default FocusTimer
