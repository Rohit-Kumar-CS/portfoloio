import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import heroImg from './assets/hero-portrait.jpg'
import arrow from './assets/Arrow Up Left Contained1.png'

import html from './assets/html5-plain.png'
import js from './assets/javascript-plain.png'
import redux from './assets/redux-original.png'
import react from './assets/react-original.png'
import css from './assets/css3-plain.png'
import tailwind from './assets/tailwindcss-plain.png'
import bootstrap from './assets/bootstrap-original.png'
import cLang from './assets/c-original.png'
import python from './assets/python-original.png'
import cppLang from './assets/cplusplus.png'
import frameMotion from './assets/framer-motion 1.png'
import database from './assets/mysql-plain-wordmark.png'
import github from './assets/github-original.png'
import git from './assets/git-plain.png'
import figma from './assets/figma-original.png'

import resumePdf from './assets/Rohit_Kumar_Resume.pdf'

import { profile, projects, stats, certificates } from './data'

const skills = [
  { title: 'Front-End Development', text: 'Responsive, user-friendly interfaces with React and modern JavaScript.', icons: [[html, 'HTML5'], [js, 'JavaScript'], [react, 'React'], [redux, 'Redux']] },
  { title: 'Styling & Design', text: 'Clean, responsive layouts with Tailwind CSS and Bootstrap.', icons: [[css, 'CSS3'], [tailwind, 'Tailwind'], [bootstrap, 'Bootstrap']] },
  { title: 'Programming Languages', text: 'Problem solving and data structures in Python, C++ and C.', icons: [[python, 'Python'], [cppLang, 'C++'], [cLang, 'C']] },
  { title: 'Web Animations', text: 'Smooth animations and micro-interactions with Framer Motion.', icons: [[frameMotion, 'Framer Motion']] },
  { title: 'Databases', text: 'SQL queries, ETL and data handling with MySQL, plus Firebase Firestore.', icons: [[database, 'MySQL']] },
  { title: 'Version Control', text: 'Day-to-day workflow with Git and GitHub.', icons: [[github, 'GitHub'], [git, 'Git']] },
  { title: 'Data & Machine Learning', text: 'Pandas, NumPy and Scikit-learn for prediction, clustering and NLP.', tags: ['Pandas', 'NumPy', 'Scikit-learn', 'NLP'] },
  { title: 'Core CS Concepts', text: 'A solid base in how software and systems work.', tags: ['Operating Systems', 'Computer Networks', 'DSA', 'OOPs'] },
  { title: 'UI/UX Design', text: 'Wireframes and prototypes in Figma.', icons: [[figma, 'Figma']] },
]

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } }
const item = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }

/* ---------- icons ---------- */
const MailIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)
const InstagramIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)
const LinkedInIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
  </svg>
)
const GitHubIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
)

const socials = [
  { label: 'Instagram', href: profile.instagram, Icon: InstagramIcon, external: true },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedInIcon, external: true },
  { label: 'GitHub', href: profile.github, Icon: GitHubIcon, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: MailIcon },
]

