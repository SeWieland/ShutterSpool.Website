<script setup lang="ts">
import curationView from '~/assets/curation-rating.webp'
</script>

<template>
  <figure class="proof scene" aria-label="Review of frame DSC09162">
    <div class="strip">
      <img src="~/assets/review-contact-sheet.webp" width="538" height="96" loading="lazy" alt="Four frames from the same shoot, with DSC09162 selected on the left.">
    </div>
    <figcaption><code>DSC09162</code><a :href="curationView">Curation before release</a></figcaption>
    <dl class="decisions">
      <div>
        <dt>Rating</dt>
        <dd><span class="sr-only">Four out of five stars</span><span class="rating" aria-hidden="true">☆☆☆☆☆<b>★★★★</b></span></dd>
      </div>
      <div><dt>Tag</dt><dd><code class="tag">send-to-studio</code></dd></div>
      <div><dt>Release</dt><dd class="state"><span aria-hidden="true">Waiting</span><strong>Released</strong></dd></div>
    </dl>
  </figure>
</template>

<style scoped>
.proof { padding: clamp(.85rem, 2.4vw, 2rem); background: #191d22; }
.strip { position: relative; }
.strip img { width: 100%; height: auto; display: block; }
.strip::after { content: ''; position: absolute; inset: 0 0 0 25%; background: #080b10; opacity: .46; }
figcaption { margin-top: .65rem; }
figcaption code { font-size: .95rem; color: var(--ink); }
figcaption a { text-decoration: underline; text-underline-offset: .2em; }
.decisions { display: grid; grid-template-columns: 1fr 1.15fr .85fr; gap: .75rem; margin-top: 1.4rem; border-top: 1px solid var(--line); padding-top: .8rem; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
dt { color: var(--muted); font-size: .82rem; }
dd { margin-top: .3rem; min-height: 1.8rem; display: flex; align-items: center; }
.rating { position: relative; line-height: 1; font-size: clamp(1.05rem, 2.1vw, 1.75rem); letter-spacing: .03em; color: var(--muted); }
.rating b { position: absolute; inset: 0 auto 0 0; color: var(--accent); font-weight: inherit; }
.tag { font-size: clamp(.8rem, 1.4vw, 1.1rem); }
.state { display: grid; justify-items: start; }
.state > * { grid-area: 1 / 1; }
.state span { visibility: hidden; color: var(--muted); }
.state strong { color: #a7ddc6; font-weight: 600; }
@media (prefers-reduced-motion: no-preference) {
  .proof {
    --selected: clamp(0, calc(var(--draw, 1) * 5), 1);
    --rated: clamp(0, calc((var(--draw, 1) - .22) * 10), 1);
    --tagged: clamp(0, calc((var(--draw, 1) - .43) * 9), 1);
  }
  .strip::after { opacity: calc(var(--selected) * .46); }
  .rating b { opacity: var(--rated); }
  .tag { clip-path: inset(0 calc((1 - var(--tagged)) * 100%) 0 0); }
  .state span { visibility: visible; opacity: var(--waiting, 0); }
  .state strong { opacity: calc(1 - var(--waiting, 0)); }
}
@media (max-width: 34rem) {
  .decisions { grid-template-columns: 1fr; gap: 0; margin-top: .9rem; padding: 0; }
  .decisions > div { display: grid; grid-template-columns: 4.5rem 1fr; align-items: center; padding: .35rem 0; }
  .decisions > div + div { border-top: 1px solid var(--line); }
  dd { margin: 0; }
}
</style>
