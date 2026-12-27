import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { email, instagram, nav, phone, type Project } from './data'
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export function useSwipe(change: (direction: number) => void) {
  const start = useRef<React.Touch | null>(null)
  return {
    onTouchStart(e: TouchEvent) {
      start.current = e.touches.length === 1 ? e.touches[0] : null
    },
    onTouchCancel() {
      start.current = null
    },
    onTouchEnd(e: TouchEvent) {
      const first = start.current
      start.current = null
      if (!first || e.touches.length) return
      const last = e.changedTouches[0]
      const dx = first.clientX - last.clientX
      const dy = first.clientY - last.clientY
      if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.5)) change(Math.sign(dx))
    },
  }
}
export function Arrow({ angle = -45, size = 21 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{ transform: 'rotate(' + angle + 'deg)' }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
    >
      <path d="M2 12h19m-8-8 8 8-8 8" />
    </svg>
  )
}
export function Round({ label, angle, onClick }: { label: string; angle: number; onClick: () => void }) {
  return (
    <button className="round" aria-label={label} onClick={onClick}>
      <Arrow angle={angle} size={23} />
    </button>
  )
}
export function Button({ to, children, cls = '' }: { to: string; children: ReactNode; cls?: string }) {
  return (
    <Link className={'btn ' + cls} to={to}>
      {children}
      <Arrow />
    </Link>
  )
}
export function Brand() {
  return (
    <Link to="/" aria-label="Studio Compound 360 home" className="brand">
      <span className="mark" />
      <span>
        Studio<b>Compound 360</b>
      </span>
    </Link>
  )
}
export function Photo({
  id,
  i = 0,
  alt = '',
  priority = false,
  sizes = '(max-width: 700px) 100vw, 55vw',
}: {
  id: string
  i?: number
  alt?: string
  priority?: boolean
  sizes?: string
}) {
  const path = '/img/' + id + i
  return (
    <img
      src={path + '.webp?v=93ac606'}
      srcSet={
        path +
        '-sm.webp?v=93ac606 680w, ' +
        path +
        '.webp?v=93ac606 ' +
        (['living', 'court', 'door', 'salon', 'interior'].includes(id)
          ? 1672
          : id === 'sattva'
            ? 1440
            : 1080) +
        'w'
      }
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  )
}
export function Header() {
  const [open, set] = useState(false),
    { pathname } = useLocation()
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const update = () => setSolid(scrollY > 42)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    const mq = matchMedia('(max-width:920px)')
    const collapse = () => {
      if (!mq.matches) set(false)
    }
    mq.addEventListener('change', collapse)
    return () => mq.removeEventListener('change', collapse)
  }, [])
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => set(false), [pathname])
  useLayoutEffect(() => {
    if (!open) return
    const header = menu.current!.closest('header')!
    const links = header.querySelectorAll<HTMLElement>('a,button')
    const first = links[0]
    const last = links[links.length - 1]
    header.querySelector<HTMLElement>('nav a')?.focus({ preventScroll: true })
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        set(false)
        menu.current?.focus()
      }
      if (e.key === 'Tab' && document.activeElement === (e.shiftKey ? first : last)) {
        e.preventDefault()
        ;(e.shiftKey ? last : first).focus()
      }
    }
    document.addEventListener('keydown', esc)
    document.body.classList.add('lock')
    return () => {
      document.removeEventListener('keydown', esc)
      document.body.classList.remove('lock')
    }
  }, [open])
  return (
    <header
      className={(pathname === '/' ? 'over ' : '') + (solid ? 'solid ' : '') + (open ? 'opened' : '')}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) set(false)
      }}
    >
      <Brand />
      <nav aria-label="Main navigation" id="mainnav">
        {nav.map(([url, name]) => (
          <NavLink key={url} to={url}>
            {name}
          </NavLink>
        ))}
      </nav>
      <Button to="/contact#enquiry" cls="outlineBtn">
        Get in Touch
      </Button>
      <button
        aria-expanded={open}
        aria-controls="mainnav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="menu"
        ref={menu}
        onClick={() => set(!open)}
      >
        <span />
        <span />
      </button>
    </header>
  )
}
export function ContactLinks() {
  return (
    <div className="contacts">
      <a href={'mailto:' + email}>{email}</a>
      <a href={'tel:' + phone.replaceAll(' ', '')}>{phone}</a>
      <a href={instagram} target="_blank" rel="noreferrer">
        Instagram <Arrow size={16} />
      </a>
    </div>
  )
}
export function Footer() {
  return (
    <footer className="wrap">
      <div className="foot">
        <Brand />
        <nav aria-label="Footer navigation">
          {nav.map(([url, name]) => (
            <Link key={url} to={url}>
              {name}
            </Link>
          ))}
        </nav>
        <ContactLinks />
      </div>
      <div className="signature" aria-hidden="true">
        Compound 360°
      </div>
      <div className="fine">
        <span>© {new Date().getFullYear()} Studio Compound 360</span>
        <span>Private preview</span>
        <Link to="/privacy">Privacy & credits</Link>
      </div>
    </footer>
  )
}
export function Enquire() {
  return (
    <section className="invite wrap">
      <div className="depth">
        <Photo id="court" sizes="100vw" />
      </div>
      <div>
        <h2>
          Let’s Create
          <br />
          Something
          <br />
          Meaningful
        </h2>
        <Button to="/contact#enquiry">Start a Project</Button>
      </div>
    </section>
  )
}
export function Work({ p, priority = false }: { p: Project; priority?: boolean }) {
  return (
    <Link className="work" to={'/projects/' + p.id}>
      <div className="crop reveal">
        <Photo id={p.id} alt={p.images[0]} priority={priority} />
        <span>
          Explore Project <Arrow />
        </span>
      </div>
      <div className="workinfo">
        <h3>{p.title}</h3>
        <span className="tag">{p.category}</span>
      </div>
      <p>{p.intro}</p>
    </Link>
  )
}
export function Missing() {
  return (
    <section className="wrap space">
      <h1>Page not found</h1>
      <Button to="/">Back to Home</Button>
    </section>
  )
}