function SocialRow({ variant = 'glass' }) {
  const styles = variant === 'glass'
    ? 'bg-white/15 border-white/30 text-white hover:bg-white hover:text-black backdrop-blur'
    : 'bg-neutral-100 border-neutral-200 text-neutral-700 hover:bg-neutral-900 hover:text-white'
  return (
    <div className="flex items-center gap-2">
      {socials.map(({ label, href, Icon, external }) => (
        <motion.a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition-colors ${styles}`}
        >
          <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
        </motion.a>
      ))}
    </div>
  )
}

/* ---------- nav ---------- */
const NavSvg = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 sm:h-[22px] sm:w-[22px]" aria-hidden="true">{children}</svg>
)
const navItems = [
  { id: 'home', label: 'Home', icon: <NavSvg><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></NavSvg> },
  { id: 'skills-section', label: 'Skills', icon: <NavSvg><path d="m12 2 10 5-10 5L2 7z" /><path d="m2 17 10 5 10-5" /><path d="m2 12 10 5 10-5" /></NavSvg> },
  { id: 'projects-section', label: 'Projects', icon: <NavSvg><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></NavSvg> },
  { id: 'certificates-section', label: 'Certificates', icon: <NavSvg><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></NavSvg> },
  { id: 'resume-section', label: 'Resume', icon: <NavSvg><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" /></NavSvg> },
]

function NavButton({ active, onClick, label, children }) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      whileTap={{ scale: 0.95 }}
      className={`flex min-w-[58px] sm:min-w-[78px] flex-col items-center gap-1 rounded-xl px-2 sm:px-3 py-2 transition-colors cursor-pointer ${active ? 'bg-white text-black' : 'text-white/75 hover:bg-white/10 hover:text-white'}`}
    >
      {children}
      <span className="text-[10px] sm:text-[11px] font-medium leading-none">{label}</span>
    </motion.button>
  )
}

/* ---------- project card ---------- */
function ProjectCard({ p }) {
  return (
    <motion.article
      variants={item}
      className="group flex flex-col rounded-2xl border border-neutral-200 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900">
        <img
          src={p.image}
          alt={`${p.title} preview`}
          loading="lazy"
          className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${p.cover ? 'object-cover' : 'object-contain p-3'}`}
        />
        {p.featured && (
          <span className="absolute top-3 left-3 rounded-full bg-black/70 backdrop-blur px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">Featured</span>
        )}
      </div>
      <div className="flex flex-col flex-1 gap-3 p-5">
        <h3 className="text-lg font-semibold text-neutral-900">{p.title}</h3>
        <p className="text-sm text-neutral-600 leading-relaxed flex-1">{p.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <span key={t} className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700">{t}</span>
          ))}
        </div>
        <div className="flex items-center gap-4 pt-1 text-sm font-medium">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-neutral-900 hover:text-blue-600 transition-colors">
              <img src={arrow} alt="" className="w-6 h-6" /> Live demo
            </a>
          )}
          <a href={p.code} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-neutral-900 transition-colors">Source code</a>
        </div>
      </div>
    </motion.article>
  )
}

/* ---------- contact form ----------
   A website cannot send email by itself, so the form posts to a free form service
   that forwards it to my Gmail.
   Default: FormSubmit (no signup). The first message triggers an activation email
   to the inbox: open it and click "Activate".
   Alternative: Web3Forms. Get a free access key at web3forms.com (it is emailed to you),
   paste it below and it is used instead. */
const WEB3FORMS_KEY = ''
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '', _honey: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('')

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`)}&body=${encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)}`

  const submit = async (e) => {
    e.preventDefault()
    if (form._honey) return // bot
    setStatus('sending')
    setErrorMsg('')
    try {
      const useWeb3 = Boolean(WEB3FORMS_KEY)
      const res = await fetch(useWeb3 ? 'https://api.web3forms.com/submit' : FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(
          useWeb3
            ? { access_key: WEB3FORMS_KEY, subject: `Portfolio message from ${form.name}`, from_name: form.name, name: form.name, email: form.email, message: form.message }
            : { name: form.name, email: form.email, message: form.message, _subject: `Portfolio message from ${form.name}`, _replyto: form.email, _template: 'table', _captcha: 'false' },
        ),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && String(data.success) === 'true') {
        setStatus('sent')
        setForm({ name: '', email: '', message: '', _honey: '' })
      } else {
        setErrorMsg(data.message || `The mail service answered with status ${res.status}.`)
        setStatus('error')
      }
    } catch {
      setErrorMsg('Network problem. Please check your connection.')
      setStatus('error')
    }
  }

  const field = 'w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:bg-white focus:outline-none transition-colors'
  const label = 'text-[11px] font-semibold uppercase tracking-wide text-neutral-500'

  if (status === 'sent') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <div className="text-3xl mb-2">✓</div>
        <h3 className="text-lg font-semibold text-neutral-900">Message sent</h3>
        <p className="text-sm text-neutral-600 mt-1">Thanks for reaching out. I will reply to you by email soon.</p>
        <button onClick={() => setStatus('idle')} className="mt-5 text-sm font-medium text-neutral-900 underline cursor-pointer">Send another message</button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      {/* honeypot: hidden from people, bots fill it */}
      <input type="text" name="_honey" value={form._honey} onChange={update('_honey')} tabIndex={-1} autoComplete="off" className="hidden" />
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-name" className={label}>Your name</label>
          <input id="c-name" required type="text" value={form.name} onChange={update('name')} placeholder="Your full name" className={field} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-email" className={label}>Your email</label>
          <input id="c-email" required type="email" value={form.email} onChange={update('email')} placeholder="name@gmail.com" className={field} />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="c-msg" className={label}>Message</label>
        <textarea id="c-msg" required rows="5" value={form.message} onChange={update('message')} placeholder="Tell me about your project or opportunity..." className={`${field} resize-none`} />
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="rounded-xl bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white hover:bg-neutral-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </button>
      {status === 'error' && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700 leading-relaxed">
          Could not send the message. <span className="opacity-80">{errorMsg}</span>
          <div className="mt-2">
            <a href={mailtoHref} className="font-semibold underline">Open it in your email app instead</a>
            <span className="opacity-80"> or write to </span>
            <a href={`mailto:${profile.email}`} className="font-semibold underline">{profile.email}</a>
          </div>
        </div>
      )}
    </form>
  )
}

