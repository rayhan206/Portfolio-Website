import { useEffect, useRef, useState } from 'react'
import { LiquidGlassButton } from './components/ui/liquid-glass-button'
import { ArcadeTrail, SkillSlots, MotionToggle, Sprite } from './components/Arcade'

const OBFUSCATED_EMAIL = 'moc.liamg@602s.nahyar'

const links = {
  phone: 'tel:+917204533341',
  github: 'https://github.com/rayhan206',
  codechef: 'https://www.codechef.com/users/ray_han0123',
  leetcode: 'https://leetcode.com/u/ray_han/',
  linkedin: 'https://www.linkedin.com/in/rayhan-sayed-8a185618a/',
  hirelens: 'https://github.com/rayhan206/hirelens-ai',
  offer: 'https://drive.google.com/file/d/1Qr8uMAoK97MXRPPFBSP_SCsy-g2bvWgi/view',
  resume: '/assets/Rayhan_Sayed_Resume.pdf',
}

const navItems = [['Home', 'home'], ['Experience', 'experience'], ['Projects', 'projects'], ['Skills', 'skills'], ['Contact', 'contact']]

const projects = [
  {
    title: 'TruthShield AI',
    description: 'A full-stack investigation dashboard that detects digital scams, misinformation, and AI-generated media through modular forensic agents and explainable evidence.',
    stack: 'React · Node.js · MongoDB · OpenCV · PyTorch · Transformers', href: links.github,
    proofs: [['4', 'modular agents'], ['Local', 'privacy-first'], ['PDF', 'case reports']],
  },
  {
    title: 'Financial Analytics Platform',
    description: 'A FastAPI analytics system for financial-data validation, risk scoring, portfolio monitoring, and four-factor stress testing.',
    stack: 'Python · FastAPI · NumPy · Scikit-learn · SQL · Docker', href: links.github,
    proofs: [['4,380+', 'records validated'], ['17', 'high-risk transactions'], ['Top 8%', 'prioritised']],
  },
  {
    title: 'HireLens AI',
    description: 'A MERN resume analysis and recruiter platform with role-based auth, Google OAuth, explainable NLP scoring, personalised feedback, blind screening, and a six-stage hiring pipeline.',
    stack: 'MERN · NLP · REST API · JWT', href: links.hirelens,
    proofs: [['8+', 'scoring factors'], ['8 MB', 'secure uploads'], ['12', 'regression tests']],
  },
  {
    title: 'SkyCast Weather',
    description: 'A responsive weather application that uses real-time REST data, asynchronous JavaScript, and city-based search to deliver clear forecasts across screen sizes.',
    stack: 'HTML · CSS · JavaScript · REST API', href: links.github,
    proofs: [['Live', 'weather data'], ['Async', 'API workflow'], ['100%', 'responsive']],
  },
  {
    title: 'ContribPilot AI',
    description: 'An AI-powered open-source contribution platform that takes developers from repository discovery to human-approved draft pull requests with safety checks built into the workflow.',
    stack: 'MERN · RAG · Vector Search · REST API · BullMQ', href: links.github,
    proofs: [['RAG', 'repo discovery'], ['Safe', 'anti-spam gates'], ['CI', 'build validation']],
  },
]

const skills = [
  ['Languages', 'C, C++, Python, JavaScript'],
  ['Frontend', 'HTML5, CSS3, React'],
  ['Backend', 'Node.js, Express, FastAPI, Flask'],
  ['Data & ML', 'Pandas, NumPy, SciPy, Scikit-learn, PyTorch, OpenCV, Transformers'],
  ['Tools', 'Git, GitHub, Docker, Postman'],
]

const achievements = [
  ['Lockout DSA Competition', 'Semi-Finalist · 2024', "Top four at IIIT Pune's one-on-one competitive programming and DSA competition."],
  ['ATF AlgoUniversity Fellowship', 'National Selectee · 2025', 'Selected among the top 70 students from more than 200,000 applicants.'],
  ['Prerna Brand Bureau', 'Co-Founder · 2024 — Present', 'Building an early-stage branding venture focused on organisational visibility and market positioning.'],
  ['Entrepreneurship Cell', 'Co-Head · 2026', "Leading entrepreneurial activities and helping manage IIIT Pune's Incubation Centre for 2026–27."],
]

