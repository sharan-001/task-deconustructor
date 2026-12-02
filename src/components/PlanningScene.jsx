import { Check } from 'lucide-react'
import './planning-scene.css'

const splitPieces = [[-64, -26, -12], [39, 23, 13], [20, -43, -24], [-48, 47, 28], [89, -25, -21]]
const stepPieces = [[-70, 33, 10], [0, 3, 0], [70, -27, -10]]
const sides = ['front', 'back', 'left', 'right', 'top', 'bottom']

const motionQuery = '(any-pointer: fine) and (prefers-reduced-motion: no-preference)'

function moveScene(event) {
  if (event.pointerType === 'touch' || !window.matchMedia(motionQuery).matches) return
  const panel = event.currentTarget
  const { left, top, width, height } = panel.getBoundingClientRect()
  panel.style.setProperty('--tilt-x', `${(0.5 - (event.clientY - top) / height) * 29}deg`)
  panel.style.setProperty('--tilt-y', `${((event.clientX - left) / width - 0.5) * 44}deg`)
}

function resetScene(event) {
  event.currentTarget.style.removeProperty('--tilt-x')
  event.currentTarget.style.removeProperty('--tilt-y')
}

function PlanningScene({ parts }) {
  const isSplit = parts !== undefined
  const pieces = isSplit ? splitPieces.slice(0, parts) : stepPieces

  return (
    <aside
      className={`planning-scene planning-scene--${isSplit ? 'split' : 'steps'}`}
      onPointerMove={moveScene}
      onPointerLeave={resetScene}
      onPointerCancel={resetScene}
    >
      <div className="planning-scene-copy">
        <p className="planning-scene-label">{isSplit ? '02 / YOUR STRUCTURE' : '03 / A MOMENT TO FOCUS'}</p>
        <h3 className="workspace-display">{isSplit ? 'Find the right split.' : 'One step at a time.'}</h3>
        <p>{isSplit ? 'Each block represents one part of your plan.' : 'Silence distractions and pick one task to start with.'}</p>
        {isSplit && <p className="planning-scene-count">{pieces.length} parts selected</p>}
      </div>

      <div className="planning-art" aria-hidden="true">
        <div className="planning-art-orbit" />
        <div className="planning-art-shadow" />
        <div className="planning-art-world">
          {pieces.map(([horizontal, vertical, depth], index) => (
            <div
              key={horizontal}
              className="planning-piece"
              style={{ '--piece-x': `${horizontal}px`, '--piece-y': `${vertical}px`, '--piece-z': `${depth}px` }}
            >
              {sides.map((side) => (
                <div key={side} className={`planning-piece-face planning-piece-face--${side}`}>
                  {side === 'front' && (isSplit ? `0${index + 1}` : <Check size={19} strokeWidth={2.4} />)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}

export default PlanningScene
