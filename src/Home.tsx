import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Arrow, Button, Enquire, Photo, Round, Work, useSwipe } from './ui'
import { projects, services } from './data'
import { Materials, Process } from './Studio'

const slides = [
  {
    id: 'salon',
    lines: ['Spaces,', 'Objects &', 'Experiences'],
    alt: 'A walnut lounge chair and stone table beside a sunlit arch',
    copy: 'Furniture, wall art and bespoke objects for everyday spaces.',
  },
  {
    id: 'court',
    lines: ['A seat', 'in the sun'],
    alt: 'A suspended bench in an arched courtyard',
    copy: 'A garden seen through the frame of a wooden swing. Explore the studio’s furniture.',
  },
  {
    id: 'door',
    lines: ['The first', 'touch'],
    alt: 'Carved door pulls in brass and timber',
    copy: 'Carved stone, teak and brass turn a familiar gesture into a moment to pause.',
  },
]
function Hero() {
  const [index, set] = useState(0)
  const { id, lines, alt, copy } = slides[index]
  const change = (d: number) => set((i) => (i + slides.length + d) % slides.length)
  const swipe = useSwipe(change)
  return (
    <section
      className={'hero hero-' + id}
      aria-label="Interior concepts"
      aria-roledescription="carousel"
      {...swipe}
    >
      <div className="depth">
        <div className="scene" key={id}>
          <picture>
            {id === 'salon' && (
              <source
                media="(max-width: 700px) and (orientation: portrait)"
                srcSet="/img/salon-mobile.webp?v=93ac606"
              />
            )}
            <Photo id={id} alt={'Interior concept — ' + alt} priority sizes="max(100vw, 145svh)" />
          </picture>
        </div>
      </div>
      <div className="heroText">
        <div aria-live="polite">
          <h1 key={id}>
            {lines.map((line) => (
              <span key={line}>
                <span>{line}</span>{' '}
              </span>
            ))}
          </h1>
          <p>{copy}</p>
        </div>
        <div className="actions">
          <Button to={['/projects', '/projects/jullo', '/projects/handles'][index]}>
            {['Explore Our Work', 'Explore Jullo', 'Explore Handles'][index]}
          </Button>
          <Link className="studioLink" to="/about">
            <span>
              <Arrow angle={0} size={17} />
            </span>
            Our Studio
          </Link>
        </div>
      </div>
      <div className="heroBottom">
        <div className="pager">
          <Round angle={180} label="Previous scene" onClick={() => change(-1)} />
          <span className="count">
            0{index + 1}
            <span>
              <b style={{ transform: 'translateX(' + index * 100 + '%)' }} />
            </span>
            03
          </span>
          <Round angle={0} label="Next scene" onClick={() => change(1)} />
        </div>
        <span className="sceneCredit">Interior concept</span>
      </div>
    </section>
  )
}

function Exhibition() {
  const [current, set] = useState(0)
  const count = projects.length
  const shift = (d: number) => set((i) => (i + d + count) % count)
  const swipe = useSwipe(shift)
  return (
    <section
      className="exhibition"
      id="selected"
      aria-label="Featured projects"
      aria-roledescription="carousel"
    >
      <div className="wrap heading">
        <h2>Featured Projects</h2>
        <Link className="line" to="/projects">
          View All Projects <Arrow size={18} />
        </Link>
      </div>
      <div className="rail" {...swipe}>
        {[-1, 0, 1].map((offset) => {
          const p = projects[(current + offset + count) % count]
          const contents = (
            <>
              <Photo
                id={p.id}
                i={p.id === 'theatre' ? 2 : 0}
                alt={p.images[p.id === 'theatre' ? 2 : 0]}
                sizes={offset ? '24vw' : '72vw'}
              />
              <span>
                <span>
                  {p.title}
                  <small>{p.category}</small>
                </span>
                <b>
                  <Arrow angle={offset === -1 ? 180 : offset === 1 ? 0 : -45} />
                </b>
              </span>
            </>
          )
          return offset ? (
            <button
              className="flank"
              key={p.id}
              onClick={() => shift(offset)}
              aria-label={'Show ' + p.title}
            >
              {contents}
            </button>
          ) : (
            <Link className="spotlight" key={p.id} to={'/projects/' + p.id}>
              {contents}
            </Link>
          )
        })}
      </div>
      <div className="caption wrap">
        <p aria-live="polite">{projects[current].intro}</p>
        <div className="dots">
          {projects.map((p, i) => (
            <button
              key={p.id}
              aria-label={p.title}
              aria-pressed={i === current}
              onClick={() => set(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
export default function Home() {
  return (
    <>
      <Hero />
      <Exhibition />
      <section className="wrap disciplines">
        <div className="heading">
          <h2>What We Do</h2>
          <Link to="/services" className="line">
            Our Services <Arrow size={18} />
          </Link>
        </div>
        <div className="servicegrid">
          {services.map((s) => (
            <Link key={s.model} to={'/services#' + s.model}>
              <div className={'crop reveal ' + s.model}>
                <img loading="lazy" src={'/3d/' + s.model + '.webp?v=93ac606'} alt={s.name + ' concept'} />
              </div>
              <div>
                <h3>
                  {s.name}
                  <Arrow />
                </h3>
                <p>{s.scope}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Materials />
      <section className="wrap closeups">
        <div className="heading">
          <h2>In the Details</h2>
          <Link className="line" to="/projects">
            View All Projects <Arrow size={18} />
          </Link>
        </div>
        <div className="duo">
          {[2, 3].map((i) => (
            <Work p={projects[i]} key={i} />
          ))}
        </div>
      </section>
      <Process />
      <Enquire />
    </>
  )
}
