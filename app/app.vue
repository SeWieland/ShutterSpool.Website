<script setup lang="ts">
import favicon from '~/assets/favicon.svg?url'
import photograph from '~/assets/dsc09162.webp'

const homepage = 'https://shutterspool.com/'
const title = 'After the shutter | ShutterSpool'
const description = 'Send RAWs and JPEGs from a compatible FTPS camera. Review the shots on your own server and choose where each file goes.'
useHead({ link: [
  { rel: 'icon', href: favicon, type: 'image/svg+xml' },
  { rel: 'canonical', href: homepage },
] })
useSeoMeta({
  title, description,
  ogType: 'website', ogUrl: homepage, ogTitle: title, ogDescription: description,
  ogImage: new URL(photograph, homepage).href,
  ogImageAlt: 'Turquoise water winding between steep, wooded rock walls.',
  twitterCard: 'summary_large_image',
  themeColor: '#111315',
})
</script>

<template>
  <div id="top" class="page">
    <a class="skip" href="#workflow">Skip to the workflow</a>
    <header class="masthead">
      <a class="brand" href="#top" aria-label="ShutterSpool"><img src="~/assets/shutterspool.svg" width="40" height="40" alt=""><span>ShutterSpool</span></a>
      <nav aria-label="Main navigation">
        <a href="https://docs.shutterspool.com/">Docs</a>
        <a class="source" href="https://github.com/SeWieland/ShutterSpool">GitHub <span aria-hidden="true">↗</span></a>
        <a class="story-link" href="https://demo.shutterspool.com/?login=1" aria-label="Login to the running demo">Login</a>
      </nav>
    </header>
    <main>
      <section class="hero" aria-labelledby="headline">
        <div class="intro">
          <h1 id="headline">After the <em>shutter.</em></h1>
          <p>A compatible FTPS camera can send shots straight to your server. Your editor can open the first frames while the card is still in the camera.</p>
          <a class="story-link" href="#workflow">See how delivery works <span aria-hidden="true">↓</span></a>
        </div>
        <figure class="exposure">
          <div class="viewfinder">
            <img src="~/assets/dsc09162.webp" alt="Turquoise water winding between steep, wooded rock walls." width="334" height="500" fetchpriority="high">
            <i aria-hidden="true" />
          </div>
          <figcaption><span class="filename">DSC09162</span><span>Sony α7C · RAW + JPEG</span></figcaption>
        </figure>
      </section>
      <ShotJourney />
      <section class="outlook" aria-labelledby="outlook-title">
        <div>
          <h2 id="outlook-title">On the roadmap</h2>
          <p>We plan to add <strong>Immich albums</strong> as a destination for released photos. We’re also looking at <strong>WireGuard</strong> for photographers who want to send files to a drive at home from a shoot.</p>
          <a class="text-link" href="https://docs.shutterspool.com/roadmap">Read the public roadmap</a>
        </div>
        <div class="invitation">
          <h3>Try it with your camera</h3>
          <p>ShutterSpool is open source and free to run on your server, without ads or a subscription. For a demo, email us the camera model you use and where you usually copy the files.</p>
          <a class="story-link" href="mailto:support@shutterspool.com?subject=ShutterSpool%20demo%20request">Request a demo by email <span aria-hidden="true">↗</span></a>
          <small>support@shutterspool.com · Subject: ShutterSpool demo request</small>
          <p>Already invited? <a class="text-link" href="https://demo.shutterspool.com/?login=1">Demo login</a></p>
        </div>
      </section>
    </main>
    <footer>
      <div>
        <nav aria-label="Project links">
          <a href="https://github.com/sponsors/SeWieland">Donate</a>
          <a href="mailto:support@shutterspool.com?subject=ShutterSpool%20commercial%20inquiry">Commercial interest by email</a>
          <a href="/privacy/">Privacy</a>
        </nav>
        <small>support@shutterspool.com · Subject: ShutterSpool commercial inquiry</small>
      </div>
      <a href="#top">Back to top ↑</a>
    </footer>
  </div>
</template>

