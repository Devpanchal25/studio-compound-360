import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

let wheel: Lenis | undefined

export function smoothScroll() {
  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.105,
    smoothWheel: true,
    syncTouch: false,
    stopInertiaOnNavigate: true,
    prevent: (el) => document.body.classList.contains('lock') || el.tagName === 'TEXTAREA',
  })
  wheel = lenis
  lenis.on('scroll', () => ScrollTrigger.update())
  // A scrollbar drag, keyboard jump or browser focus scroll can interrupt
  // wheel easing. Accept that position instead of pulling the viewport back.
  const syncNative = () => {
    if (lenis.isScrolling === 'smooth' && Math.abs(lenis.actualScroll - lenis.animatedScroll) > 1) {
      lenis.reset()
    }
  }
  window.addEventListener('scroll', syncNative, { passive: true })
  lenis.on('virtual-scroll', ({ deltaY, event }) => {
    if (event.type === 'wheel' && lenis.isScrolling === 'smooth' && deltaY * lenis.velocity < 0) {
      lenis.reset()
    }
  })
  return () => {
    window.removeEventListener('scroll', syncNative)
    lenis.destroy()
    wheel = undefined
  }
}

export function movePage(top: number, immediate = false) {
  // An in-flight wheel target belongs to the old route or stage.
  wheel?.reset()
  if (immediate) wheel?.resize()
  if (wheel) wheel.scrollTo(top, { immediate, force: true })
  else window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' })
}

// Keep the renderer in sync even if its GLB resolves midway through a scroll.
export function createMotion() {
  return {
    value: 0,
    draw: undefined as ((value: number) => void) | undefined,
    seek(value: number) {
      this.value = value
      this.draw?.(value)
    },
  }
}
export type Motion = ReturnType<typeof createMotion>

export function pageMotion(root: HTMLElement) {
  const select = gsap.utils.selector(root)
  const travel = (fraction: number) => () => innerWidth * fraction
  function sweep(el: HTMLElement, offset: number, end = 'top 48%') {
    gsap.fromTo(
      el,
      { x: travel(offset), opacity: 0.4 },
      {
        x: 0,
        opacity: 1,
        ease: 'power1.out',
        scrollTrigger: { trigger: el, start: 'top 100%', end, scrub: true, invalidateOnRefresh: true },
      },
    )
  }

  // Move the photograph and headline on different planes as the hero leaves.
  const hero = root.querySelector('.hero')
  if (hero) {
    const scrollTrigger = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
    gsap.to(select('.hero .depth'), {
      scale: 1.105,
      xPercent: 3,
      yPercent: 11,
      ease: 'none',
      scrollTrigger,
    })
    gsap.to(select('.heroText'), {
      xPercent: -14,
      yPercent: -16,
      ease: 'none',
      scrollTrigger: { ...scrollTrigger },
    })
  }
  select('.invite .depth, .contactIntro .crop').forEach((el: HTMLElement) => {
    gsap.fromTo(
      el,
      { xPercent: -4, scale: 1.11 },
      {
        xPercent: 4,
        scale: 1.11,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('section'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    )
  })
  // A wider rail preserves the two neighbouring photographs as the strip travels.
  select('.rail').forEach((el: HTMLElement) => {
    const update = ({ progress }: ScrollTrigger) => {
      el.style.setProperty('--travel', (progress - 0.5) * 24 + 'vw')
    }
    ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onRefresh: update,
      onUpdate: update,
    })
  })
  select(
    '.heading h2, .philosophy h2, .invite > div:last-child, .intro > div:first-child, .storyText',
  ).forEach((el: HTMLElement) => {
    sweep(el, -0.095)
  })
  select(
    '.service > div:first-child, .lab > div:first-child, .lilac > div:first-child, .reverse:not(.service) > div:first-child, .intro > div:last-child',
  ).forEach((el: HTMLElement) => {
    sweep(el, el.closest('.reverse:not(.service), .intro') ? 0.09 : -0.09)
  })
  select(
    '.servicegrid a, .philosophy a, .duo .work, .gallery .galleryimage, .reverse > .crop',
  ).forEach((el: HTMLElement) => {
    const row = el.parentElement!
    const index = Array.from(row.children).indexOf(el)
    const stagger = row.classList.contains('servicegrid') || row.closest('.philosophy')
    const distance = stagger ? -0.12 : index % 2 ? 0.115 : -0.115
    sweep(el, distance, stagger ? 'top ' + (59 - 8 * index) + '%' : 'top 45%')
  })
  select('.reveal:not(.servicegrid .reveal), .gallery .galleryimage').forEach((el: HTMLElement) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(5% 12% 5% 0)' },
      {
        clipPath: 'inset(0% 0% 0% 0)',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 48%', scrub: true },
      },
    )
  })
  const signature = document.querySelector('footer .signature')
  if (signature)
    gsap.fromTo(
      signature,
      { xPercent: -13 },
      {
        xPercent: 0,
        ease: 'none',
        scrollTrigger: { trigger: signature, start: 'top bottom', end: 'bottom 94%', scrub: true },
      },
    )
}
