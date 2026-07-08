import './style.css'

const effects = [
  'Aurora gradient sky',
  'Animated grain veil',
  'Vignette tunnel haze',
  'Floating blur orbs',
  'Morphing amoeba blobs',
  'Kaleidoscope canvas bloom',
  'Firefly particle drift',
  'Twinkling starfield',
  'Psychedelic marquee ribbon',
  'Holographic gradient headlines',
  'Neon text glow',
  'Wavy liquid subtitle',
  'Prism border shimmer',
  'Glassmorphism cards',
  'Hover tilt parallax',
  'Breathing CTA pulse',
  'Click ripple splash',
  'Scroll parallax stickers',
  'Blur-to-sharp scroll reveal',
  'Liquid wave separators',
  'Conic halo rings',
  'Sacred geometry rosette',
  'Cursor comet trail',
]

const app = document.querySelector('#app')

app.innerHTML = `
  <div class="page-shell">
    <canvas id="trip-canvas" aria-hidden="true"></canvas>
    <div id="grain" aria-hidden="true"></div>
    <div id="cursor-trail" aria-hidden="true"></div>
    <div class="star-layer" id="stars" aria-hidden="true"></div>
    <div class="firefly-layer" id="fireflies" aria-hidden="true"></div>

    <header class="site-header glass reveal">
      <div class="brand-mark tilt" data-tilt-depth="8">
        <span class="brand-sun"></span>
        <div>
          <strong>TripNest</strong>
          <span>hippie hostel • goa to the cosmos</span>
        </div>
      </div>
      <nav>
        <a href="#rooms">Rooms</a>
        <a href="#rituals">Rituals</a>
        <a href="#effects">Effects</a>
        <a href="#book" class="nav-pill ripple-target">Book the vibe</a>
      </nav>
    </header>

    <main>
      <section class="hero section reveal" id="top">
        <div class="hero-copy">
          <p class="eyebrow marquee-wrap">
            <span class="marquee">sunset chai • rooftop jam circles • cosmic bunks • moon-bath courtyard • incense clouds • analog synth sunrise • tarot check-in • barefoot breakfast • sunset chai • rooftop jam circles • cosmic bunks • moon-bath courtyard</span>
          </p>
          <h1 class="gradient-title">A hippie hostel that feels like an LSD daydream.</h1>
          <p class="hero-text wavy-line hero-subtext">
            Sleep under liquid-light ceilings, float through incense-drenched courtyards, and wander a psychedelic refuge where every nook flickers with color, ritual, and tiny cosmic details.
          </p>
          <div class="hero-actions">
            <a class="cta cta-primary ripple-target" href="#book">Reserve your bunk</a>
            <a class="cta cta-secondary ripple-target" href="#effects">See the 23 effects</a>
          </div>
          <ul class="micro-badges">
            <li>vegan breakfast</li>
            <li>vinyl listening dome</li>
            <li>mushroom garden showers</li>
            <li>moonrise rooftop cinema</li>
          </ul>
        </div>

        <div class="hero-art tilt" data-tilt-depth="18">
          <div class="orb orb-a"></div>
          <div class="orb orb-b"></div>
          <div class="orb orb-c"></div>
          <div class="hero-card glass prism-border conic-halo">
            <div class="rosette-wrap">
              <svg class="rosette" viewBox="0 0 300 300" aria-hidden="true">
                <defs>
                  <linearGradient id="petal-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#ffe76a" />
                    <stop offset="45%" stop-color="#ff5fd2" />
                    <stop offset="100%" stop-color="#70f5ff" />
                  </linearGradient>
                </defs>
                <g class="rosette-spin" transform="translate(150 150)">
                  ${Array.from({ length: 12 }, (_, i) => `<ellipse rx="28" ry="96" fill="none" stroke="url(#petal-gradient)" stroke-width="3.2" transform="rotate(${i * 30})"></ellipse>`).join('')}
                  <circle r="58" fill="none" stroke="#fff6b1" stroke-width="2" stroke-dasharray="6 8"></circle>
                  <circle r="22" fill="#fff3b0"></circle>
                </g>
              </svg>
            </div>
            <div class="hero-card-copy">
              <span class="chip">nightly aura jam</span>
              <h2>Technicolor hideouts, dreamy dorms, and trippy corners in every direction.</h2>
              <p>Inspired by Framer’s cinematic darkness, Clay’s playful warmth, and p5-style generative motion — reimagined as a hostel brandscape.</p>
            </div>
          </div>
          <div class="sticker sticker-a" data-parallax="0.14">☼</div>
          <div class="sticker sticker-b" data-parallax="0.1">✦</div>
          <div class="sticker sticker-c" data-parallax="0.16">☮</div>
        </div>
      </section>

      <section class="section split-section reveal" id="rooms">
        <div class="section-heading">
          <p class="eyebrow">sleep in technicolor</p>
          <h2>Rooms that feel dipped in prism smoke.</h2>
          <p>Instead of generic hotel grids, each sleeping zone has its own aura, scent palette, and visual rhythm.</p>
        </div>
        <div class="room-grid">
          <article class="room-card glass prism-border tilt reveal" data-tilt-depth="12">
            <div class="room-top room-saffron"></div>
            <h3>Saffron Spiral Dorm</h3>
            <p>Sun-washed bunks, woven lanterns, and a breathing ceiling mural that drifts from amber to coral all night.</p>
            <span>best for sunrise people</span>
          </article>
          <article class="room-card glass prism-border tilt reveal" data-tilt-depth="12">
            <div class="room-top room-lagoon"></div>
            <h3>Blue Lagoon Loft</h3>
            <p>Cool cyan hammocks, incense-blue shadows, and mirrored beads that scatter moonlight across the walls.</p>
            <span>best for moon-chasers</span>
          </article>
          <article class="room-card glass prism-border tilt reveal" data-tilt-depth="12">
            <div class="room-top room-violet"></div>
            <h3>Violet Vision Suite</h3>
            <p>A private cocoon with lava-lamp gradients, psychedelic drapes, and a soaking tub lit like a nebula.</p>
            <span>best for lovers + loners</span>
          </article>
        </div>
      </section>

      <section class="section ritual-band reveal" id="rituals">
        <div class="section-heading narrow">
          <p class="eyebrow">daily rituals</p>
          <h2>Every hour glows a little differently.</h2>
        </div>
        <div class="timeline glass prism-border">
          <div class="wave wave-top" aria-hidden="true"></div>
          <div class="timeline-item reveal">
            <span>07:00</span>
            <div>
              <h3>Sun tea on the roof</h3>
              <p>Golden chai, vinyl downtempo, and a moving sky mural reflected in mirrored saucers.</p>
            </div>
          </div>
          <div class="timeline-item reveal">
            <span>14:00</span>
            <div>
              <h3>Mural nap hour</h3>
              <p>Beanbags, liquid projections, and slow analog synth loops drifting through the courtyard.</p>
            </div>
          </div>
          <div class="timeline-item reveal">
            <span>19:30</span>
            <div>
              <h3>Lantern jam circle</h3>
              <p>Hand drums, sitars, tarot tables, and a halo of tiny firefly LEDs threading through the palms.</p>
            </div>
          </div>
          <div class="timeline-item reveal">
            <span>23:00</span>
            <div>
              <h3>Stargaze float-down</h3>
              <p>Herbal cocoa, ambient drones, and a dome of slowly rotating sacred geometry overhead.</p>
            </div>
          </div>
          <div class="wave wave-bottom" aria-hidden="true"></div>
        </div>
      </section>

      <section class="section details-grid reveal">
        <div class="section-heading narrow">
          <p class="eyebrow">small details everywhere</p>
          <h2>Nothing sits still for long.</h2>
        </div>
        <div class="detail-panels">
          <article class="detail-panel glass prism-border tilt reveal" data-tilt-depth="10">
            <h3>Courtyard curios</h3>
            <p>Painted pebbles, tiny projection mushrooms, and soft prism shadows dancing on plaster.</p>
          </article>
          <article class="detail-panel glass prism-border tilt reveal" data-tilt-depth="10">
            <h3>Bathhouse glow</h3>
            <p>Steam catches chromatic halos while wave lights roll under terrazzo tiles.</p>
          </article>
          <article class="detail-panel glass prism-border tilt reveal" data-tilt-depth="10">
            <h3>Kitchen alchemy</h3>
            <p>Spice jars shimmer under rotating color bands and hand-painted signs pulse with neon bloom.</p>
          </article>
          <article class="detail-panel glass prism-border tilt reveal" data-tilt-depth="10">
            <h3>Listening nest</h3>
            <p>Record sleeves lean inside a violet glow tunnel with soft blur, grain, and breathing shadows.</p>
          </article>
        </div>
      </section>

      <section class="section effects-section reveal" id="effects">
        <div class="section-heading">
          <p class="eyebrow">the visual effects manifesto</p>
          <h2>23 distinct psychedelic touches — every single one different.</h2>
          <p>This page is intentionally overloaded with handcrafted motion, texture, shimmer, and atmosphere.</p>
        </div>
        <div class="effects-grid">
          ${effects.map((effect, index) => `
            <article class="effect-pill glass reveal" style="--i:${index}">
              <span>${String(index + 1).padStart(2, '0')}</span>
              <strong>${effect}</strong>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="section booking-section reveal" id="book">
        <div class="booking-card glass prism-border conic-halo tilt" data-tilt-depth="14">
          <p class="eyebrow">book the trip</p>
          <h2>Come for the bunk. Stay for the hallucination-grade atmosphere.</h2>
          <p>TripNest is for backpackers, artists, and soft-brained sunset wanderers who want a hostel with actual personality.</p>
          <div class="hero-actions">
            <a class="cta cta-primary ripple-target" href="mailto:stay@tripnest.hostel?subject=TripNest%20booking%20request">Email the hostel</a>
            <a class="cta cta-secondary ripple-target" href="#top">Back to the cosmic entrance</a>
          </div>
        </div>
      </section>
    </main>
  </div>