/* ---------- app ---------- */
function App() {
  const [view, setView] = useState('home') // home | docs
  const [active, setActive] = useState('home')
  const [isCvOpen, setIsCvOpen] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setIsContactOpen(false)
        setIsCvOpen(false)
        setSelectedCertificate(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const scrollToId = (id) => {
    setTimeout(() => {
      if (id === 'home' || id === 'resume-section') window.scrollTo({ top: 0, behavior: 'smooth' })
      else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
  }

  const goHome = (id) => { setView('home'); setActive(id); scrollToId(id) }
  const goDocs = (id) => { setView('docs'); setActive(id); scrollToId(id) }
  const goContact = () => setIsContactOpen(true)


  return (
    <>
      {/* Floating navigation */}
      <nav aria-label="Sections" className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 max-w-[96vw]">
        <div className="flex items-center justify-center gap-0.5 sm:gap-1 rounded-2xl border border-white/20 bg-black/85 p-1.5 shadow-lg backdrop-blur-xl">
          {navItems.map((n) => {
            const isDocs = n.id === 'certificates-section' || n.id === 'resume-section'
            return (
              <NavButton key={n.id} label={n.label} active={active === n.id} onClick={() => (isDocs ? goDocs(n.id) : goHome(n.id))}>
                {n.icon}
              </NavButton>
            )
          })}
        </div>
      </nav>

      {view === 'home' && (
        <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* HERO */}
          <section className="relative w-full overflow-hidden bg-[#070b14] md:h-svh md:min-h-[560px]">
            <div className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-indigo-600/25 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 top-1/3 h-[520px] w-[520px] rounded-full bg-sky-500/20 blur-3xl" />

            {/* photo: blends into the dark background on its left and bottom edges */}
            <div className="hero-photo relative h-[470px] w-full md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[min(60%,820px)]">
              <img
                src={heroImg}
                alt="Rohit Kumar sitting in front of the Buddha statue at Gautam Buddha University"
                className="h-full w-full object-cover object-[50%_100%] saturate-[0.92] contrast-[1.03] md:object-[50%_85%]"
              />
              <div className="absolute inset-0 bg-[#070b14]/15" />
            </div>

            {/* top bar */}
            <div className="absolute inset-x-0 top-0 z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 pt-5 sm:px-10 sm:pt-7 lg:max-w-none lg:px-32">
              <span className="text-sm font-medium tracking-tight text-white drop-shadow sm:text-base">@Code by Rohit</span>
              <SocialRow />
            </div>

            {/* intro */}
            <div className="relative z-10 mx-auto flex w-full max-w-6xl -mt-16 px-5 pb-28 sm:px-10 md:mt-0 md:h-full md:items-end md:pb-32 lg:max-w-none lg:px-32">
              <div className="w-full max-w-md md:max-w-[50%]">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70 sm:text-xs sm:tracking-[0.22em]">MCA Student · Front-End Developer</p>
                <h1 className="text-[clamp(1.9rem,3.9vw,3.5rem)] font-semibold leading-[1.06] tracking-tight text-white md:whitespace-nowrap">
                  Creative Developer<br />&amp; Designer
                </h1>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-[15px]">
                  I build modern web apps with React and Firebase, and explore data and machine learning with Python.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={() => goHome('projects-section')} className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 hover:bg-neutral-200 transition-colors cursor-pointer">View my work</button>
                  <button onClick={goContact} className="rounded-full border border-white/50 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer">Contact me</button>
                </div>
              </div>
            </div>
          </section>

          {/* ABOUT */}
          <section className="bg-white px-5 sm:px-10 lg:px-32 py-12 sm:py-16">
            <div className="mx-auto grid w-full max-w-6xl lg:max-w-none gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-center">
              <div>
                <p className="text-lg sm:text-xl md:text-2xl font-semibold leading-relaxed text-neutral-900">
                  MCA student and aspiring Front-End Developer at Gautam Buddha University. I build modern web applications and turn ideas into meaningful digital experiences.
                </p>
                <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
                  I work with React, Tailwind CSS and Firebase on the web, and Python, Pandas and Scikit-learn for data and machine learning.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-neutral-900">{s.value}</div>
                    <div className="mt-1 text-[11px] sm:text-xs text-neutral-500 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PROJECTS */}
          <section id="projects-section" className="bg-white px-5 sm:px-10 lg:px-32 pt-6 pb-16 sm:pb-24 scroll-mt-6">
            <div className="mx-auto w-full max-w-6xl lg:max-w-none">
              <div className="mb-8 sm:mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900">Selected Work</h2>
                <p className="max-w-md text-sm text-neutral-500 leading-relaxed">Web apps, data projects and practice work from my GitHub, with live demos where available.</p>
              </div>
              <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p) => <ProjectCard key={p.title} p={p} />)}
              </motion.div>
              <div className="mt-12 text-center">
                <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border-2 border-neutral-900 px-7 py-3 text-sm sm:text-base font-semibold text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors">
                  See all repositories on GitHub
                </a>
              </div>
            </div>
          </section>

          {/* SKILLS */}
          <section id="skills-section" className="relative overflow-hidden bg-[#070b14] px-5 sm:px-10 lg:px-32 py-14 sm:py-20 text-white scroll-mt-6">
            <div className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-indigo-600/25 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 top-1/3 h-[420px] w-[420px] rounded-full bg-indigo-600/15 blur-3xl" />
            <div className="relative z-10 mx-auto w-full max-w-6xl lg:max-w-none">
              <h2 className="mb-10 sm:mb-14 text-center text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">Skills that fuel my passion</h2>
              <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {skills.map((s) => (
                  <motion.div key={s.title} variants={item} className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.05] p-5 sm:p-6 backdrop-blur-sm">
                    <div className="flex flex-wrap gap-2.5 min-h-10">
                      {s.icons?.map(([src, alt]) => (
                        <div key={alt} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><img src={src} alt={alt} className="w-5" /></div>
                      ))}
                      {s.tags?.map((t) => (
                        <span key={t} className="self-center rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-neutral-200">{t}</span>
                      ))}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1.5">{s.title}</h3>
                      <p className="text-sm text-white/65 leading-relaxed">{s.text}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        </motion.main>
      )}

      {/* RESUME & CERTIFICATES */}
      {view === 'docs' && (
        <motion.main initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative min-h-screen overflow-hidden bg-[#070b14] text-white px-5 sm:px-10 pt-14 sm:pt-20 pb-32">
          <div className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-indigo-600/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 top-1/3 h-[420px] w-[420px] rounded-full bg-indigo-600/15 blur-3xl" />
          <div className="relative mx-auto w-full max-w-5xl">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">Documents</p>
            <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">Resume &amp; Certificates</h1>
            <p className="mt-4 max-w-xl text-sm sm:text-base text-neutral-400">Everything in one place: my one-page resume, and my workshops, courses and conferences.</p>

            {/* Resume */}
            <section id="resume-section" className="mt-12 scroll-mt-6">
              <div className="grid gap-8 rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-sm p-5 sm:p-8 md:grid-cols-[1fr_1.15fr] md:items-center">
                <div>
                  <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-300">PDF · 1 page</span>
                  <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight">Rohit Kumar</h2>
                  <p className="mt-1 text-sm text-neutral-400">MCA · Front-End Developer</p>
                  <ul className="mt-5 flex flex-col gap-2.5 text-sm text-neutral-300">
                    <li className="flex gap-3"><span className="text-neutral-500">Education</span>MCA, Gautam Buddha University · CGPA 8.35</li>
                    <li className="flex gap-3"><span className="text-neutral-500">Projects</span>Firebase blog, Telecom ML, React apps</li>
                    <li className="flex gap-3"><span className="text-neutral-500">Skills</span>React, Python, SQL, Firebase, C++</li>
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href={resumePdf} download="Rohit_Kumar_Resume.pdf" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-200 transition-colors">Download PDF</a>
                    <button onClick={() => setIsCvOpen(true)} className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer">View full size</button>
                  </div>
                </div>
                <button onClick={() => setIsCvOpen(true)} aria-label="Open resume" className="group relative block h-[380px] sm:h-[440px] overflow-hidden rounded-2xl border border-neutral-700 bg-white shadow-2xl cursor-zoom-in">
                  <iframe title="Resume preview" src={`${resumePdf}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`} className="pointer-events-none h-[640px] sm:h-[700px] w-full bg-white" />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-neutral-900">Click to view full resume</span>
                </button>
              </div>
            </section>

            {/* Certificates: shown right away, click only to enlarge */}
            <section id="certificates-section" className="mt-16 scroll-mt-6">
              <div className="mb-6 flex items-end justify-between gap-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Certificates</h2>
                <span className="text-xs sm:text-sm text-neutral-500">Click a certificate to enlarge</span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {certificates.map((c) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.5 }}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-sm hover:border-white/25 transition-colors"
                  >
                    <button onClick={() => setSelectedCertificate(c)} aria-label={`Enlarge ${c.title}`} className="flex h-[210px] sm:h-[230px] items-center justify-center bg-white/[0.06] p-3 cursor-zoom-in">
                      <img src={c.imageUrl} alt={c.title} loading="lazy" className="max-h-full max-w-full rounded-md object-contain shadow-xl transition-transform duration-500 group-hover:scale-[1.04]" />
                    </button>
                    <div className="flex flex-1 flex-col gap-2 p-5">
                      <span className={`self-start rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${c.color}`}>{c.tag}</span>
                      <h3 className="text-lg font-bold leading-snug text-neutral-100">{c.title}</h3>
                      <p className="flex-1 text-sm text-neutral-400 leading-relaxed">{c.issuer}</p>
                      <div className="flex items-center justify-between pt-1 text-xs text-neutral-500">
                        <span>{c.date}</span>
                        {c.verifyUrl && (
                          <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-neutral-300 hover:text-white underline underline-offset-2">Verify ↗</a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>
        </motion.main>
      )}

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="bg-white border-t border-neutral-100 px-5 sm:px-10 pt-14 sm:pt-20 pb-32 scroll-mt-6">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col">
            <span className="mb-3 text-sm font-medium tracking-wide text-neutral-400">That's all for now.</span>
            <h2 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.1] text-neutral-900">Got a project in mind?<br />Let's talk.</h2>
            <p className="mt-5 max-w-md text-sm sm:text-base text-neutral-600 leading-relaxed">Send a message and it will reach my inbox directly. I usually reply within a day or two.</p>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:gap-12 text-sm">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-medium uppercase tracking-wide text-neutral-400">Email</span>
                <a href={`mailto:${profile.email}`} className="font-semibold text-neutral-800 hover:text-blue-600 transition-colors break-all">{profile.email}</a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-medium uppercase tracking-wide text-neutral-400">Phone</span>
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="font-semibold text-neutral-800 hover:text-blue-600 transition-colors">{profile.phoneLabel}</a>
              </div>
            </div>
            <div className="mt-7"><SocialRow variant="light" /></div>
          </div>
          <div className="flex flex-col items-start justify-center gap-5 self-center rounded-3xl border border-neutral-200 bg-neutral-50 p-7 sm:p-10">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-900 text-white"><MailIcon className="h-6 w-6" /></span>
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-neutral-900">Want to work together?</h3>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 leading-relaxed">Tell me about your idea, a role or a question. Your message comes straight to my inbox.</p>
            </div>
            <button onClick={goContact} className="rounded-full bg-neutral-900 px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-neutral-700 transition-colors cursor-pointer">Get in touch</button>
          </div>
        </div>
        <p className="mx-auto mt-14 w-full max-w-6xl border-t border-neutral-200/70 pt-6 text-xs text-neutral-400">© {new Date().getFullYear()} Rohit Kumar</p>
      </footer>

      {/* Contact pop-up */}
      <AnimatePresence>
        {isContactOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsContactOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: 'spring', duration: 0.45 }}
              role="dialog"
              aria-modal="true"
              aria-label="Get in touch"
              className="relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col overflow-y-auto rounded-3xl border border-neutral-100 bg-white p-6 sm:p-8 shadow-2xl"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-neutral-900">Get in touch</h3>
                  <p className="mt-1 text-sm text-neutral-500">Send me a message and I will reply by email.</p>
                </div>
                <button onClick={() => setIsContactOpen(false)} aria-label="Close" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200 transition-colors cursor-pointer">✕</button>
              </div>
              <ContactForm />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Certificate viewer */}
      <AnimatePresence>
        {selectedCertificate && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-10">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedCertificate(null)} className="absolute inset-0 bg-black/90 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 shadow-2xl">
              <div className="flex items-center justify-between gap-3 border-b border-neutral-800 bg-neutral-950/60 p-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">{selectedCertificate.date}</span>
                  <h3 className="text-lg font-bold text-white leading-tight">{selectedCertificate.title}</h3>
                  {selectedCertificate.verifyUrl && (
                    <a href={selectedCertificate.verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs font-semibold text-neutral-300 underline underline-offset-2 hover:text-white">Verify this badge ↗</a>
                  )}
                </div>
                <button onClick={() => setSelectedCertificate(null)} aria-label="Close" className="w-9 h-9 shrink-0 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white cursor-pointer">✕</button>
              </div>
              <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-neutral-950 p-4">
                <img src={selectedCertificate.imageUrl} alt={selectedCertificate.title} className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-md" />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Resume viewer */}
      <AnimatePresence>
        {isCvOpen && (
          <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/90 p-4 sm:p-10 backdrop-blur-md">
            <div onClick={() => setIsCvOpen(false)} className="fixed inset-0 cursor-pointer" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative z-10 my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 shadow-2xl">
              <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-950 p-4">
                <h3 className="text-lg font-bold text-white">Resume</h3>
                <div className="flex items-center gap-2">
                  <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-block rounded-full border border-white/30 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/10">Open in new tab</a>
                  <a href={resumePdf} download="Rohit_Kumar_Resume.pdf" className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-neutral-900 hover:bg-neutral-200">Download PDF</a>
                  <button onClick={() => setIsCvOpen(false)} aria-label="Close" className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white cursor-pointer">✕</button>
                </div>
              </div>
              <div className="bg-neutral-950 p-4">
                {/* Desktop: real PDF, so links inside it are clickable */}
                <iframe title="Resume PDF" src={`${resumePdf}#toolbar=0&navpanes=0&view=FitH`} className="hidden md:block h-[80vh] w-full rounded-lg bg-white" />
                {/* Mobile: phones can't show PDFs inside a page well, so open it in a new tab */}
                <div className="md:hidden flex flex-col items-center gap-4 py-10 text-center">
                  <p className="text-sm text-neutral-300">Open the PDF to read it and tap its links.</p>
                  <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-neutral-900">Open PDF (links clickable)</a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
