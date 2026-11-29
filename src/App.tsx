import { useLayoutEffect, useState } from 'react'
import HeroVisual from './HeroVisual'
import { portfolioCopy, type Language } from './portfolioCopy'
import './App.css'

const hubUrl = 'https://0xt4i.github.io/certification-hub/'
const hubSourceUrl = 'https://github.com/0xt4i/certification-hub'
const githubUrl = 'https://github.com/0xt4i'
const studyTracks = ['SAA-C03', 'CCDV-F', 'CCAR-F']
const languageKey = '0xt4i-portfolio-language'

function getLanguage(): Language {
  try {
    return window.localStorage.getItem(languageKey) === 'vi' ? 'vi' : 'en'
  } catch {
    return 'en'
  }
}

function HubLink({ className, label }: { className: string; label: string }) {
  return <a className={className} href={hubUrl}>{label}</a>
}

function App() {
  const [language, setLanguage] = useState<Language>(getLanguage)
  const copy = portfolioCopy[language]

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.description)
  }, [language, copy.description])

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage)
    try {
      window.localStorage.setItem(languageKey, nextLanguage)
    } catch {
      // Switching still works when browser storage is unavailable.
    }
  }

  return (
    <>
      <a className="skip-link" href="#noi-dung">{copy.skip}</a>

      <header className="site-header">
        <div className="page-width header-inner">
          <a className="wordmark" href="#dau-trang">
            <span className="wordmark-symbol" aria-hidden="true">/</span>
            0xt4i
          </a>
          <nav aria-label={copy.navigation}>
            <a href="#gioi-thieu">{copy.about}</a>
            <a href="#du-an">{copy.projects}</a>
            <a href="#lien-he">{copy.contact}</a>
          </nav>
          <div className="header-actions">
            <HubLink className="button button--header" label={copy.openHub} />
            <div className="language-picker" role="group" aria-label={copy.language}>
              <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => changeLanguage('en')}>EN</button>
              <button type="button" lang="vi" aria-label="Tiếng Việt" aria-pressed={language === 'vi'} onClick={() => changeLanguage('vi')}>VI</button>
            </div>
          </div>
        </div>
      </header>

      <main id="noi-dung" tabIndex={-1}>
        <section className="hero page-width" id="dau-trang" aria-labelledby="hero-title" tabIndex={-1}>
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">Tai Huu Nguyen <span>/</span> 0xt4i</p>
            <h1 id="hero-title" lang="en">
              DevOps <span>Engineer<span className="hero-period">.</span></span>
            </h1>
            <p className="hero-summary">{copy.heroSummary}</p>
            <div className="actions">
              <HubLink className="button" label={copy.openHub} />
              <a className="button button--outline" href="#du-an">{copy.viewProjects}</a>
            </div>
          </div>

          <HeroVisual copy={copy.visual} />
        </section>

        <section className="projects section-spacing page-width" id="du-an" aria-labelledby="projects-title" tabIndex={-1}>
          <div className="section-heading">
            <h2 id="projects-title">{copy.projects}<span>.</span></h2>
          </div>

          <article className="featured">
            <div className="featured-content">
              <p className="eyebrow featured-eyebrow">{copy.featured}</p>
              <h3 lang="en">Certification<br />Hub<span>.</span></h3>
              <p>{copy.hubSummary}</p>
              <div className="actions">
                <HubLink className="button button--highlight" label={copy.openHub} />
                <a className="source-link" href={hubSourceUrl}>{copy.source}</a>
              </div>
            </div>

            <div className="study-art" aria-hidden="true">
              <div className="study-interface">
                <div className="study-interface-header">
                  <span className="study-emblem" />
                  <span>{copy.studyPlan}</span>
                </div>
                <div className="study-tracks">
                  {studyTracks.map((track) => (
                    <div className="study-track" key={track}>
                      <span className="track-dot" />
                      <span>{track}</span>
                      <span className="track-bars" />
                    </div>
                  ))}
                </div>
                <div className="study-interface-footer">
                  {copy.studyFeatures.map((feature) => <span key={feature}>{feature}</span>)}
                </div>
              </div>
            </div>
          </article>

          <div className="supporting-work">
            <article className="work-item">
              <p className="eyebrow">{copy.sideProject}</p>
              <h3>{copy.eksTitle}</h3>
              <p>{copy.eksSummary}</p>
            </article>
            <article className="work-item">
              <p className="eyebrow" lang="en">IEEE GTSD 2026</p>
              <h3>{copy.researchTitle}</h3>
              <p>{copy.researchSummary}</p>
              <a className="text-link" href="https://doi.org/10.1109/GTSD70918.2026.11722404">{copy.researchLink}</a>
            </article>
          </div>
        </section>

        <section className="about section-spacing page-width" id="gioi-thieu" aria-labelledby="about-title" tabIndex={-1}>
          <div className="section-heading">
            <h2 id="about-title">{copy.about}<span>.</span></h2>
          </div>
          <div className="about-grid">
            <div className="about-intro">
              <p className="about-lead">{copy.aboutLead}</p>
              <p>{copy.education}</p>
              <ul className="tags" aria-label={copy.technologies}>
                {['AWS', 'Azure', 'Kubernetes', 'Helm', 'Terraform', 'Jenkins'].map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <div className="experience">
              <h3 className="eyebrow">{copy.experience}</h3>
              <ul>
                <li>
                  <p className="experience-date">{copy.engineerDates}</p>
                  <h4 lang="en">DevOps Engineer</h4>
                  <p>{copy.engineerSummary}</p>
                </li>
                <li>
                  <p className="experience-date">{copy.internDates}</p>
                  <h4 lang="en">Cloud &amp; DevOps Intern</h4>
                  <p>{copy.internSummary}</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="contact section-spacing" id="lien-he" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="page-width contact-inner">
            <h2 id="contact-title">{copy.contact}<span>.</span></h2>
            <div className="actions">
              <a className="button button--highlight" href="mailto:huutai.network@gmail.com">{copy.email}</a>
              <a className="button button--outline" href={githubUrl}>GitHub / 0xt4i</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <span className="wordmark">0xt4i</span>
          <a className="text-link" href="#dau-trang">{copy.backToTop}</a>
        </div>
      </footer>
    </>
  )
}

export default App
