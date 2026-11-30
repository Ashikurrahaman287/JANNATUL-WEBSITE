import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  AtSign,
  Check,
  Clapperboard,
  Copy,
  ExternalLink,
  Instagram,
  Linkedin,
  MapPin,
  Menu,
  MoveUpRight,
  Play,
  Sparkles,
  X,
} from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'The 12-second hook',
    type: 'Video Editing',
    format: '9:16 / SOCIAL FILM',
    image: 'photo-1550745165-9bc0b252726f',
    imageAlt: 'Colorful retro arcade lights',
    className: 'project-tall',
    role: 'Edit, pacing, sound design',
    tools: 'Premiere Pro · After Effects',
    impact: 'Built around one bright, unmissable opening beat.',
    description: 'A fast-cut social concept designed to make the first few seconds count.',
  },
  {
    id: 2,
    title: 'Good things in motion',
    type: 'Motion Design',
    format: 'MOTION STUDY / 16:9',
    image: 'photo-1618005182384-a83a8bd57fbe',
    imageAlt: 'Liquid abstract colors blending together',
    className: 'project-wide',
    role: 'Art direction, motion system',
    tools: 'After Effects · Illustrator',
    impact: 'A flexible visual language for launch-day storytelling.',
    description: 'A kinetic color study bringing a new product identity to life.',
  },
  {
    id: 3,
    title: 'A little louder',
    type: 'Graphic Design',
    format: 'CAMPAIGN ART / 4:5',
    image: 'photo-1531058020387-3be344556be6',
    imageAlt: 'Colorful light installations at an event',
    className: 'project-square',
    role: 'Visual identity, campaign layout',
    tools: 'Illustrator · Photoshop',
    impact: 'A punchy poster system made to read at a glance.',
    description: 'High-contrast campaign artwork built for screens, feeds, and print.',
  },
  {
    id: 4,
    title: 'Small frames, big feeling',
    type: 'Video Editing',
    format: 'REEL SERIES / 9:16',
    image: 'photo-1535223289827-42f1e9919769',
    imageAlt: 'Immersive neon light installation',
    className: 'project-square',
    role: 'Edit, story structure, finishing',
    tools: 'Premiere Pro · CapCut',
    impact: 'A repeatable edit rhythm for a multi-part series.',
    description: 'A vertical-first set of short edits with a clear visual through-line.',
  },
  {
    id: 5,
    title: 'Signals for tomorrow',
    type: 'Motion Design',
    format: 'TITLE SEQUENCE / 16:9',
    image: 'photo-1519608487953-e999c86e7455',
    imageAlt: 'Night sky with a luminous violet horizon',
    className: 'project-wide',
    role: 'Concept, type animation, compositing',
    tools: 'After Effects · Photoshop',
    impact: 'A modular sequence with room for new stories to grow.',
    description: 'A motion-led opener exploring rhythm, type, and electric color.',
  },
  {
    id: 6,
    title: 'Make it make sense',
    type: 'Graphic Design',
    format: 'SOCIAL SYSTEM / CAROUSEL',
    image: 'photo-1498050108023-c5249f4df085',
    imageAlt: 'Creative workspace with a laptop and notebooks',
    className: 'project-tall',
    role: 'Design system, layout, art direction',
    tools: 'Figma · Illustrator',
    impact: 'A consistent set of assets for a busy content calendar.',
    description: 'A crisp social template suite that keeps a growing brand coherent.',
  },
]

const filters = ['All', 'Video Editing', 'Motion Design', 'Graphic Design']
const marqueeItems = ['VIDEO EDITING', 'MOTION DESIGN', 'GRAPHIC DESIGN', 'OPERATIONS', 'CRM']
const emails = ['jannat@spudblocks.com', 'jannat@undergraduatehub.com']

const socialLinks = [
  { label: 'X', href: 'https://x.com/J_Ash_Ascendex', icon: AtSign },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jannatul-fardusi-642a97436/', icon: Linkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/jannatul.fardusi.ash/', icon: Instagram },
]

