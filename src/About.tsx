import { Link } from 'react-router-dom'
import { Button, Enquire, Photo } from './ui'
import { Model } from './Studio'
import { instagram } from './data'
export default function About() {
  return (
    <>
      <section className="aboutIntro wrap">
        <div>
          <h1>
            About
            <br />
            Compound 360
          </h1>
          <p>
            A studio working with artists, designers and craftspeople to make furniture, wall art and
            architectural details.
          </p>
          <a className="line" href={instagram} target="_blank" rel="noreferrer">
            Studio on Instagram ↗
          </a>
        </div>
        <div className="crop">
          <Photo id="jullo" priority alt="Jullo swing on a sunlit balcony" />
        </div>
      </section>
      <section className="wrap philosophy">
        <h2>Our Philosophy</h2>
        <div>
          {[
            ['Materials', 'Kota stone and timber meet at the edge of Sattva II.', 'sattva', 3],
            ['Craft', 'Birds emerge from a small disc of carved stone.', 'handles', 1],
            ['Context', 'The curves of a mural follow the corner of a theatre room.', 'theatre', 1],
          ].map(([title, copy, id, i]) => (
            <Link to={'/projects/' + id} key={id}>
              <div className="crop reveal">
                <Photo id={String(id)} i={Number(i)} alt={String(copy)} />
              </div>
              <h3>{title} ↗</h3>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap split space lilac">
        <div>
          <div className="eyebrow">The studio</div>
          <h2>
            From a handle
            <br />
            to a whole room
          </h2>
          <p>
            Compound 360 describes itself as a young studio with an appetite for good design. The scale
            changes from a medallion on a Woodn handle to a sixteen-foot wall in the Theatre Room.
          </p>
          <p>Explore a concept board of timber, stone, brass and fabric.</p>
          <Button to="/projects">Explore Our Work</Button>
        </div>
        <Model name="board" autoOpen />
      </section>
      <section className="wrap split space reverse">
        <div>
          <div className="eyebrow">Collaboration</div>
          <h2>Relief Work</h2>
          <p>
            Rutva Joshi designed this wall piece. Compound 360 carried out the design, fitting individual
            forms together around a polished centre.
          </p>
          <Button to="/projects/relief">Explore Project</Button>
        </div>
        <div className="crop reveal">
          <Photo id="relief" alt="Relief work by Rutva Joshi and Compound 360" />
        </div>
      </section>
      <Enquire />
    </>
  )
}
