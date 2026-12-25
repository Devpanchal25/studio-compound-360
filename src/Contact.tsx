import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ContactLinks, Photo, Arrow } from './ui'
import { projects, services } from './data'
export default function Contact() {
  const [query] = useSearchParams()
  const project = projects.find((p) => p.id === query.get('project'))
  const service = services.find((s) => s.model === query.get('type') || s.work === project?.id)
  const [draft, save] = useState('')
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const body = Array.from(data.entries(), ([k, v]) => k + ': ' + String(v).trim()).join('\n')
    save(body)
    requestAnimationFrame(() => document.getElementById('draft')?.focus())
  }
  return (
    <div className="contact wrap">
      <section className="contactIntro">
        <div className="crop">
          <Photo id="court" alt="Concept visual of an arched courtyard with a swing" priority />
        </div>
        <div>
          <h1>
            Let’s Create
            <br />
            Something
            <br />
            Meaningful
          </h1>
          <p>Have a project in mind? Get in touch.</p>
          <ContactLinks />
        </div>
      </section>
      <form onSubmit={submit} id="enquiry" onChange={() => save('')}>
        <h2>Project enquiry</h2>
        <p>Private demo · Review and download your brief here. Nothing is sent to the studio.</p>
        <div className="fields">
          <label>
            Full name
            <input name="Full name" autoComplete="name" required pattern=".*\S.*" maxLength={90} />
          </label>
          <label>
            Email
            <input
              name="Email"
              type="email"
              autoComplete="email"
              required
              maxLength={150}
              pattern=".+@.+\..+"
            />
          </label>
          <label>
            Phone number
            <input
              name="Phone"
              type="tel"
              autoComplete="tel"
              required
              pattern="[+]?[0-9 ]{7,22}"
              maxLength={22}
              title="Use 7 to 15 digits, with an optional + and spaces"
              onInput={(e) => {
                const n = e.currentTarget.value.replace(/\D/g, '').length
                e.currentTarget.setCustomValidity(n < 7 || n > 15 ? 'Enter 7 to 15 digits.' : '')
              }}
            />
          </label>
          <label>
            Project type
            <select
              name="Type"
              required
              defaultValue={
                service?.name ||
                (
                  {
                    Furniture: 'Bespoke furniture',
                    Hardware: 'Architectural hardware',
                    Murals: 'Murals & reliefs',
                  } as Record<string, string>
                )[project?.category || ''] ||
                ''
              }
            >
              <option value="" disabled>
                Select type
              </option>
              {services.map((s) => (
                <option key={s.name}>{s.name}</option>
              ))}
              <option>Other</option>
            </select>
          </label>
          <label>
            Project location
            <input
              name="Location"
              placeholder="City, region"
              required
              maxLength={150}
              pattern=".*\S.*"
            />
          </label>
          <label>
            Approximate budget
            <select name="Budget" required defaultValue="">
              <option value="" disabled>
                Select range
              </option>
              {[
                'Under ₹50,000',
                '₹50,000 – ₹2 lakh',
                '₹2 – ₹5 lakh',
                'Above ₹5 lakh',
                'To be decided',
              ].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label className="col-span-full">
            Project description
            <textarea
              name="Description"
              defaultValue={project ? 'I’m interested in a piece like ' + project.title + '. ' : ''}
              placeholder="Tell us about the space, dimensions and ideas…"
              required
              minLength={10}
              maxLength={3000}
              onInput={(e) =>
                e.currentTarget.setCustomValidity(
                  e.currentTarget.value.trim().length < 10 ? 'Please add at least 10 characters.' : '',
                )
              }
            />
          </label>
        </div>
        <button className="btn">
          Review Enquiry <Arrow />
        </button>
        {draft && (
          <div className="draft" tabIndex={-1} id="draft">
            <h3>Draft only</h3>
            <p>No enquiry has been sent. Edit the fields above to revise your brief.</p>
            <pre>{draft}</pre>
            <a
              className="line"
              href={'data:text/plain;charset=utf-8,' + encodeURIComponent(draft)}
              download="project-enquiry.txt"
            >
              Download Brief <Arrow angle={90} />
            </a>
          </div>
        )}
      </form>
    </div>
  )
}
