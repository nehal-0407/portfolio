import {
  activities, awards, courses, design, education, experience, links, papers, person, projects, stats, threads,
  conferences, interests, personal, schooling, software, techStack,
} from './data/content'
import useReveal from './hooks/useReveal'

function Ext({ href, children, className = '' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

function Section({ id, label, title, children }) {
  return (
    <section id={id} className="section reveal" aria-labelledby={`${id}-title`}>
      <div className="section-head">
        <span className="mono label">{label}</span>
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      {children}
    </section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="glow" aria-hidden="true" />

      <header className="nav">
        <a href="#top" className="brand">Neyamul<span>.</span>Islam</a>
        <nav aria-label="Primary" className="mono">
          <a href="#about">About me</a>
          <a href="#stack">Tech stack</a>
          <a href="#research">Research</a>
          <a href="#papers">Papers</a>
          <a href="#data">Data projects</a>
          <a href="#software">Software &amp; SQA</a>
          <a href="#more">More</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section id="top" className="hero">
          <div className="hero-text">
            <p className="mono eyebrow">{person.eyebrow}</p>
            <h1>{person.name}</h1>
            <p className="hero-intro">{person.intro}</p>
            <ul className="chips" aria-label="At a glance">
              {person.chips.map((c) => <li key={c} className="chip mono">{c}</li>)}
            </ul>
            <div className="actions">
              <a className="btn btn-primary" href={`mailto:${links.email}`}>Email me</a>
              <a className="btn btn-ghost" href="#data">See the data projects</a>
              <Ext className="btn btn-ghost" href={links.github}>GitHub</Ext>
              <a className="btn btn-ghost" href={links.cv} download={links.cvDownloadName}>Download CV</a>
            </div>
          </div>
          <div className="portrait" role="img" aria-label="Portrait of Neyamul Islam">
            <div className="portrait-grid" aria-hidden="true" />
            <div className="portrait-glow" aria-hidden="true" />
            <img src="/profile.webp" alt="" width="720" height="956" fetchpriority="high" decoding="async" />
            <div className="portrait-heat" aria-hidden="true" />
            <div className="portrait-fade" aria-hidden="true" />
            <span className="portrait-tag mono">Grad-CAM overlay · illustrative</span>
            <span className="corner bl" aria-hidden="true" />
            <span className="corner br" aria-hidden="true" />
          </div>
        </section>

        <ul className="stats reveal" aria-label="Numbers">
          {stats.map((s) => (
            <li key={s.l}><div className="stat-n">{s.n}</div><div className="mono stat-l">{s.l}</div></li>
          ))}
        </ul>

        <Section id="about" label="01 / About me" title="Who I am">
          <div className="about">
            <p className="about-text">
              {person.about} I am looking for <strong>{person.looking}</strong>.
            </p>
            <div className="stack">
              <div className="card">
                <div className="mono label small">Experience</div>
                <div className="card-title">{experience.role}</div>
                <div className="muted">{experience.lab} · <Ext href={links.airil}>{experience.org}</Ext></div>
              </div>
              <div className="card">
                <div className="mono label small">Education</div>
                <div className="card-title">{education.degree}</div>
                <div className="muted">{education.institution} · CGPA {education.cgpa} · {education.years}</div>
              </div>
            </div>
          </div>
          <div className="grid facts">
            <div className="card">
              <div className="mono label small">Personal details</div>
              {personal.map(([k, v]) => (
                <div key={k} className="row"><span className="muted">{k}:</span> {v}</div>
              ))}
            </div>
            <div className="card">
              <div className="mono label small">Before university</div>
              {schooling.map((s) => (
                <div key={s.title} className="row">
                  <strong>{s.title}</strong>
                  <div className="muted">{s.detail}</div>
                </div>
              ))}
            </div>
            <div className="card">
              <div className="mono label small">Interests</div>
              <div className="row">{interests.join(' · ')}</div>
              <div className="mono label small">Conferences presented at</div>
              {conferences.map((c) => <div key={c} className="row">{c}</div>)}
            </div>
          </div>
        </Section>

        <Section id="stack" label="02 / Tech stack" title="What I work with">
          <div className="grid">
            {techStack.map((g) => (
              <div key={g.name} className="card">
                <h3 className="card-title sm">{g.name}</h3>
                <ul className="chips tight">
                  {g.items.map((t) => <li key={t} className="chip mono">{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="research" label="03 / Research" title="Three research threads">
          <div className="grid">
            {threads.map((t) => (
              <article key={t.no} className="card thread">
                <div className="mono heat">{t.no}</div>
                <h3>{t.title}</h3>
                <p className="muted">{t.text}</p>
                <ul className="chips tight">
                  {t.methods.map((m) => <li key={m} className="chip mono">{m}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="papers" label="04 / Papers" title="Eight conference papers">
          <ol className="papers">
            {papers.map((p) => (
              <li key={p.title}>
                <span className="mono muted small">{p.pos}</span>
                <div className="paper-body">
                  <div className="paper-title">{p.title}</div>
                  <div className="muted venue">{p.venue}</div>
                </div>
                <span className={`pill mono ${p.status_kind}`}>{p.status}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="data" label="05 / Data analysis" title="Eight projects, real data">
          <p className="muted lede">
            Eight analyses on real public data. Each has a live page or repository, and each says where its
            numbers come from.
          </p>
          <div className="grid two">
            {projects.map((d) => (
              <article key={d.title} className="card project">
                <div className="project-head">
                  <h3>{d.title}</h3>
                  <span className="mono muted small">{d.stack}</span>
                </div>
                <div className="big-row">
                  <span className="big">{d.big}</span>
                  <span className="big-label">{d.bigLabel}</span>
                </div>
                <div className="bars">
                  <div className="bar-row">
                    <span className="mono muted">{d.aLabel}</span>
                    <span className="track"><span className="fill heatbg" style={{ width: d.aW }} /></span>
                  </div>
                  <div className="bar-row">
                    <span className="mono muted">{d.bLabel}</span>
                    <span className="track"><span className="fill mintbg" style={{ width: d.bW }} /></span>
                  </div>
                </div>
                <p className="muted note">{d.note}</p>
                <div className="mono project-links">
                  <Ext href={d.live}>Live page →</Ext>
                  <Ext href={d.repo}>Source code</Ext>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="software" label="06 / Software and testing" title="Built it, then tried to break it">
          <div className="grid two">
            {software.map((w) => (
              <article key={w.title} className="card project">
                <div className="project-head">
                  <h3>{w.title}</h3>
                  <span className="mono muted small">{w.stack}</span>
                </div>
                <p>{w.text}</p>
                <div className="big-row">
                  <span className="big">{w.big}</span>
                  <span className="big-label">{w.bigLabel}</span>
                </div>
                <p className="muted note">{w.note}</p>
                <div className="mono project-links">
                  <Ext href={w.url}>{w.link}</Ext>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="more" label="07 / Beyond the papers" title="Design, courses, activities and awards">
          <div className="grid">
            <div className="card">
              <div className="mono label small">Software and design</div>
              {design.map((g) => (
                <div key={g.title} className="row">
                  <div className="card-title sm">{g.title} <span className="muted role">· {g.role}</span></div>
                  <div className="muted">{g.text}</div>
                </div>
              ))}
            </div>
            <div className="card">
              <div className="mono label small">Courses</div>
              {courses.map((c) => (
                <div key={c.title} className="row">{c.title} <span className="muted">· {c.by}</span></div>
              ))}
              <div className="verify"><Ext href={links.coursera}>Verify the Coursera specialization →</Ext></div>
            </div>
            <div className="card">
              <div className="mono label small">Extracurricular</div>
              {activities.map((x) => (
                <div key={x.org} className="row">
                  <div className="card-title sm">{x.org}</div>
                  <div>{x.roles.join(' · ')}</div>
                  <div className="muted">{x.period}</div>
                </div>
              ))}
            </div>
            <div className="card">
              <div className="mono label small">Awards</div>
              {awards.map((a) => <div key={a} className="row">{a}</div>)}
            </div>
          </div>
        </Section>

        <Section id="contact" label="08 / Contact" title="Let's talk">
          <div className="contact">
            <div>
              <p className="contact-title">Looking for a research assistant or data analyst?</p>
              <p className="muted">Write to me with the question or the dataset. I reply to email fastest.</p>
            </div>
            <div className="contact-links mono">
              <a className="card" href={`mailto:${links.email}`}>{links.email}</a>
              <Ext className="card" href={`https://wa.me/${links.whatsappNumber}`}>WhatsApp · {links.whatsappDisplay}</Ext>
              <div className="trio">
                <Ext className="card" href={links.github}>GitHub</Ext>
                <Ext className="card" href={links.linkedin}>LinkedIn</Ext>
                <Ext className="card" href={links.scholar}>Scholar</Ext>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer mono">
        <span>© 2026 Neyamul Islam · Enayetpur, Sirajganj, Bangladesh</span>
        <span>Data projects use public datasets; findings are worked examples.</span>
      </footer>
    </>
  )
}
