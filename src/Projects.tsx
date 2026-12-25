import { useSearchParams } from 'react-router-dom'
import { projects } from './data'
import { Work, Enquire } from './ui'
const filters = ['All', ...new Set(projects.map((p) => p.category))]
export default function Projects() {
  const [query, set] = useSearchParams()
  const filter = filters.find((f) => f === query.get('category')) || 'All'
  const items = projects.filter((p) => filter === 'All' || p.category === filter)
  return (
    <>
      <section className="wrap archive">
        <div className="titlebar">
          <h1>Our Projects</h1>
          <div className="filters" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                aria-pressed={filter === f}
                onClick={() => set(f === 'All' ? {} : { category: f }, { replace: true })}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className={'duo collection ' + (filter === 'All' ? 'allWorks' : '')} key={filter}>
          {items.map((p, i) => (
            <Work p={p} key={p.id} priority={i < 2} />
          ))}
        </div>
      </section>
      <Enquire />
    </>
  )
}