<style>
@font-face {
  font-family: Manrope;
  src: url('~/assets/Manrope.ttf') format('truetype');
  font-weight: 200 800;
  font-display: swap;
}
:root {
  color-scheme: dark;
  --bg: #111315;
  --ink: #f0f3f7;
  --muted: #b4beca;
  --accent: #6d92ff;
  --line: #3c424a;
  background: var(--bg);
  color: var(--ink);
  font: 400 100%/1.6 Manrope, system-ui, sans-serif;
  scrollbar-color: #657184 var(--bg);
}
* { box-sizing: border-box; }
body, figure, h1, h2, h3, p, dl, dd { margin: 0; }
a { color: inherit; text-decoration: none; }
a:hover { text-decoration: underline; text-underline-offset: .3em; }
a:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
::selection { color: var(--bg); background: var(--accent); }
.page { width: min(91%, 96rem); margin: auto; }
.skip { position: absolute; z-index: 3; background: var(--ink); color: var(--bg); padding: .6rem; }
.skip:not(:focus) { clip-path: inset(100%); }
.masthead, footer, figcaption, .masthead nav, .brand, .story-link { display: flex; align-items: center; }
.masthead, footer, figcaption { justify-content: space-between; gap: 1rem; }
.masthead { min-height: 5rem; border-bottom: 1px solid var(--line); }
.masthead a, footer a { display: inline-flex; align-items: center; min-height: 44px; }
.brand { gap: .75rem; font-size: 1.18rem; font-weight: 800; letter-spacing: -.035em; }

.masthead nav { gap: clamp(1.2rem, 3vw, 3rem); font-size: .9rem; }
.source { gap: .5rem; }
.source span { color: var(--accent); }
.hero { display: grid; grid-template-columns: minmax(0, .74fr) minmax(0, 1.26fr); gap: 3%; align-items: center; padding: clamp(3rem, 6vw, 7rem) 0; }
.intro h1, .journey-title { font-weight: 500; letter-spacing: -.04em; line-height: 1; }
.intro h1 { font-size: clamp(3.65rem, 6.9vw, 7.5rem); }
.intro h1 em { display: block; color: var(--accent); font: italic 1.12em/.97 Georgia, serif; letter-spacing: -.04em; }
.intro p { margin: 1.7rem 0 2rem; max-width: 36ch; color: var(--muted); font-size: clamp(1rem, 1.5vw, 1.25rem); }
.story-link { width: fit-content; gap: 1.6rem; min-height: 46px; padding: .6rem 1.15rem; background: var(--accent); color: #0c1222; border-radius: 2px; font-size: .9rem; font-weight: 800; }
.story-link span { font-size: 1.2em; }
.viewfinder { overflow: clip; position: relative; display: grid; place-items: center; padding: 1.15rem; background: #191d22; border: 1px solid #2a3038; }
.viewfinder img { display: block; width: auto; max-width: 100%; height: auto; max-height: min(57svh, 31.25rem); }
.viewfinder i { position: absolute; inset: .85rem; --tick: #b4beca99; background: linear-gradient(var(--tick),var(--tick)) left top / 18px 1px, linear-gradient(var(--tick),var(--tick)) left top / 1px 18px, linear-gradient(var(--tick),var(--tick)) right bottom / 18px 1px, linear-gradient(var(--tick),var(--tick)) right bottom / 1px 18px; background-repeat: no-repeat; }
figcaption { margin-top: .65rem; font-size: .78rem; color: var(--muted); }
.filename, code, .step-number { font-family: ui-monospace, Consolas, monospace; font-variant-numeric: tabular-nums; }
.filename { color: var(--ink); letter-spacing: .08em; }
.outlook { border-top: 1px solid var(--line); padding-block: clamp(2.8rem,6vw,6rem); display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem,8vw,8rem); }
.outlook h2, .outlook h3 { font-size: clamp(1.7rem,3vw,3rem); line-height: 1.12; font-weight: 500; letter-spacing: -.035em; }
.outlook p { margin-top: .9rem; max-width: 48ch; color: var(--muted); }
.outlook strong { color: var(--ink); }
.invitation .story-link { margin-block: 1.1rem .5rem; }
.invitation small { color: var(--muted); }
.text-link { display: inline-block; padding-block: .6rem; text-decoration: underline; text-underline-offset: .25em; }
footer { border-top: 1px solid var(--line); padding: 1.3rem 0; font-size: .9rem; }
footer, footer nav { flex-wrap: wrap; }
footer nav { display: flex; column-gap: 1.5rem; }
footer small { color: var(--muted); }
@media (max-width: 46rem) {
  .masthead { min-height: 4.1rem; }
  .outlook { grid-template-columns: 1fr; }
  .viewfinder img { max-height: min(49svh, 27rem); }
  .hero { grid-template-columns: 1fr; gap: 2rem; padding: 2.8rem 0 2rem; }
  .intro h1 em { display: inline; }
  .intro p { margin: .95rem 0 1.2rem; }
  .intro h1 { font-size: clamp(3.5rem, 10.8vw, 5rem); }
}
@media (max-width: 29rem) {
  .masthead { gap: .4rem; }
  .masthead nav { gap: .65rem; font-size: .8rem; }
  .masthead .story-link { padding-inline: .65rem; }
  .source { gap: .2rem; }
  .brand img { width: 30px; height: 30px; }
  .brand { gap: .5rem; font-size: 1.05rem; }
}
@media (max-width: 22rem) {
  .brand span { display: none; }
}
</style>
