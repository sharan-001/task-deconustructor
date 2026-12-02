import { useEffect, useRef } from 'react'
import { Check, Target } from 'lucide-react'
import { paintBolt } from './boltScene'
import './goal-scene.css'

function GoalScene({ heroRef }) {
  const sceneRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const scene = sceneRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    if (!hero || !context) return

    const motion = window.matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    const current = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }
    let frame = 0
    let previousTime = 0
    let width = 0
    let height = 0

    const render = () => {
      if (!width || !height) return
      paintBolt(context, width, height, current)
      scene.style.setProperty('--scene-x', `${current.x * 15}px`)
      scene.style.setProperty('--scene-y', `${current.y * 10}px`)
    }

    const tick = (time) => {
      frame = 0
      const elapsed = previousTime ? time - previousTime : 16
      previousTime = time
      const ease = 1 - Math.exp(-elapsed / 96)
      current.x += (target.x - current.x) * ease
      current.y += (target.y - current.y) * ease

      if (Math.hypot(target.x - current.x, target.y - current.y) > 0.002) {
        frame = requestAnimationFrame(tick)
      } else {
        Object.assign(current, target)
        previousTime = 0
      }
      render()
    }

    const setTarget = (x, y) => {
      target.x = x
      target.y = y
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const move = (event) => {
      if (!motion.matches || event.pointerType === 'touch') return
      const bounds = hero.getBoundingClientRect()
      setTarget(2 * (event.clientX - bounds.left) / bounds.width - 1, 2 * (event.clientY - bounds.top) / bounds.height - 1)
    }

    const reset = () => {
      if (motion.matches) setTarget(0, 0)
    }

    const syncMotion = () => {
      cancelAnimationFrame(frame)
      frame = 0
      previousTime = 0
      current.x = current.y = target.x = target.y = 0
      render()
    }

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
      height = entry.contentRect.height
      const density = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * density)
      canvas.height = Math.round(height * density)
      context.setTransform(density, 0, 0, density, 0, 0)
      render()
    })

    resize.observe(canvas)
    hero.addEventListener('pointermove', move, { passive: true })
    hero.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    motion.addEventListener('change', syncMotion)

    return () => {
      resize.disconnect()
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
      motion.removeEventListener('change', syncMotion)
    }
  }, [heroRef])

  return (
    <figure className="goal-scene" ref={sceneRef} aria-hidden="true">
      <div className="goal-scene-stamp"><span /> THE BREAKDOWN MAP</div>
      <div className="goal-scene-orbit" />
      <div className="goal-scene-shadow" />
      <canvas ref={canvasRef} />
      <div className="goal-scene-card goal-scene-card--goal">
        <span className="goal-scene-card-icon"><Target size={17} /></span>
        <div><small>START HERE</small><strong>One clear goal</strong></div>
      </div>
      <div className="goal-scene-card goal-scene-card--steps">
        <small>BREAK IT DOWN</small>
        <div>{['Plan', 'Prepare', 'Do'].map((step) => <span key={step}><Check size={11} />{step}</span>)}</div>
      </div>
      <div className="goal-scene-note">01 / FROM GOAL TO ACTION</div>
    </figure>
  )
}

export default GoalScene