function ArrowIcon({ className = '' }) {
  return <svg className={className} viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M7 5h8v8" /></svg>
}

function ExternalLink({ href, children, className = '', download = false }) {
  return <a className={`liquid-inline-link ${className}`.trim()} href={href} target={download ? undefined : '_blank'} rel={download ? undefined : 'noreferrer'} download={download || undefined}><span>{children}</span><ArrowIcon /></a>
}

function decodeEmail() {
  return OBFUSCATED_EMAIL.split('').reverse().join('')
}

function fallbackCopy(value) {
  const field = document.createElement('textarea')
  field.value = value
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.appendChild(field)
  field.select()
  document.execCommand('copy')
  field.remove()
}

function Header({ activeSection }) {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><a className="brand" href="#home" onClick={() => setOpen(false)}><strong>Rayhan Sayed</strong><span>CS · AI · Data</span></a>
    <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}><span /><span /></button>
    <nav className={open ? 'is-open' : ''} aria-label="Primary navigation">{navItems.map(([label, id]) => <a key={id} className={activeSection === id ? 'is-active' : ''} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</nav>
    <LiquidGlassButton className="resume-button" href={links.resume} target="_blank" rel="noreferrer" variant="glass" size="compact">Resume</LiquidGlassButton>
  </header>
}

function MetricIcon({ type }) {
  if (type === 'database') return <svg viewBox="0 0 40 40"><ellipse cx="20" cy="9" rx="12" ry="5"/><path d="M8 9v11c0 3 5 5 12 5s12-2 12-5V9M8 20v11c0 3 5 5 12 5s12-2 12-5V20"/></svg>
  if (type === 'chart') return <svg viewBox="0 0 40 40"><path d="M5 35h31M9 31V21h7v10M19 31V14h7v17M29 31V6h7v25"/></svg>
  return <svg viewBox="0 0 40 40"><path d="M12 5h16v9c0 7-3 11-8 13-5-2-8-6-8-13V5Z"/><path d="M12 9H5v5c0 5 3 8 8 8M28 9h7v5c0 5-3 8-8 8M20 27v7M14 35h12"/></svg>
}

function ProjectsShowcase() {
  return (
    <section className="projects" id="projects">
      <div className="projects-heading" data-reveal>
        <div><p className="section-label">Projects</p><h2>Selected projects</h2></div>
        <Sprite character="kong" className="kong-bounce" />
        <p>Five systems. Built end to end.</p>
      </div>

      <div className="project-card-grid" data-reveal>
        {projects.map((project, index) => (
          <article className={`project-card ${index === 0 ? 'project-card-featured' : ''}`} key={project.title}>
            <div className="project-card-top"><span aria-hidden="true">↗</span><strong>{index === 0 ? 'Featured build' : 'End-to-end system'}</strong></div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <strong className="project-stack">{project.stack}</strong>
            <div className="project-proofs">{project.proofs.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
            <ExternalLink className="project-link" href={project.href}>View on GitHub</ExternalLink>
          </article>
        ))}
      </div>
    </section>
  )
}

const volumes = [
  ['Projects', 'projects.vol', 'projects'],
  ['Experience', 'experience.log', 'experience'],
  ['Skills', 'toolkit.sys', 'skills'],
  ['Contact', 'contact.app', 'contact'],
]

function NameIntro() {
  const [open, setOpen] = useState(() =>
    !window.location.hash || window.location.hash === '#home'
  )
  const [mounted, setMounted] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 5 : 0
  )

  useEffect(() => {
    if (!open || mounted === 5) return
    const tick = window.setTimeout(() => setMounted(mounted + 1), mounted ? 240 : 1000)
    return () => window.clearTimeout(tick)
  }, [open, mounted])

  useEffect(() => {
    if (!open) return
    const enter = (event) => {
      if (event.ctrlKey || event.altKey || event.metaKey || event.key === 'Shift') return
      event.preventDefault()
      setOpen(false)
    }
    window.addEventListener('keydown', enter)
    return () => {
      window.removeEventListener('keydown', enter)
    }
  }, [open])

  if (!open) return null
  return (
    <div className="boot" role="dialog" aria-modal="true" aria-label="Rayhan OS startup" onClick={() => setOpen(false)}>
      <div className="boot-console">
        <header><strong>RAYHAN-OS</strong><small>VERSION 1.0 — PUNE, IN</small><i /></header>
        <div className="boot-log">
          {['python.sys', 'react.sys', 'algorithms.lib', 'display.drv', 'contacts.app'].map((line, i) =>
            <div key={line} style={{ animationDelay: i * 0.16 + 's' }}><b>[ OK ]</b> {line}<i />ready</div>
          )}
          <div><b>[ {mounted === 5 ? 'OK' : '..'} ]</b> Mounting projects<i />{mounted} / 5</div>
          <div className="boot-meter"><span style={{width: mounted * 20 + '%'}} /></div>
        </div>
        <button type="button" autoFocus aria-label="Enter portfolio">{mounted === 5 ? '▮ Press any key to enter ▮' : '▮ Mounting volumes… ▮'}</button>
      </div>
    </div>
  )
}

function Desktop() {
  return (
    <section className="desktop" id="home" aria-labelledby="desktop-title">
      <div className="desktop-identity">
        <div className="portrait-screen"><img src="/assets/rayhan-formal.png" alt="Rayhan Sayed wearing a black blazer" /></div>
        <p className="desktop-role">AI engineer · Pune, India</p>
        <div className="arcade-title"><ArcadeTrail character="mario" /><h1 id="desktop-title">Rayhan Sayed</h1></div>
        <p className="desktop-summary">AI engineer building intelligent systems, backed by strong DSA and full-stack foundations.</p>
        <div className="desktop-actions"><a href="#projects">See my work ↗</a><a href="#contact">Get in touch ↗</a></div>
        <small>Python · React · FastAPI · SQL · Machine Learning</small>
      </div>
      <div className="volumes">{volumes.map(([label, file, id]) =>
        <a href={'#' + id} key={id}><b aria-hidden="true">▸</b><small>{file}</small><span>{label}</span></a>
      )}</div>
    </section>
  )
}

function ContactAndStatus() {
  const [copied, setCopied] = useState(false)
  const toastTimerRef = useRef(null)
  const email = decodeEmail()

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), [])

  const handleEmailClick = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => fallbackCopy(email))
    } else {
      fallbackCopy(email)
    }

    setCopied(true)
    window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setCopied(false), 2200)
    window.setTimeout(() => { window.location.href = `mailto:${email}` }, 260)
  }

  return (
    <section className="contact contact-and-status" id="contact">
      <div className="contact-heading" data-reveal>
        <div className="identity-lockup">
          <img src="/assets/rayhan-casual.png" alt="Rayhan Sayed" />
          <div><strong>Rayhan Sayed</strong><span>Pune, India</span></div>
        </div>
        <h2>Let&apos;s build<br />something useful.</h2>
      </div>

      <div className="contact-content" data-reveal>
        <div className="contact-topline">
          <div>
            <p className="contact-kicker">Connections</p>
            <p>Direct channels. No form, no funnel.</p>
          </div>
          <div className="system-status" role="status" aria-label="System status: Live">
            <span className="status-dot" aria-hidden="true" />
            <span>System status</span>
            <strong>Live</strong>
          </div>
        </div>

        <div className="connections-grid">
          <button className="connection-item" type="button" onClick={handleEmailClick} aria-label="Copy email address and open mail client">
            <span className="connection-number" aria-hidden="true">▸</span>
            <span className="connection-copy"><strong>Email</strong><small>{email}</small></span>
            <ArrowIcon />
          </button>
          <a className="connection-item" href={links.phone}>
            <span className="connection-number" aria-hidden="true">▸</span>
            <span className="connection-copy"><strong>Phone</strong><small>+91 72045 33341</small></span>
            <ArrowIcon />
          </a>
          <a className="connection-item" href={links.linkedin} target="_blank" rel="noreferrer">
            <span className="connection-number" aria-hidden="true">▸</span>
            <span className="connection-copy"><strong>LinkedIn</strong><small>Rayhan Sayed</small></span>
            <ArrowIcon />
          </a>
          <a className="connection-item" href={links.github} target="_blank" rel="noreferrer">
            <span className="connection-number" aria-hidden="true">▸</span>
            <span className="connection-copy"><strong>GitHub</strong><small>@rayhan206</small></span>
            <ArrowIcon />
          </a>
          <a className="connection-item" href={links.codechef} target="_blank" rel="noreferrer">
            <span className="connection-number" aria-hidden="true">▸</span>
            <span className="connection-copy"><strong>CodeChef</strong><small>@ray_han0123</small></span>
            <ArrowIcon />
          </a>
          <a className="connection-item" href={links.leetcode} target="_blank" rel="noreferrer">
            <span className="connection-number" aria-hidden="true">▸</span>
            <span className="connection-copy"><strong>LeetCode</strong><small>@ray_han</small></span>
            <ArrowIcon />
          </a>
        </div>

        <div className={`copy-toast ${copied ? 'is-visible' : ''}`} role="status" aria-live="polite" aria-atomic="true">
          <span />Copied! Opening mail client…
        </div>
      </div>

      <footer>
        <span>© 2026 Rayhan Sayed</span>
        <span>Built with intent · <a href={links.resume} download>Download résumé</a></span>
      </footer>
    </section>
  )
}

