import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { createMotion, movePage, type Motion } from './motion'
import { stages } from './data'
import { reduced, Button, Photo } from './ui'
const Viewer = lazy(() => import('./Viewer'))
let support: boolean | undefined
function webGL() {
  if (support === undefined) {
    try {
      const gl = document.createElement('canvas').getContext('webgl2')
      support = !!gl
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
    } catch {
      support = false
    }
  }
  return support
}
class Boundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onFail()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
const labels: Record<string, string> = {
  board: 'Stone, timber, fabric and brass samples',
  room: 'Arched living room model',
  chair: 'Curved timber armchair with upholstered seat',
  handles: 'Door handles with stone inlays',
  mural: 'Timber and brass wall relief',
}
const stageAt = (progress: number) =>
  Math.min(stages.length - 1, Math.floor(progress * stages.length))
export function Model({
  name,
  story,
  step = -1,
  rotate = true,
  finish,
  autoOpen = false,
}: {
  name: string
  story?: Motion
  step?: number
  rotate?: boolean
  finish?: number
  autoOpen?: boolean
}) {
  const auto = !!story || finish !== undefined
  const [motion] = useState(createMotion)
  const poster =
    finish !== undefined
      ? 'wall-' + finish
      : name === 'chair' && step > 0 && step < 4
        ? 'chair-' + step
        : name === 'room' && step >= 0 && step < 3
          ? 'room-' + (step + 1)
          : name
  const label = labels[name] + ' · Concept'
  const [active, setActive] = useState(() => auto || (autoOpen && !reduced()))
  const [ready, setReady] = useState(false)
  const [near, setNear] = useState(false)
  const [possible, setPossible] = useState(false)
  const failed = useRef(false)
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (story || reduced()) return
    const el = ref.current!
    const direction = name === 'mural' || name === 'board' ? -1 : 1
    function update({ progress }: ScrollTrigger) {
      const offset = (0.5 - progress) * 2
      el.style.translate = direction * (offset * 9 + offset ** 3 * 14) + '% 0'
      motion.seek(progress)
    }
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: update,
      onRefresh: update,
    })
    return () => trigger.kill()
  }, [story, name, motion])
  useEffect(() => {
    if (story && reduced()) return
    const ob = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || failed.current) return
        setPossible(webGL())
        setNear(true)
        // Retain the idle, on-demand canvas so reversing never recompiles a scene.
        ob.disconnect()
      },
      { rootMargin: Math.round(innerHeight * 0.95) + 'px 0px' },
    )
    ob.observe(ref.current!)
    return () => ob.disconnect()
  }, [story])
  return (
    <div
      ref={ref}
      className={
        'model ' +
        name +
        (ready ? ' loaded' : '') +
        (name === 'chair' && (step === 2 || step === 3) ? ' macro' : '')
      }
      role="group"
      aria-label={label}
    >
      {!ready && <img loading="lazy" src={'/3d/' + poster + '.webp?v=93ac606'} alt={label} />}
      {ready && rotate && <span className="modelHint">Drag to rotate</span>}
      {active && near && possible && (
        <Boundary
          onFail={() => {
            failed.current = true
            setPossible(false)
            setReady(false)
          }}
        >
          <Suspense fallback={null}>
            <Viewer
              name={name}
              motion={story ?? motion}
              story={!!story}
              rotate={rotate}
              finish={finish}
              onReady={setReady}
            />
          </Suspense>
        </Boundary>
      )}
      {!auto && possible && (
        <button
          className="toggle"
          aria-pressed={active}
          onClick={() => {
            setActive(!active)
            setReady(false)
          }}
        >
          {active ? 'Close 3D ×' : 'View in 3D ↗'}
        </button>
      )}
    </div>
  )
}
const finishes = [
  ['Teak', 'The grain of the teak runs across the wall behind the sofa.'],
  ['Stone', 'Pale limestone softens the contrast between the arch and the wall.'],
  ['Fabric', 'A powder blue woven panel picks up the colour of the cushion.'],
  ['Plaster', 'A muted lavender plaster diffuses the light behind the brass inlay.'],
]
export function Materials() {
  const [finish, choose] = useState(0)
  return (
    <section className={'lab wrap finish-' + finish}>
      <div>
        <div className="eyebrow">The studio</div>
        <h2>Material Studies</h2>
        <p>
          Compound 360 pairs wood, stone and textiles in furniture and wall art. Try a different
          finish on the wall of this concept room.
        </p>
        <div className="samples">
          {finishes.map(([name], i) => (
            <button key={name} onClick={() => choose(i)} aria-pressed={finish === i}>
              <span />
              {name}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="materialNote">
          {finishes[finish][1]}
        </p>
        <Button to="/about">Our Studio</Button>
      </div>
      <Model name="room" finish={finish} />
    </section>
  )
}
const chairStages = [
  ['Lounge chair', 'A low, angled seat rests between a pair of timber frames.'],
  ['Assembly', 'The seat and back lift clear to reveal the rails between the two sides.'],
  ['Joinery', 'A brass pin marks the joint where the front leg meets the armrest.'],
  ['Upholstery', 'A fine piped edge follows the linen cushion around the curve of the seat.'],
  ['In balance', 'The upholstered seat settles back into the timber frame.'],
]
export const Process = () => <Story />
export const Craft = () => <Story chair />
function Story({ chair = false }: { chair?: boolean }) {
  const list = chair ? chairStages : stages
  const ref = useRef<HTMLElement>(null)
  const [motion] = useState(createMotion)
  const [stage, setStage] = useState(() => (reduced() ? 4 : 0))
  const [rotate, setRotate] = useState(chair)
  function seek(value: number) {
    const el = ref.current!
    const previous = motion.value
    const canRotate = (p: number) => chair && (p <= 0.1 || p >= 0.91)
    motion.seek(value)
    if (stageAt(previous) !== stageAt(value)) setStage(stageAt(value))
    if (canRotate(previous) !== canRotate(value)) setRotate(canRotate(value))
    el.style.setProperty('--progress', String(value))
    if (!chair) {
      const reveal = Math.min(1, Math.max(0, (value - 0.76) / 0.17))
      el.style.setProperty('--cut', 100 - reveal * 100 + '%')
    }
  }
  useLayoutEffect(() => {
    if (reduced()) {
      seek(1)
      return
    }
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (s) => seek(s.progress),
      onRefresh: (s) => seek(s.progress),
    })
    return () => trigger.kill()
  }, [])
  function select(i: number) {
    const v = [0.065, 0.3, 0.51, 0.72, 0.975][i],
      el = ref.current!
    if (reduced()) seek(v)
    else movePage(scrollY + el.getBoundingClientRect().top + (el.offsetHeight - innerHeight) * v)
  }
  return (
    <section className={'process ' + (chair ? 'craft' : 'roomStory')} ref={ref}>
      <div className="wrap split sticky">
        <div className="storyText">
          <div className="eyebrow">
            {chair ? 'Craftsmanship · Concept' : 'A proposed design process'}
          </div>
          <h2>
            {list[stage][0]}
            <i>.</i>
          </h2>
          <p>{list[stage][1]}</p>
          <div className="steps">
            {list.map(([name], i) => (
              <button
                key={name}
                aria-label={name}
                aria-pressed={i === stage}
                onClick={() => select(i)}
              >
                0{i + 1}
              </button>
            ))}
          </div>
          <div className="track">
            <span />
          </div>
        </div>
        <Model name={chair ? 'chair' : 'room'} story={motion} step={stage} rotate={rotate} />
        {!chair && (
          <div className="finished">
            <Photo
              id="interior"
              sizes="100vw"
              alt="Concept room with brass inlay, teak panels and an upholstered lounge chair"
            />
          </div>
        )}
      </div>
    </section>
  )
}
