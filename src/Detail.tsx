import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects, type Project } from './data'
import { Arrow, Button, Missing, Photo, Round, Work, useSwipe } from './ui'
function Lightbox({ p, start, close }: { p: Project; start: number; close: () => void }) {
  const d = useRef<HTMLDialogElement>(null)
  const [i, go] = useState(start),
    count = p.images.length
  const change = (step: number) => go((i) => (i + step + count) % count)
  const swipe = useSwipe(change)
  useLayoutEffect(() => {
    const dialog = d.current!
    document.body.classList.add('lock')
    dialog.showModal()
    return () => {
      dialog.close()
      document.body.classList.remove('lock')
    }
  }, [])
  return (
    <dialog
      ref={d}
      aria-label={p.title + ' gallery'}
      onCancel={close}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') change(1)
        if (e.key === 'ArrowLeft') change(-1)
      }}
      onClick={(e) => {
        if (e.target === d.current) close()
      }}
      data-lenis-prevent
    >
      <button className="close" aria-label="Close gallery" onClick={close}>
        ×
      </button>
      <div className="slide" {...swipe}>
        <Photo id={p.id} i={i} alt={p.images[i]} sizes="100vw" priority key={i} />
      </div>
      <div className="controls">
        {count > 1 && <Round label="Previous photo" angle={180} onClick={() => change(-1)} />}
        <span aria-live="polite">
          {i + 1} / {count}
        </span>
        {count > 1 && <Round label="Next photo" angle={0} onClick={() => change(1)} />}
      </div>
    </dialog>
  )
}
export default function Detail() {
  const { id } = useParams(),
    p = projects.find((p) => p.id === id)
  const [active, set] = useState(-1)
  const [cover, choose] = useState(0)
  const next = (d: number) => choose((i) => (p ? (i + d + p.images.length) % p.images.length : i))
  const swipe = useSwipe(next)
  if (!p) return <Missing />
  const strip = ['sattva', 'handles'].includes(p.id)
  const sideImage = (direction: number) => {
    const i = (cover + direction + p.images.length) % p.images.length
    return (
      <button className="sideImage" onClick={() => choose(i)} aria-label={'View ' + p.images[i]}>
        <Photo id={p.id} i={i} alt="" sizes="25vw" />
      </button>
    )
  }
  const related = projects
    .filter((q) => q !== p)
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category))
    .slice(0, 2)
  const slide = (i: number, lead = false) => (
    <button
      className="galleryimage crop"
      key={i}
      onClick={() => set(i)}
      aria-label={'Enlarge photo ' + (i + 1)}
    >
      <Photo id={p.id} i={i} alt={p.images[i]} priority={lead} sizes={lead ? '100vw' : undefined} />
      <span>+</span>
    </button>
  )
  return (
    <article className={'detail detail-' + id}>
      <div className="caseIntro">
        <div className="wrap">
          <Link className="back" to="/projects">
            <Arrow angle={180} /> All projects
          </Link>
          <div className="titlebar">
            <h1>{p.title}</h1>
            <div className="eyebrow">{p.category}</div>
          </div>
        </div>
        <div className={'cover wrap' + (strip ? ' triptych' : '')} {...swipe}>
          {strip && sideImage(-1)}
          {slide(cover, true)}
          {strip && sideImage(1)}
          {p.images.length > 1 && (
            <div className="coverNav">
              <Round angle={180} label="Previous image" onClick={() => next(-1)} />
              <Round angle={0} label="Next image" onClick={() => next(1)} />
            </div>
          )}
        </div>
        {p.images.length > 1 && (
          <div className="thumbs wrap">
            {p.images.map((alt, i) => (
              <button
                key={i}
                aria-pressed={cover === i}
                onClick={() => choose(i)}
                aria-label={'Show ' + alt}
              >
                <Photo id={p.id} i={i} alt="" sizes="100px" />
              </button>
            ))}
          </div>
        )}
      </div>
      <section className="wrap space intro">
        <div>
          <div className="eyebrow">Project overview</div>
          <h2>{p.intro}</h2>
          <p>{p.description}</p>
        </div>
        <div>
          <dl>
            {p.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a
            className="line"
            href={'https://www.instagram.com/p/' + p.post + '/'}
            target="_blank"
            rel="noreferrer"
          >
            Original Instagram post <Arrow size={18} />
          </a>
        </div>
      </section>
      {p.images.length > 1 && (
        <div className="wrap gallery">{p.images.map((_, i) => (i ? slide(i) : null))}</div>
      )}
      <div className="flex justify-center py-16">
        <Button to={'/contact?project=' + p.id + '#enquiry'}>Enquire About a Similar Project</Button>
      </div>
      <section className="wrap space sand">
        <div className="heading">
          <h2>Related Work</h2>
        </div>
        <div className="duo">
          {related.map((el) => (
            <Work key={el.id} p={el} />
          ))}
        </div>
      </section>
      {active >= 0 && <Lightbox start={active} p={p} close={() => set(-1)} />}
    </article>
  )
}