function Portfolio() {
  const [activeSection, setActiveSection] = useState('home')
  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach((item) => revealObserver.observe(item))
    const sectionObserver = new IntersectionObserver((entries) => { const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (visible) setActiveSection(visible.target.id) }, { rootMargin: '-30% 0px -55%', threshold: [0, 0.2, 0.6] })
    navItems.forEach(([, id]) => { const element = document.getElementById(id); if (element) sectionObserver.observe(element) })
    return () => { revealObserver.disconnect(); sectionObserver.disconnect() }
  }, [])

  return <div className="portfolio"><Header activeSection={activeSection} /><main>
    <Desktop />

    <section className="metrics" aria-label="Career highlights">{[['database', '15,000+', 'records cleaned'], ['chart', '40%', 'less manual reporting'], ['trophy', 'Top 70', 'of 200,000 applicants']].map(([icon, value, label]) => <div className="metric" key={value} data-reveal><MetricIcon type={icon} /><div><strong>{value}</strong><span>{label}</span></div></div>)}</section>

    <section className="experience section-paper" id="experience"><div className="section-layout"><div className="section-intro" data-reveal><p className="section-label">Experience</p><h2>built with data,<br />shipped with care.</h2></div><div className="experience-content" data-reveal><h3>Data Analyst Intern</h3><p className="accent-title">Suvidha Foundation</p><p className="role-meta">Jan. 2026 — Mar. 2026 <span /> Remote</p><p className="role-copy">Cleaned and validated 15,000+ records, wrote recurring SQL reports across five relational tables, and automated Python reporting workflows to cut manual processing time by 40%.</p><ExternalLink className="text-link" href={links.offer}>Offer letter</ExternalLink><div className="experience-list">{[['Data reliability', 'Pandas · NumPy · validation'], ['Recurring reports', 'SQL · joins · aggregations'], ['Workflow automation', 'Python · report generation']].map(([title, detail]) => <div className="ruled-row" key={title}><strong>{title}</strong><span>{detail}</span></div>)}</div></div></div>
      <div className="education" data-reveal><p className="education-title">Education</p><div className="education-item"><h3>Indian Institute of Information Technology, Pune</h3><p>B.Tech. Computer Science and Engineering</p><p>2024 — 2028 <span /> CGPA 8.56 / 10</p></div><div className="education-item"><h3>Our Own English High School, Sharjah</h3><p>High School</p><p>2022 — 2024 <span /> 94.6%</p></div></div>
    </section>

    <ProjectsShowcase />

<section className="skills" id="skills"><ArcadeTrail /><h2 data-reveal>The toolkit</h2><div className="skills-grid">{skills.map(([title, copy]) => <div className="skill-group" key={title} data-reveal><span className="skill-mark" aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></div>)}</div><p className="core-subjects" data-reveal><strong>Core subjects</strong> · Data Structures &amp; Algorithms · Object-Oriented Programming · Database Management Systems</p><SkillSlots /></section>

    <section className="achievements section-paper" id="achievements"><div className="achievements-heading" data-reveal><p className="section-label">Achievements &amp; Leadership</p><h2>more than the code.</h2></div><div className="achievement-list">{achievements.map(([title, meta, copy]) => <article className="achievement-row" key={title} data-reveal><span className="achievement-number" aria-hidden="true">◆</span><h3>{title}</h3><strong>{meta}</strong><p>{copy}</p></article>)}</div></section>

    <ContactAndStatus />
  </main></div>
}

function App() {
  return <div className="app-shell"><NameIntro /><Portfolio /><MotionToggle /></div>
}

export default App
