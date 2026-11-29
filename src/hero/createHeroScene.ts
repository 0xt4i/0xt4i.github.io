import {
  DirectionalLight,
  HemisphereLight,
  OrthographicCamera,
  Scene,
  WebGLRenderer,
} from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { createServerModel } from './createServerModel'

export interface HeroScene {
  rotate: (direction: -1 | 1) => void
  reset: () => void
  refreshLayout: () => void
  dispose: () => void
}

export function createHeroScene(
  host: HTMLDivElement,
  hero: HTMLElement,
  projects: HTMLElement,
  onContextLost: () => void,
): HeroScene | null {
  const mobile = window.matchMedia('(pointer: coarse), (max-width: 44rem)').matches
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: !mobile,
    powerPreference: 'low-power',
  })
  if (!context) return null

  gsap.registerPlugin(ScrollTrigger)
  const renderer = new WebGLRenderer({ canvas, context, alpha: true })
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  const camera = new OrthographicCamera(0, 0, 0, 0, 0.1, 40)
  const model = createServerModel()
  scene.add(model.group, new HemisphereLight(0xffdfc4, 0x58403b, 1.55))

  const key = new DirectionalLight(0xffe5ce, 2.25)
  key.position.set(-4, 8, 5)
  const rim = new DirectionalLight(0xff8352, 1.7)
  rim.position.set(4, 3, -5)
  scene.add(key, rim)

  const angle = { yaw: 0.12, pitch: 0 }
  const scroll = { progress: 0 }
  let frame = 0
  let visible = true
  let lastWidth = 0
  let lastHeight = 0
  let lastRatio = 0
  let pointer: { id: number; x: number; y: number } | null = null

  function render() {
    frame = 0
    model.group.rotation.set(angle.pitch, angle.yaw, 0, 'YXZ')

    const travel = scroll.progress * (mobile ? 0.45 : 1)
    const orbit = 0.53 + travel * 0.19
    camera.position.set(Math.sin(orbit) * 10, 5.65 + travel * 0.85, Math.cos(orbit) * 10)
    camera.lookAt(0, 0.95, 0)
    renderer.render(scene, camera)
  }

  function invalidate() {
    if (visible && !frame) frame = window.requestAnimationFrame(render)
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = host
    const ratio = Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.65)
    if (!width || !height || (width === lastWidth && height === lastHeight && ratio === lastRatio)) return
    lastWidth = width
    lastHeight = height
    lastRatio = ratio
    const aspect = width / height
    const halfHeight = Math.max(2.65, 3.75 / aspect)
    camera.left = -halfHeight * aspect
    camera.right = halfHeight * aspect
    camera.top = halfHeight
    camera.bottom = -halfHeight
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    invalidate()
  }

  function stopDragging(event: PointerEvent) {
    if (pointer?.id !== event.pointerId) return
    pointer = null
    delete canvas.dataset.dragging
  }

  function startDragging(event: PointerEvent) {
    if (event.button !== 0 || !event.isPrimary || pointer) return
    gsap.killTweensOf(angle)
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY }
    canvas.setPointerCapture(event.pointerId)
    canvas.dataset.dragging = 'true'
  }

  function drag(event: PointerEvent) {
    if (pointer?.id !== event.pointerId) return
    angle.yaw += (event.clientX - pointer.x) * 0.009
    if (event.pointerType !== 'touch') {
      const pitch = angle.pitch + (event.clientY - pointer.y) * 0.005
      angle.pitch = gsap.utils.clamp(-0.2, 0.2, pitch)
    }
    pointer.x = event.clientX
    pointer.y = event.clientY
    invalidate()
  }

  function tweenRotation(yaw: number, pitch: number) {
    gsap.to(angle, { yaw, pitch, duration: 0.34, ease: 'power2.out', overwrite: true, onUpdate: invalidate })
  }

  const cameraTravel = gsap.to(scroll, {
    progress: 1,
    ease: 'none',
    onUpdate: invalidate,
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: () => Math.max(
        hero.getBoundingClientRect().top + window.scrollY + 160,
        projects.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.58,
      ),
      scrub: true,
    },
  })
  const resizeObserver = new ResizeObserver(resize)
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) invalidate()
    else if (frame) {
      window.cancelAnimationFrame(frame)
      frame = 0
    }
  })

  canvas.addEventListener('pointerdown', startDragging)
  canvas.addEventListener('pointermove', drag)
  canvas.addEventListener('pointerup', stopDragging)
  canvas.addEventListener('pointercancel', stopDragging)
  canvas.addEventListener('lostpointercapture', stopDragging)
  canvas.addEventListener('webglcontextlost', onContextLost, { once: true })
  host.append(canvas)
  resizeObserver.observe(host)
  visibilityObserver.observe(host)
  resize()
  window.cancelAnimationFrame(frame)
  render()

  return {
    rotate(direction) {
      tweenRotation(angle.yaw + 0.42 * direction, angle.pitch)
    },
    reset() {
      const nearestTurn = Math.round((angle.yaw - 0.12) / (Math.PI * 2)) * Math.PI * 2
      tweenRotation(0.12 + nearestTurn, 0)
    },
    refreshLayout() {
      cameraTravel.scrollTrigger?.refresh()
    },
    dispose() {
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      cameraTravel.scrollTrigger?.kill()
      cameraTravel.kill()
      gsap.killTweensOf(angle)
      window.cancelAnimationFrame(frame)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.remove()
      model.dispose()
      renderer.dispose()
      if (!context.isContextLost()) renderer.forceContextLoss()
    },
  }
}
