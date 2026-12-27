import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom'
import { smoothScroll, movePage, pageMotion } from './motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Header, Footer, Missing, reduced } from './ui'
import { pages } from './data'
import Home from './Home'
import 'lenis/dist/lenis.css'
import './style.css'
import './edition.css'
import './responsive.css'

const About = lazy(() => import('./About'))
const Services = lazy(() => import('./Services'))
const Projects = lazy(() => import('./Projects'))
const Detail = lazy(() => import('./Detail'))
const Contact = lazy(() => import('./Contact'))
history.scrollRestoration = 'manual'
function Privacy() {
  return (
    <article className="wrap space prose">
      <h1>Privacy & credits</h1>
      <h3>Private demonstration</h3>
      <p>
        The enquiry form creates a draft in this window. No form data is sent to the studio or
        stored on a server. Downloaded copies remain on your device. This site has no analytics or
        advertising cookies. External links open services with their own privacy policies.
      </p>
      <h3>Images and attribution</h3>
      <p>
        The lounge chair scene, courtyard, entryway and finished process interior are AI-generated
        concepts. The interactive models and their stills are original Blender studies. None depict
        completed commissions.
      </p>
      <p>
        The project photographs and studio mark come from @studiocompound360 on Instagram. Each
        project links to its source and includes published credits. Rights remain with their
        respective owners. This demonstration is pending permission for publication.
      </p>
      <h3>Studio information</h3>
      <p>
        The public profile and posts do not establish an office address, founding date or complete
        team list. The process is illustrative. Contact details come from the studio’s{' '}
        <a
          className="underline"
          href="https://www.instagram.com/p/CwUt5zOqXo3/"
          target="_blank"
          rel="noreferrer"
        >
          swing post
        </a>{' '}
        and should be reconfirmed before launch.
      </p>
      <Link className="line" to="/contact">
        Contact details
      </Link>
    </article>
  )
}
function Page() {
  const { pathname: raw, hash, search } = useLocation()
  const pathname = raw.replace(/\/$/, '') || '/'
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const page = pages.find((p) => p.path === pathname)
    const title = (page?.title || 'Page not found') + ' — Studio Compound 360'
    document.title = title
    const desc = page?.description || 'Studio Compound 360 private demonstration'
    document
      .querySelector('[property="og:url"]')!
      .setAttribute('content', location.origin + pathname)
    document.querySelector('[name="description"]')!.setAttribute('content', desc)
    document.querySelector('[property="og:title"]')!.setAttribute('content', title)
    document.querySelector('[property="og:description"]')!.setAttribute('content', desc)
    document
      .querySelector('[property="og:image"]')!
      .setAttribute('content', location.origin + '/img/' + (page?.image || 'theatre') + '0.webp?v=93ac606')
    const target = hash ? document.getElementById(hash.slice(1)) : null
    movePage(
      target
        ? target.getBoundingClientRect().top +
            window.scrollY -
            (document.querySelector('header')?.offsetHeight || 0) -
            16
        : 0,
      true,
    )
    if (target && !target.hasAttribute('tabindex')) target.tabIndex = -1
    ;(target || ref.current)?.focus({ preventScroll: true })
  }, [pathname, hash])
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!reduced()) pageMotion(ref.current!)
    }, ref)
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(refresh)
      ctx.revert()
    }
  }, [pathname, hash, search])
  return (
    <main tabIndex={-1} ref={ref} id="main" key={pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<Detail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<Missing />} />
      </Routes>
    </main>
  )
}
function App() {
  useEffect(() => {
    if (reduced()) return
    return smoothScroll()
  }, [])
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Page />
      </Suspense>
      <Footer />
    </>
  )
}
const root = import.meta.hot?.data.root ?? createRoot(document.getElementById('root')!)
if (import.meta.hot) import.meta.hot.data.root = root
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
