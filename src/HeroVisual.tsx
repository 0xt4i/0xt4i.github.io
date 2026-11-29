import type { HeroVisualCopy } from './portfolioCopy'
import { useEffect, useRef, useState } from 'react'
import type { HeroScene } from './hero/createHeroScene'

export default function HeroVisual({ copy }: { copy: HeroVisualCopy }) {
  const renderHost = useRef<HTMLDivElement>(null)
  const [controls, setControls] = useState<HeroScene | null>(null)

  useEffect(() => {
    const host = renderHost.current
    const hero = host?.closest<HTMLElement>('#dau-trang')
    const projects = document.getElementById('du-an')
    if (!host || !hero || !projects || !window.WebGL2RenderingContext) return

    const elements = { host, hero, projects }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let activeScene: HeroScene | null = null
    let cancelIdle: (() => void) | undefined
    let tick = 0

    function showPoster() {
      activeScene?.dispose()
      activeScene = null
      setControls(null)
    }

    function applyPreference() {
      const request = ++tick
      cancelIdle?.()
      cancelIdle = undefined
      if (preference.matches) {
        showPoster()
        return
      }

      async function loadScene() {
        try {
          const { createHeroScene } = await import('./hero/createHeroScene')
          if (request !== tick || preference.matches) return
          activeScene = createHeroScene(elements.host, elements.hero, elements.projects, showPoster)
          setControls(activeScene)
        } catch {
          if (request === tick) showPoster()
        }
      }

      if (typeof window.requestIdleCallback === 'function') {
        const id = window.requestIdleCallback(() => { void loadScene() }, { timeout: 1200 })
        cancelIdle = () => window.cancelIdleCallback(id)
      } else {
        const id = window.setTimeout(() => { void loadScene() }, 140)
        cancelIdle = () => window.clearTimeout(id)
      }
    }

    applyPreference()
    preference.addEventListener('change', applyPreference)
    return () => {
      tick += 1
      cancelIdle?.()
      preference.removeEventListener('change', applyPreference)
      activeScene?.dispose()
    }
  }, [])

  useEffect(() => {
    controls?.refreshLayout()
  }, [controls, copy])

  return (
    <figure className="hero-figure">
      <div className="hero-stage" data-interactive={Boolean(controls)}>
        <img
          className="hero-poster"
          src={`${import.meta.env.BASE_URL}server-aisle.webp`}
          srcSet={`${import.meta.env.BASE_URL}server-aisle-480.webp 480w, ${import.meta.env.BASE_URL}server-aisle.webp 880w`}
          sizes="(max-width: 44rem) 90vw, (max-width: 90rem) 42vw, 36rem"
          width={880}
          height={1100}
          alt=""
          fetchPriority="high"
        />
        <div className="hero-render" ref={renderHost} aria-hidden="true" />
        {controls && (
          <div className="hero-controls" role="group" aria-label={copy.controls}>
            <button type="button" aria-label={copy.left} onClick={() => controls.rotate(-1)}><span aria-hidden="true">‹</span></button>
            <button type="button" aria-label={copy.right} onClick={() => controls.rotate(1)}><span aria-hidden="true">›</span></button>
            <button type="button" aria-label={copy.reset} onClick={controls.reset}><span aria-hidden="true">↺</span></button>
          </div>
        )}
      </div>
      <figcaption>
        <span className="figure-location">{copy.location}</span>
        {controls ? <span>{copy.drag}</span> : <span lang="en">Cloud / CI/CD</span>}
      </figcaption>
    </figure>
  )
}
