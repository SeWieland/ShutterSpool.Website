<script setup lang="ts">
const chapters = [
  { id: 'event-setup', label: 'Setup', title: 'Two cameras on one assignment', text: 'Say you and a second photographer are on assignment for a magazine. The editor needs JPEGs for the layout today. You want the RAWs back at the studio for the final edit.' },
  { id: 'receive', label: 'Receive', title: 'Both files are in.', text: 'The Sony saved one exposure as a RAW and a JPEG. ShutterSpool receives both originals and shows them together in Curation.' },
  { id: 'review', label: 'Review', title: 'Picking a frame for the page', text: 'With manual release, the editor has time to choose. Here the first frame gets four stars and the tag send-to-studio. The editor releases the pair when it’s ready.' },
  { id: 'deliver', label: 'Deliver', title: 'Where the originals landed', text: 'Two rules match the studio tag. One sends the JPEG to the editor’s sharing folder on Nextcloud over WebDAV. The other writes the RAW to the mounted editing drive. The delivery record shows whether each copy arrived.' },
  { id: 'gallery', label: 'Gallery', title: 'The JPEG on your phone', text: 'You can open the shot on your phone while the editor works on the layout. These two views illustrate the web Gallery and the native Android Gallery.' },
] as const

const story = useTemplateRef<HTMLElement>('story')
const current = shallowRef('')
let frame = 0
let sections: HTMLElement[] = []

function update() {
  frame = 0
  const height = window.innerHeight
  const remaining = document.documentElement.scrollHeight - height - window.scrollY
  let visible = ''
  for (const section of sections) {
    const rect = section.getBoundingClientRect()
    if (rect.top <= height * .6 && rect.bottom > height * .4) visible = section.id
    // Draw the route while its illustration enters view, in either scroll direction.
    const sceneTop = section.querySelector('.scene')!.getBoundingClientRect().top
    const distance = height * .92 - sceneTop
    const travel = Math.max(1, Math.min(height * .62, distance + remaining))
    const progress = Math.max(0, Math.min(1, distance / travel))
    section.style.setProperty('--draw', progress.toFixed(3))
    if (section.id === 'review') section.style.setProperty('--waiting', progress < .8 ? '1' : '0')
  }
  current.value = visible
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(update)
}

