import { useEffect, useRef, useState } from 'react'

export function Sprite({ character, className = '' }) {
  return <span className={`arcade-sprite sprite-${character} ${className}`} aria-hidden="true" />
}

// Measure once per entry or resize. Animation frames run in the browser, outside React.
function useArcadeScene(sceneRef, createAnimations, replayOnEntry = false) {
  useEffect(() => {
    const scene = sceneRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animations = []
    let visible = false
    let started = false
    let disposed = false

    function reset() {
      animations.forEach(animation => animation.cancel())
      animations = []
      started = false
    }
    function start() {
      if (!visible || disposed || started || document.querySelector('.boot') || reduced.matches) return
      started = true
      animations = createAnimations(scene)
      syncPause()
    }
    function syncPause() {
      const paused = document.documentElement.classList.contains('arcade-paused')
      animations.filter(animation => animation.playState !== 'finished').forEach(animation => paused ? animation.pause() : animation.play())
    }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.6
      if (!entry.isIntersecting && replayOnEntry) reset()
      start()
    }, { threshold: [0, 0.6] })
    const bootObserver = new MutationObserver(start)
    const pauseObserver = new MutationObserver(syncPause)
    const resize = new ResizeObserver(() => {
      if (!started) return
      reset()
      start()
    })
    intersection.observe(scene)
    resize.observe(scene)
    bootObserver.observe(document.querySelector('.app-shell'), { childList: true })
    pauseObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    document.fonts.ready.then(() => { if (!disposed) start() })
    return () => {
      disposed = true
      animations.forEach(animation => animation.cancel())
      intersection.disconnect()
      bootObserver.disconnect()
      pauseObserver.disconnect()
      resize.disconnect()
    }
  }, [sceneRef, createAnimations, replayOnEntry])
}

function animateMario(scene) {
  const letters = [...scene.querySelectorAll('.name-letter')].filter(letter => letter.textContent.trim())
  const sprite = scene.querySelector('.mario-jumper')
  const bounds = scene.getBoundingClientRect()
  const size = sprite.getBoundingClientRect().width
  const positions = letters.map(letter => {
    const box = letter.getBoundingClientRect()
    return box.left - bounds.left + (box.width - size) / 2
  })
  const frames = [{ transform: `translate(${positions[0]}px, 0)`, opacity: 1 }]
  positions.slice(1).forEach((position, index) => {
    frames.push(
      { transform: `translate(${(positions[index] + position) / 2}px, -46px)`, opacity: 1 },
      { transform: `translate(${position}px, 0)`, opacity: 1 },
    )
  })
  const last = positions.at(-1)
  frames.push(
    { transform: `translate(${last + size}px, -55px)`, opacity: 1 },
    { transform: `translate(${last + size * 1.3}px, 60px)`, opacity: 1 },
    { transform: `translate(${last + size * 1.3}px, 150px)`, opacity: 0 },
  )
  return [sprite.animate(frames, { duration: 6500, delay: 550, easing: 'linear', fill: 'both' })]
}

export function MarioName() {
  const scene = useRef(null)
  useArcadeScene(scene, animateMario, true)
  return <div className="mario-name" ref={scene}>
    <span className="mario-jumper" aria-hidden="true"><img src="/assets/mario-jump.png" alt="" /></span>
    <h1 id="desktop-title" aria-label="Rayhan Sayed">{[...'Rayhan Sayed'].map((letter, index) =>
      <span className="name-letter" aria-hidden="true" key={index}>{letter === ' ' ? '\u00a0' : letter}</span>
    )}</h1>
  </div>
}

function animateLadder(scene) {
  return [...scene.querySelectorAll('.ladder-word')].map((word, index) =>
    word.animate([
      { opacity: 0, transform: 'translateY(35px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 700, delay: 200 + index * 650, easing: 'steps(10, end)', fill: 'both' })
  )
}

export function LadderHeading() {
  const scene = useRef(null)
  useArcadeScene(scene, animateLadder)
  return <div className="ladder-scene" ref={scene}>
    <div className="dk-ladder" aria-hidden="true" />
    <h2><span className="ladder-word">Selected</span><span className="ladder-word">projects</span></h2>
    <span className="dk-girder" aria-hidden="true" />
  </div>
}

function animatePacman(scene) {
  const stage = scene.getBoundingClientRect()
  return [...scene.querySelectorAll('.pacman-approach')].flatMap(sprite => {
    const box = sprite.getBoundingClientRect()
    const fromLeft = sprite.classList.contains('pacman-left')
    const distance = fromLeft
      ? stage.left - box.right - 24
      : stage.right - box.left + 24
    const travel = sprite.animate([
      { translate: `${distance}px 0` },
      { translate: '0px 0px' },
    ], { duration: 3200, easing: 'cubic-bezier(.16,.1,.28,1)', fill: 'both' })
    const chompTiming = { duration: 320, iterations: 10, easing: 'steps(2, end)', fill: 'both' }
    const open = sprite.querySelector('.pacman-mouth-open').animate([
      { opacity: 1 }, { opacity: 0 }, { opacity: 1 },
    ], chompTiming)
    const closed = sprite.querySelector('.pacman-mouth-closed').animate([
      { opacity: 0 }, { opacity: 1 }, { opacity: 0 },
    ], chompTiming)
    return [travel, open, closed]
  })
}

export function PacmanHeading() {
  const scene = useRef(null)
  useArcadeScene(scene, animatePacman, true)
  return <div className="pacman-heading" ref={scene}>
    <span className="pacman-approach pacman-left" aria-hidden="true">
      <img className="pacman-mouth-open" src="/assets/pacman-open.png" alt="" />
      <img className="pacman-mouth-closed" src="/assets/pacman-closed.png" alt="" />
    </span>
    <h2>The toolkit</h2>
    <span className="pacman-approach pacman-right" aria-hidden="true">
      <img className="pacman-mouth-open" src="/assets/pacman-open.png" alt="" />
      <img className="pacman-mouth-closed" src="/assets/pacman-closed.png" alt="" />
    </span>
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
