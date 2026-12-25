import { Link } from 'react-router-dom'
import { Button, Enquire, Arrow, Photo } from './ui'
import { projects, services } from './data'
import { Model, Process, Craft } from './Studio'
export default function Services() {
  return (
    <>
      <section className="serviceHero wrap">
        <div>
          <h1>Our Services</h1>
          <p>From the furniture in a room to the handle on its door, see what Compound 360 makes.</p>
        </div>
        <Link to="/projects/sattva" className="crop">
          <Photo id="sattva" i={3} alt="Explore Sattva II table joinery" priority />
        </Link>
      </section>
      {services.map(({ model, name, scope, text, work }, i) => (
        <section
          className={'split wrap space service ' + (i % 2 === 0 ? 'reverse' : 'sand')}
          id={model}
          key={model}
        >
          <div>
            <div className="eyebrow">0{i + 1} / 03 · Concept model</div>
            <h2>{name}</h2>
            <p>{text}</p>
            <p>
              <strong>Scope</strong> · {scope}
            </p>
            <div className="actions">
              <Button to={'/contact?type=' + model + '#enquiry'}>Enquire</Button>
              <Link className="line" to={'/projects/' + work}>
                View {projects.find((p) => p.id === work)?.title}
                <Arrow />
              </Link>
            </div>
          </div>
          <Model name={model} autoOpen />
        </section>
      ))}
      <Craft />
      <Process />
      <Enquire />
    </>
  )
}