onMounted(() => {
  sections = Array.from(story.value!.querySelectorAll<HTMLElement>('.chapter'))
  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <section id="workflow" ref="story" class="journey" aria-labelledby="journey-title" tabindex="-1">
    <div class="index">
      <h2 id="journey-title" class="journey-title">From camera<br><em>to folder</em></h2>
      <nav aria-label="Workflow stages">
        <a v-for="(chapter, i) in chapters" :key="chapter.id" :href="`#${chapter.id}`" :aria-current="current === chapter.id ? 'step' : undefined">
          <span class="step-number">0{{ i + 1 }}</span>{{ chapter.label }}
        </a>
      </nav>
    </div>
    <div class="chapters">
      <section v-for="(chapter, i) in chapters" :id="chapter.id" :key="chapter.id" class="chapter" :aria-labelledby="`${chapter.id}-title`" tabindex="-1">
        <p class="stage"><span class="step-number">0{{ i + 1 }}</span> {{ chapter.label }}</p>
        <h3 :id="`${chapter.id}-title`">{{ chapter.title }}</h3>
        <p class="caption">{{ chapter.text }}</p>

        <ShootSetup v-if="chapter.id === 'event-setup'" />
        <div v-else-if="chapter.id === 'receive'" class="receive scene">
          <figure v-for="ext in ['ARW', 'JPG']" :key="ext" class="file">
            <img src="~/assets/dsc09162.webp" width="334" height="500" alt="" loading="lazy">
            <figcaption><code>DSC09162.{{ ext }}</code><span>Received</span></figcaption>
          </figure>
        </div>
        <ReviewSheet v-else-if="chapter.id === 'review'" />
        <div v-else-if="chapter.id === 'deliver'" class="delivery scene">
          <code>DSC09162</code>
          <svg viewBox="0 0 400 72" preserveAspectRatio="none" aria-hidden="true">
            <g v-for="layer in ['track', 'trace', 'packet']" :key="layer" :class="layer">
              <path pathLength="1" d="M200 0 V15 Q200 28 185 28 H115 Q100 28 100 44 V72" />
              <path pathLength="1" d="M200 0 V15 Q200 28 215 28 H285 Q300 28 300 44 V72" />
            </g>
          </svg>
          <dl><div><dt><code>DSC09162.ARW</code></dt><dd>Editing folder</dd></div><div><dt><code>DSC09162.JPG</code></dt><dd>Sharing folder</dd></div></dl>
        </div>
        <div v-else class="galleries scene">
          <figure class="web"><img src="~/assets/dsc09162.webp" width="334" height="500" loading="lazy" alt="The photograph in the illustrated web Gallery."><figcaption>Web Gallery</figcaption></figure>
          <figure class="phone"><img src="~/assets/dsc09162.webp" width="334" height="500" loading="lazy" alt=""><figcaption>Android Gallery</figcaption></figure>
        </div>
      </section>
    </div>
  </section>
</template>

<style scoped>
.journey { border-top: 1px solid var(--line); display: grid; grid-template-columns: minmax(0,.74fr) minmax(0,1.26fr); gap: 3%; padding-block: clamp(2.6rem,6vw,6rem); }
.index { position: sticky; top: 2rem; align-self: start; }
.journey-title { font-size: clamp(2.5rem,4vw,4.6rem); }
.journey-title em { font: italic 1.08em/1 Georgia,serif; color: var(--muted); }
.index nav { display: grid; margin-top: 1.6rem; }
.index a { display: flex; align-items: center; gap: 1rem; width: fit-content; min-height: 44px; color: var(--muted); }
.index a[aria-current] { color: var(--accent); text-decoration: underline; text-underline-offset: .3em; }
.step-number { font-size: .8rem; }
.chapter { scroll-margin-block: 2rem; padding-block: clamp(2.5rem,5vw,5rem); border-top: 1px solid var(--line); }
.chapter:focus-visible, .journey:focus-visible { outline: 2px solid var(--accent); outline-offset: 5px; }
.chapter:first-child { border: 0; padding-top: 0; }
.chapter:last-child { padding-bottom: 0; }
.stage { display: flex; align-items: center; gap: .8rem; font-weight: 700; color: var(--accent); }
h3 { margin: .8rem 0; font-size: clamp(1.8rem,3vw,3.3rem); font-weight: 550; letter-spacing: -.035em; line-height: 1.12; }
.caption { max-width: 53ch; color: var(--muted); }
.scene { margin-top: 1.6rem; }
.scene img { display: block; width: 100%; object-fit: cover; }
.receive { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7%; padding: 1.4rem 6%; background: #191d22; overflow: clip; }
.file { margin: 0; align-self: center; padding: clamp(.35rem, 1vw, .75rem); background: #252930; border: 1px solid #474f5a; }
.file img { aspect-ratio: 1.35; height: auto; }
.file figcaption { display: block; margin-top: .55rem; }
.file span { display: block; color: var(--muted); font-size: .8rem; }
code { color: var(--accent); font-size: clamp(.85rem,1.45vw,1.2rem); }
.delivery { padding: clamp(1.2rem,3vw,3rem) 0; text-align: center; background: #1b1e22; }
.delivery > code { color: var(--ink); }
.delivery svg { display: block; width: 100%; height: clamp(3.5rem,8vw,7rem); margin: .6rem 0; }
.delivery path { fill: none; stroke-width: 2; }
.track { stroke: var(--line); }
.trace { stroke: var(--accent); }
.packet { display: none; stroke: #b6eeff; stroke-linecap: round; }
.packet path { stroke-width: 4; }
.delivery dl { display: grid; grid-template-columns: 1fr 1fr; }
.delivery dd { font-size: .9rem; }
.galleries { display: grid; grid-template-columns: 1fr .38fr; gap: 4%; align-items: end; }
.galleries img { height: auto; }
.web img { aspect-ratio: 1.55; object-fit: contain; background: #0a0c0f; border: .35rem solid var(--line); border-top-width: .8rem; border-radius: .35rem; }
.phone img { aspect-ratio: .59; border: .3rem solid var(--line); border-radius: .75rem; }
@media (prefers-reduced-motion: no-preference) {
  .scene { --rest: calc(1 - var(--draw, 1)); }
  .file:first-child { transform: translateX(calc(var(--rest) * 40%)); }
  .file:last-child { transform: translateX(calc(var(--rest) * -40%)); }
  .phone img { clip-path: inset(0 0 calc(var(--rest) * 100%) 0); }
  .trace { stroke-dasharray: 1 4; stroke-dashoffset: var(--rest); }
  .packet { display: inline; stroke-dasharray: .045 4; stroke-dashoffset: calc(.045 - var(--draw, 1)); }
}
@media (max-width: 46rem) {
  .journey { grid-template-columns: 1fr; gap: 2rem; }
  .index { position: static; }
  .journey-title br { display: none; }
  .journey-title em::before { content: ' '; }
  .index nav { display: flex; flex-wrap: wrap; column-gap: 1.2rem; margin-top: 1rem; }
  .index a { gap: .35rem; font-size: .85rem; }
  .chapter { scroll-margin-top: 1rem; }
}
@media (max-height: 30rem) { .index { position: static; } }
</style>
