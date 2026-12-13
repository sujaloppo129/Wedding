export function observeSections(main) {
  const $ = (q) => main.querySelector(q),
    all = (q) => main.querySelectorAll(q)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const clamp = (x) => Math.min(1, Math.max(0, x))
  let observer
  const listeners = new AbortController()
  const signal = listeners.signal
  // The title, artwork and copy have different entrance timings. Re-arm a
  // group only after it leaves the viewport, so small scrolls never restart it.
  let outside,
    resizeMotion,
    scrollFrame = 0,
    scrollParts = null
  function setupMotion() {
    observer?.disconnect()
    outside?.disconnect()
    resizeMotion?.disconnect()
    cancelAnimationFrame(scrollFrame)
    scrollFrame = 0
    scrollParts = null
    all('.reveal,.passed').forEach((el) => el.classList.remove('reveal', 'passed'))
    all('#hero .back,footer .back').forEach((el) => el.style.removeProperty('transform'))
    $('.roadCar')?.style.removeProperty('transform')
    $('.roadInk')?.style.removeProperty('transform')
    $('#schedule')?.classList.remove('roadReady')
    if (reduced.matches || !window.IntersectionObserver) return
    const groups = new Map()
    const add = (anchor, nodes, interval = 80) => {
      if (!anchor) return
      const group = { nodes: [...nodes], interval, near: new Set(), played: false }
      groups.set(anchor, group)
      // A milestone already encloses all its copy. Other groups are siblings.
      if (nodes.length > 1 && anchor === nodes[0]) groups.set(group.nodes.at(-1), group)
    }
    const solo = (selector) => all(selector).forEach((el) => add(el, [el]))
    const cluster = (selector, interval) => {
      const nodes = all(selector)
      add(nodes[0], nodes, interval)
    }
    cluster('#hero>.label,#hero>h1,#hero>p,#hero>div:not(.label)', 105)
    cluster('#families>.fleur,#families>div[lang]', 115)
    solo('#families>p')
    if (innerWidth >= 720) cluster('.pair>div', 130)
    else solo('.pair>div')
    cluster('#time>h2,#clock>div,#time>p', 75)
    for (const id of ['events']) {
      cluster('#' + id + '>.fleur,#' + id + '>.label:first-child,#' + id + '>h2', 100)
    }
    cluster('.story-eyebrow,.story-title,.story-subtitle', 110)
    all('.story-chapter-row').forEach((row) => {
      const polaroid = row.querySelector('.story-polaroid-col')
      const text = row.querySelector('.story-text-col')
      if (polaroid && text) add(row, [polaroid, text], 180)
    })
    solo('.story-footer,#events>p,#itinerary')
    cluster('#blessings>.fleur,#blessings>p,#blessings>h2', 125)
    solo('#sharing')
    const reveal = (el, lag) => {
      if (el.matches(':focus-within:not(h1)') || el.hidden) return
      el.style.setProperty('--lag', lag + 'ms')
      el.classList.add('reveal')
    }
    observer = new IntersectionObserver((entries) => {
      if (reduced.matches) return
      const counts = new Map()
      for (const { target, isIntersecting } of entries) {
        const group = groups.get(target)
        if (!isIntersecting || group.played || !target.isConnected) continue
        group.played = true
        const { nodes, interval } = group
        const parent = target.parentElement
        const index = counts.get(parent) || 0
        counts.set(parent, index + 1)
        const order = target === nodes.at(-1) ? [...nodes].reverse() : nodes
        order.forEach((el, i) => reveal(el, Math.min(index * 85, 185) + i * interval))
      }
    })
    outside = new IntersectionObserver(
      (entries) => {
        const changed = new Set()
        for (const { target, isIntersecting } of entries) {
          const group = groups.get(target)
          if (isIntersecting) group.near.add(target)
          else group.near.delete(target)
          changed.add(group)
        }
        for (const group of changed) {
          if (group.played && !group.near.size) {
            group.played = false
            group.nodes.forEach((el) => el.classList.remove('reveal'))
          }
        }
      },
      { rootMargin: '100px 0px' },
    )
    groups.forEach((_, el) => {
      observer.observe(el)
      outside.observe(el)
    })
    const schedule = $('#schedule')
    schedule?.classList.add('roadReady')
    scrollParts = {
      schedule,
      car: $('.roadCar'),
      ink: $('.roadInk'),
      position: 0,
      lead: 0,
      last: 0,
    }
    if (window.ResizeObserver) {
      resizeMotion = new ResizeObserver(queueScrollMotion)
      ;[schedule, main].filter(Boolean).forEach((el) => resizeMotion.observe(el))
    }
    queueScrollMotion()
  }
  function queueScrollMotion() {
    if (!scrollParts || main.hidden || reduced.matches || scrollFrame) return
    scrollFrame = requestAnimationFrame(updateScrollMotion)
  }
  function updateScrollMotion(now) {
    scrollFrame = 0
    if (!scrollParts || main.hidden || reduced.matches) return
    const { schedule, car, ink } = scrollParts
    // A carousel update can replace the image between scheduling and painting.
    const hero = $('#hero .back')
    const end = $('footer .back')
    const vh = innerHeight
    const head = hero?.parentElement?.getBoundingClientRect(),
      foot = end?.parentElement?.getBoundingClientRect()
    if (schedule?.isConnected && car?.isConnected && ink?.isConnected) {
      const road = car.parentElement.getBoundingClientRect()
      const section = $('#events')
      if (section.getBoundingClientRect().top < vh) section.classList.add('roadStart')
      if (road.top < vh && road.bottom > 0) {
        const height = car.offsetHeight
        const mid = vh / 2 - road.top
        let target = 0,
          prev = height / 2,
          from = 0
        for (const row of schedule.children) {
          const box = row.getBoundingClientRect()
          if (box.top <= vh * 0.7) row.classList.add('stopIn')
          const badge = row.querySelector('.stopDate')
          const center = box.top - road.top + box.height / 2
          // Hold the front bumper above each date while its card crosses center.
          const stop = Math.max(0, center - height - badge.offsetHeight / 2 - 9)
          const span = center - prev
          const hold = Math.min(76, span * 0.23)
          const progress = clamp((mid - prev - hold) / Math.max(1, span - 2 * hold))
          // Zero slope at both ends keeps arrival and departure symmetric.
          const eased = progress * progress * (3 - 2 * progress)
          target += (stop - from) * eased
          prev = center
          from = stop
        }
        // Two short time-based filters soften wheel steps without spring overshoot.
        const dt = scrollParts.last ? Math.min(50, now - scrollParts.last) : 16
        const blend = 1 - Math.exp(-dt / 48)
        scrollParts.lead += (target - scrollParts.lead) * blend
        scrollParts.position += (scrollParts.lead - scrollParts.position) * blend
        const settled =
          Math.max(Math.abs(target - scrollParts.position), Math.abs(target - scrollParts.lead)) <
          0.15
        if (settled) scrollParts.position = scrollParts.lead = target
        scrollParts.last = settled ? 0 : now
        const y = scrollParts.position
        car.style.transform = 'translate3d(-50%,' + y + 'px,0)'
        ink.style.transform = 'scaleY(' + clamp((y + height / 2) / road.height) + ')'
        if (!settled) queueScrollMotion()
      }
    }
    if (head && head.bottom > 0)
      all('#hero .back').forEach((image) => {
        image.style.transform =
          'translate3d(0,' + Math.min(Math.max(0, -head.top) * 0.12, head.height * 0.048) + 'px,0)'
      })
    if (foot && foot.top < vh)
      end.style.transform =
        'translate3d(0,' +
        (clamp((vh - foot.top) / Math.min(foot.height, vh)) - 0.5) * foot.height * 0.085 +
        'px,0)'
    all('.story-connector').forEach((connector) => {
      const box = connector.getBoundingClientRect()
      const progress = clamp((vh * 0.78 - box.top) / Math.max(1, box.height + vh * 0.16))
      connector.style.setProperty('--draw', progress.toFixed(4))
    })
  }
  main.addEventListener(
    'focusin',
    (e) => {
      if (e.target.matches('input,select,button,a,summary')) {
        e.target.closest('.reveal')?.classList.remove('reveal')
      }
    },
    { signal },
  )
  addEventListener('scroll', queueScrollMotion, { passive: true, signal })
  addEventListener('resize', queueScrollMotion, { passive: true, signal })

  reduced.addEventListener('change', setupMotion, { signal })
  setupMotion()
  return () => {
    $('#schedule')?.classList.remove('roadReady')
    listeners.abort()
    observer?.disconnect()
    outside?.disconnect()
    resizeMotion?.disconnect()
    cancelAnimationFrame(scrollFrame)
  }
}
