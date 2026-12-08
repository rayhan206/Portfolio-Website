import { useEffect, useRef, useState } from 'react'

export function Sprite({ character, className = '' }) {
  return <span className={`arcade-sprite sprite-${character} ${className}`} aria-hidden="true" />
}

export function ArcadeTrail({ character = 'pacman' }) {
  return <div className={`arcade-trail trail-${character}`} aria-hidden="true">
    <span className="arcade-traveller"><Sprite character={character} /></span>
    {character === 'pacman' && <span className="arcade-chaser"><Sprite character="ghost" /></span>}
  </div>
}

const skills = ['Python', 'React', 'FastAPI', 'SQL', 'DSA', 'AI']

export function SkillSlots() {
  const [reels, setReels] = useState(['Python', 'React', 'AI'])
  const [spinning, setSpinning] = useState(false)
  const [message, setMessage] = useState('Spin to pick your next project stack.')
  const timer = useRef(null)

  useEffect(() => () => window.clearInterval(timer.current), [])

  function spin() {
    if (spinning) return
    setSpinning(true)
    setMessage('Choosing your stack…')
    let ticks = 0
    timer.current = window.setInterval(() => {
      const result = Array.from({ length: 3 }, () => skills[Math.floor(Math.random() * skills.length)])
      setReels(result)
      ticks += 1
      if (ticks === 12) {
        window.clearInterval(timer.current)
        setSpinning(false)
        setMessage(new Set(result).size === 1 ? 'Jackpot! Time to build something.' : result.join(' + ') + ' — ready to build.')
      }
    }, 85)
  }

  return <div className="skill-slots">
    <div className="slots-heading"><Sprite character="coin" /><h3>Stack jackpot</h3><Sprite character="star" /></div>
    <div className={`slot-reels ${spinning ? 'is-spinning' : ''}`} aria-hidden="true">{reels.map((skill, index) => <span key={index}>{skill}</span>)}</div>
    <div className="slots-controls"><p role="status" aria-live="polite">{message}</p><button type="button" disabled={spinning} onClick={spin}>{spinning ? 'Spinning…' : 'Spin stack ↗'}</button></div>
  </div>
}

export function MotionToggle() {
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    document.documentElement.classList.toggle('arcade-paused', paused)
    return () => document.documentElement.classList.remove('arcade-paused')
  }, [paused])
  return <button type="button" className="motion-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Play animations' : 'Pause animations'}</button>
}