const spring = { type: 'spring', stiffness: 82, damping: 19 }
const headlineContainerVariants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.12, staggerChildren: 0.14 } },
}
const headlineLineVariants = {
  hidden: { opacity: 0, y: '110%', rotate: 2 },
  visible: { opacity: 1, y: 0, rotate: 0, transition: spring },
}

function Reveal({ children, className = '', delay = 0, reducedMotion, ...props }) {
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ ...spring, delay: reducedMotion ? 0 : delay }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

function SectionLabel({ number, children }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="section-label-line" />
      <span>{children}</span>
    </div>
  )
}

function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeProject, setActiveProject] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [previewActive, setPreviewActive] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState('')
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progressScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 })
  const visibleProjects = activeFilter === 'All'
    ? projects
    : projects.filter((project) => project.type === activeFilter)

  useEffect(() => {
    if (!activeProject) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [activeProject])

  useEffect(() => {
    if (!copiedEmail) return undefined
    const timer = window.setTimeout(() => setCopiedEmail(''), 2200)
    return () => window.clearTimeout(timer)
  }, [copiedEmail])

  async function copyEmail(email) {
    try {
      await navigator.clipboard.writeText(email)
      setCopiedEmail(email)
    } catch {
      setCopiedEmail('Copy unavailable')
    }
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />
      <header className="site-header">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a className="brand-mark" href="#top" aria-label="Jannatul Fardusi home">JANNATUL FARDUSI<span>.</span></a>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero-section page-wrap">
          <div className="hero-copy">
            <motion.div
              className="eyebrow hero-eyebrow"
              initial={reducedMotion ? false : { opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...spring, delay: 0.08 }}
            >
              <span className="status-dot" />
              CREATIVE SPECIALIST <span className="eyebrow-slash">/</span> OPERATIONS LEAD
            </motion.div>
            <motion.h1
              variants={headlineContainerVariants}
              initial={reducedMotion ? false : 'hidden'}
              animate="visible"
            >
              <span className="headline-mask"><motion.span variants={headlineLineVariants}>I make the</motion.span></span>
              <span className="headline-mask"><motion.span className="headline-accent" variants={headlineLineVariants}>scroll stop.</motion.span></span>
            </motion.h1>
            <motion.p
              className="hero-role"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.24 }}
            >
              Video editor <span>·</span> motion designer <span>·</span> graphic designer
            </motion.p>
            <motion.p
              className="hero-description"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.31 }}
            >
              High-impact visual stories, built with an operator&apos;s eye. I help brands and startups make more of every frame, team, and idea.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ ...spring, delay: 0.39 }}
            >
              <a className="button button-lime" href="#work">Explore the work <ArrowDownRight size={17} /></a>
              <a className="button button-outline" href="https://www.instagram.com/jannatul.fardusi.ash/" target="_blank" rel="noreferrer">Instagram Reels <ArrowUpRight size={16} /></a>
            </motion.div>
            <motion.div
              className="hero-location"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.55 }}
            >
              <MapPin size={14} /> Dhaka, Bangladesh <span className="location-divider">—</span> available worldwide
            </motion.div>
          </div>

          <motion.div
            className="hero-art"
            initial={reducedMotion ? false : { opacity: 0, x: 34, rotate: 2, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
            transition={{ ...spring, delay: 0.2 }}
          >
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="reel-frame">
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85"
                alt="Abstract liquid color artwork used as a showreel placeholder"
              />
              <div className="reel-scrim" />
              <div className="reel-topline"><span>JANNATUL FARDUSI — SELECTED WORK</span><span className="reel-timecode">00:01:24:08</span></div>
              <div className="reel-center">
                <motion.button
                  type="button"
                  className={`play-button ${previewActive ? 'is-playing' : ''}`}
                  aria-label={previewActive ? 'Pause showreel preview' : 'Play showreel preview'}
                  onClick={() => setPreviewActive((active) => !active)}
                  whileHover={reducedMotion ? undefined : { scale: 1.06 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                  animate={reducedMotion ? undefined : { scale: [1, 1.035, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {previewActive ? <span className="pause-mark" /> : <Play size={22} fill="currentColor" />}
                </motion.button>
                <span className="reel-caption">{previewActive ? 'PREVIEW IN PROGRESS' : 'PLAY THE SHOWREEL'}</span>
              </div>
              <div className={`reel-timeline ${previewActive ? 'timeline-playing' : ''}`}>
                <span className="timeline-playhead" />
                <span /><span /><span /><span /><span /><span /><span />
              </div>
            </div>
            <motion.div
              className="hero-sticker"
              animate={reducedMotion ? undefined : { rotate: [7, 11, 7], y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span>MAKE</span><Sparkles size={16} /><span>IT</span><span>MOVE</span>
            </motion.div>
            <div className="hero-index"><span>01</span> / 06</div>
            <div className="hero-art-caption"><span>SELECTED FRAMES</span><span>DHaka, BD · 2026</span></div>
          </motion.div>
          <a className="scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><span className="scroll-cue-line" /></a>
        </section>

        <section className="marquee-band" aria-label="Creative and operational capabilities">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
                {marqueeItems.map((item) => (
                  <span className="marquee-item" key={`${copy}-${item}`}>{item}<span className="marquee-star">✳</span></span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="work-section section-space page-wrap">
          <div className="section-heading-row">
            <Reveal reducedMotion={reducedMotion}>
              <SectionLabel number="01">THE WORK</SectionLabel>
              <h2 className="section-title">Made to <span>move.</span></h2>
            </Reveal>
            <Reveal className="work-heading-aside" reducedMotion={reducedMotion} delay={0.08}>
              <span className="tiny-cross">✳</span>
              <p>A few frames from a bigger picture.<br />More projects landing soon.</p>
            </Reveal>
          </div>

          <div className="filter-row" role="tablist" aria-label="Filter projects by discipline">
            {filters.map((filter) => (
              <button
                className={`filter-button ${activeFilter === filter ? 'is-active' : ''}`}
                type="button"
                key={filter}
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}<span>{filter === 'All' ? '06' : String(projects.filter((project) => project.type === filter).length).padStart(2, '0')}</span>
              </button>
            ))}
          </div>

          <motion.div className="project-grid" layout>
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <motion.button
                  className={`project-card ${project.className}`}
                  key={project.id}
                  type="button"
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.14 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.97 }}
                  whileHover={reducedMotion ? undefined : { y: -4, scale: 1.008 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.995 }}
                  transition={{ ...spring, delay: reducedMotion ? 0 : index * 0.055 }}
                  onClick={() => setActiveProject(project)}
                  aria-label={`View project: ${project.title}`}
                >
                  <span className="project-image-wrap">
                    <img
                      className="project-image"
                      src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1000&q=82`}
                      alt={project.imageAlt}
                      loading="lazy"
                    />
                    <span className="project-image-grade" />
                    <span className="project-format">{project.format}</span>
                    <span className="project-open"><MoveUpRight size={18} /><span>VIEW</span></span>
                    <span className="project-category">{project.type}</span>
                  </span>
                  <span className="project-info">
                    <span className="project-title">{project.title}</span>
                    <span className="project-arrow"><ArrowUpRight size={18} /></span>
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
          <div className="work-bottom-line"><span>END OF CURRENT CUT</span><span>MORE IN THE EDIT BAY <ArrowRight size={14} /></span></div>
        </section>

        <section id="experience" className="experience-section section-space">
          <div className="page-wrap">
            <div className="section-heading-row experience-heading-row">
              <Reveal reducedMotion={reducedMotion}>
                <SectionLabel number="02">BEHIND THE SCENES</SectionLabel>
                <h2 className="section-title">Creative by nature.<br /><span>Operator by instinct.</span></h2>
              </Reveal>
              <Reveal className="experience-heading-aside" reducedMotion={reducedMotion} delay={0.08}>
                <p>Good work needs good systems. I bring the same intention to teams, workflows, and the details that keep ideas moving.</p>
              </Reveal>
            </div>

            <div className="experience-layout">
              <div className="experience-list">
                <Reveal reducedMotion={reducedMotion}>
                  <article className="experience-item">
                    <div className="experience-meta"><span>2026 — PRESENT</span><span className="experience-index">01</span></div>
                    <div className="experience-main">
                      <div><h3>Co-Founder</h3><p className="company-name">Undergraduate HUB</p></div>
                      <ArrowUpRight className="experience-arrow" size={20} />
                    </div>
                    <p className="experience-description">Setting strategic direction, shaping a community-first product, and building the foundations for sustainable growth.</p>
                    <div className="experience-tags"><span>STRATEGY</span><span>COMMUNITY</span><span>PRODUCT DIRECTION</span></div>
                  </article>
                </Reveal>
                <Reveal reducedMotion={reducedMotion} delay={0.09}>
                  <article className="experience-item">
                    <div className="experience-meta"><span>2025 — PRESENT</span><span className="experience-index">02</span></div>
                    <div className="experience-main">
                      <div><h3>Head of Operations <span>&</span> Graphic Design</h3><p className="company-name">Spudblocks</p></div>
                      <ArrowUpRight className="experience-arrow" size={20} />
                    </div>
                    <p className="experience-description">Connecting day-to-day operations with a distinctive visual brand, clear workflows, and useful CRM systems.</p>
                    <div className="experience-tags"><span>OPERATIONS</span><span>CRM SYSTEMS</span><span>BRAND DESIGN</span></div>
                  </article>
                </Reveal>
              </div>

              <Reveal className="capability-panel" reducedMotion={reducedMotion} delay={0.12}>
                <div className="capability-head"><span>THE TWO-SIDED TOOLKIT</span><Sparkles size={16} /></div>
                <div className="capability-block capability-creative">
                  <div className="capability-title"><Clapperboard size={18} /><h3>Creative suite</h3></div>
                  <ul><li>Video editing</li><li>Motion design</li><li>Graphic design</li><li>Visual storytelling</li></ul>
                </div>
                <div className="capability-divider"><span>+</span></div>
                <div className="capability-block capability-ops">
                  <div className="capability-title"><Sparkles size={18} /><h3>Operations & strategy</h3></div>
                  <ul><li>Operations management</li><li>CRM & workflow systems</li><li>Team leadership</li><li>Growth strategy</li></ul>
                </div>
                <div className="capability-foot"><span>IDEAS, MEET EXECUTION.</span><span>JANNATUL FARDUSI / 2026</span></div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="about" className="about-section section-space page-wrap">
          <Reveal className="about-stamp" reducedMotion={reducedMotion}>
            <span>CURIOUS<br />BY DESIGN</span><Sparkles size={19} />
          </Reveal>
          <Reveal className="about-copy" reducedMotion={reducedMotion} delay={0.05}>
            <SectionLabel number="03">A LITTLE ABOUT ME</SectionLabel>
            <h2 className="about-title">I like my ideas <span>bold,</span><br />and my details <span>buttoned up.</span></h2>
            <p>I&apos;m Jannatul, a creative specialist and operations leader based in Dhaka. I move between the edit timeline and the big-picture plan, making thoughtful visual work and building the structure that helps creative teams do their best work.</p>
            <a href="#contact" className="text-link">Let&apos;s make something matter <ArrowUpRight size={17} /></a>
          </Reveal>
          <Reveal className="about-portrait" reducedMotion={reducedMotion}>
            <div className="portrait-frame">
              <img
                src="/images/jannatul-fardusi.webp"
                alt="Formal illustrated portrait of Jannatul Fardusi wearing glasses, a dark hijab, and a yellow top."
                loading="lazy"
              />
              <span className="portrait-index">PORTRAIT / 2026</span>
            </div>
            <div className="portrait-caption"><span>JANNATUL FARDUSI</span><span>BANASREE, DHAKA, BANGLADESH</span></div>
          </Reveal>
        </section>

        <section id="contact" className="contact-section section-space">
          <div className="page-wrap">
            <div className="contact-intro">
              <Reveal reducedMotion={reducedMotion}>
                <SectionLabel number="04">LET&apos;S MAKE A GOOD THING</SectionLabel>
                <h2 className="contact-title">Have a good<br />one in <span>mind?</span></h2>
                <p>Tell me what you&apos;re building. I&apos;d love to hear about it.</p>
              </Reveal>
            </div>
            <Reveal className="contact-details" reducedMotion={reducedMotion} delay={0.08}>
              <div className="contact-email-intro"><span>DIRECT EMAIL</span><p>Choose the right inbox and say hello.</p></div>
              <div className="email-list" aria-label="Email Jannatul Fardusi directly">
                {emails.map((email, index) => (
                  <motion.div
                    className="email-row"
                    key={email}
                    initial={reducedMotion ? false : { opacity: 0, x: 12 }}
                    whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    whileHover={reducedMotion ? undefined : { x: 6 }}
                    transition={{ ...spring, delay: reducedMotion ? 0 : index * 0.09 }}
                  >
                    <a href={`mailto:${email}`}>{email}</a>
                    <button type="button" className="copy-button" onClick={() => copyEmail(email)} aria-label={`Copy ${email}`} title="Copy email">
                      {copiedEmail === email ? <Check size={16} /> : <Copy size={15} />}
                    </button>
                  </motion.div>
                ))}
                <span className="copy-status" aria-live="polite">{copiedEmail && copiedEmail !== 'Copy unavailable' ? 'EMAIL COPIED' : copiedEmail}</span>
              </div>
              <div className="contact-location"><MapPin size={17} /><span>Banasree, Dhaka<br />Bangladesh</span></div>
              <div className="social-links">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a href={href} key={label} target="_blank" rel="noreferrer" aria-label={label} title={label}><Icon size={17} /></a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-wrap footer-inner">
          <a className="brand-mark footer-mark" href="#top" aria-label="Back to top">JANNATUL FARDUSI<span>.</span></a>
          <span className="copyright">© 2021 – 2026 Jannatul Fardusi. All rights reserved.</span>
          <div className="footer-right">
            <div className="footer-socials">{socialLinks.map(({ label, href, icon: Icon }) => <a href={href} key={label} target="_blank" rel="noreferrer" aria-label={label}><Icon size={16} /></a>)}</div>
            <a className="back-top" href="#top">BACK TO TOP <ArrowUp size={14} /></a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => event.target === event.currentTarget && setActiveProject(null)}
          >
            <motion.section
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              initial={reducedMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={spring}
            >
              <button type="button" className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close project details"><X size={20} /></button>
              <div className="modal-image">
                <img src={`https://images.unsplash.com/${activeProject.image}?auto=format&fit=crop&w=1200&q=88`} alt={activeProject.imageAlt} />
                <span className="modal-image-label">PROJECT 0{activeProject.id} / SELECTED WORK</span>
              </div>
              <div className="modal-content">
                <div className="modal-kicker">{activeProject.type} <span>·</span> {activeProject.format}</div>
                <h2 id="modal-title">{activeProject.title}</h2>
                <p className="modal-description">{activeProject.description}</p>
                <div className="modal-details">
                  <div><span>ROLE</span><p>{activeProject.role}</p></div>
                  <div><span>TOOLS</span><p>{activeProject.tools}</p></div>
                  <div><span>IMPACT</span><p>{activeProject.impact}</p></div>
                </div>
                <a className="modal-contact-link" href="#contact" onClick={() => setActiveProject(null)}>Discuss a project <ArrowUpRight size={16} /></a>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