`

const stars = document.querySelector('#stars')
const fireflies = document.querySelector('#fireflies')
const trail = document.querySelector('#cursor-trail')

function makeElements(container, count, className, minSize, maxSize) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span')
    el.className = className
    el.style.left = `${Math.random() * 100}%`
    el.style.top = `${Math.random() * 100}%`
    el.style.setProperty('--size', `${minSize + Math.random() * (maxSize - minSize)}px`)
    el.style.setProperty('--delay', `${Math.random() * -8}s`)
    el.style.setProperty('--duration', `${6 + Math.random() * 10}s`)
    el.style.setProperty('--drift', `${-30 + Math.random() * 60}px`)
    container.appendChild(el)
  }
}

makeElements(stars, 80, 'star', 1, 3.5)
makeElements(fireflies, 28, 'firefly', 4, 10)

const tiltCards = [...document.querySelectorAll('.tilt')]
const reveals = [...document.querySelectorAll('.reveal')]
const rippleTargets = [...document.querySelectorAll('.ripple-target')]
const parallaxNodes = [...document.querySelectorAll('[data-parallax]')]

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible')
    })
  },
  { threshold: 0.18 },
)
reveals.forEach((node) => revealObserver.observe(node))

function applyParallax() {
  const scrollY = window.scrollY
  parallaxNodes.forEach((node) => {
    const speed = Number(node.dataset.parallax || 0)
    node.style.transform = `translate3d(0, ${scrollY * speed}px, 0) rotate(${scrollY * speed * 0.08}deg)`
  })
}

window.addEventListener('scroll', applyParallax, { passive: true })
applyParallax()

function createTrail(x, y) {
  const dot = document.createElement('span')
  dot.className = 'trail-dot'
  dot.style.left = `${x}px`
  dot.style.top = `${y}px`
  trail.appendChild(dot)
  requestAnimationFrame(() => dot.classList.add('trail-dot-live'))
  setTimeout(() => dot.remove(), 900)
}

window.addEventListener('pointermove', (event) => {
  const { clientX, clientY } = event
  document.documentElement.style.setProperty('--mx', `${clientX}px`)
  document.documentElement.style.setProperty('--my', `${clientY}px`)
  createTrail(clientX, clientY)

  tiltCards.forEach((card) => {
    const rect = card.getBoundingClientRect()
    const inside = clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom
    if (!inside) return

    const depth = Number(card.dataset.tiltDepth || 10)
    const px = (clientX - rect.left) / rect.width - 0.5
    const py = (clientY - rect.top) / rect.height - 0.5
    card.style.setProperty('--rx', `${(-py * depth).toFixed(2)}deg`)
    card.style.setProperty('--ry', `${(px * depth).toFixed(2)}deg`)
    card.style.setProperty('--tx', `${(px * depth * 0.6).toFixed(2)}px`)
    card.style.setProperty('--ty', `${(py * depth * 0.6).toFixed(2)}px`)
  })
})

window.addEventListener('pointerleave', () => {
  tiltCards.forEach((card) => {
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
    card.style.setProperty('--tx', '0px')
    card.style.setProperty('--ty', '0px')
  })
})

rippleTargets.forEach((button) => {
  button.addEventListener('click', (event) => {
    const rect = button.getBoundingClientRect()
    const ripple = document.createElement('span')
    ripple.className = 'ripple'
    ripple.style.left = `${event.clientX - rect.left}px`
    ripple.style.top = `${event.clientY - rect.top}px`
    button.appendChild(ripple)
    setTimeout(() => ripple.remove(), 700)
  })
})

const canvas = document.querySelector('#trip-canvas')
const ctx = canvas.getContext('2d')
let width = 0
let height = 0
let dpr = Math.min(window.devicePixelRatio || 1, 2)

function resizeCanvas() {
  width = window.innerWidth
  height = window.innerHeight
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

resizeCanvas()
window.addEventListener('resize', resizeCanvas)

const floatingSeeds = Array.from({ length: 14 }, () => ({
  angle: Math.random() * Math.PI * 2,
  radius: 90 + Math.random() * 240,
  speed: 0.001 + Math.random() * 0.0025,
  hue: 180 + Math.random() * 180,
}))

function drawCanvas(time) {
  const t = time * 0.001
  ctx.clearRect(0, 0, width, height)

  const gradient = ctx.createRadialGradient(width * 0.5, height * 0.25, 40, width * 0.5, height * 0.5, Math.max(width, height) * 0.75)
  gradient.addColorStop(0, 'rgba(255, 114, 216, 0.13)')
  gradient.addColorStop(0.3, 'rgba(99, 102, 241, 0.12)')
  gradient.addColorStop(0.65, 'rgba(59, 247, 255, 0.08)')
  gradient.addColorStop(1, 'rgba(8, 2, 24, 0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)

  ctx.save()
  ctx.translate(width * 0.72, height * 0.24)
  for (let i = 0; i < 18; i++) {
    ctx.save()
    ctx.rotate((Math.PI * 2 * i) / 18 + t * 0.08)
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.bezierCurveTo(30, -10, 70, -80, 0, -180)
    ctx.bezierCurveTo(-70, -80, -30, -10, 0, 0)
    ctx.closePath()
    ctx.fillStyle = `hsla(${(i * 22 + t * 32) % 360}, 90%, 64%, 0.035)`
    ctx.fill()
    ctx.restore()
  }
  ctx.restore()

  ctx.save()
  ctx.translate(width * 0.22, height * 0.22)
  ctx.lineWidth = 1.2
  for (let ring = 0; ring < 6; ring++) {
    ctx.beginPath()
    ctx.strokeStyle = `hsla(${220 + ring * 18 + t * 18}, 90%, 70%, ${0.12 - ring * 0.013})`
    ctx.arc(0, 0, 60 + ring * 36 + Math.sin(t * 1.3 + ring) * 10, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.restore()

  floatingSeeds.forEach((seed, index) => {
    const x = width * 0.5 + Math.cos(seed.angle + t * (1 + index * 0.03)) * seed.radius
    const y = height * 0.35 + Math.sin(seed.angle * 1.2 + t * (1.2 + index * 0.02)) * (seed.radius * 0.36)
    const r = 16 + ((Math.sin(t * 2 + index) + 1) * 18)
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 2.6)
    glow.addColorStop(0, `hsla(${seed.hue + t * 30}, 92%, 65%, 0.18)`)
    glow.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.arc(x, y, r * 2.6, 0, Math.PI * 2)
    ctx.fill()
  })

  for (let i = 0; i < 36; i++) {
    const x = (i / 35) * width
    const y = height * 0.78 + Math.sin(t * 0.9 + i * 0.5) * 18 + Math.sin(t * 1.8 + i * 0.15) * 12
    ctx.fillStyle = `hsla(${290 + i * 2 + t * 24}, 90%, 72%, 0.08)`
    ctx.beginPath()
    ctx.arc(x, y, 8 + (i % 4) * 3, 0, Math.PI * 2)
    ctx.fill()
  }

  requestAnimationFrame(drawCanvas)
}

requestAnimationFrame(drawCanvas)
