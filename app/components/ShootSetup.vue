<template>
  <div class="setup scene">
    <figure class="routing">
      <figcaption>Camera and folder setup</figcaption>
      <div class="route">
        <div class="endpoints"><span>Your camera</span><span>Second camera</span></div>
        <svg class="wire" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 25 H26 C49 25 51 50 74 50 H100 M0 75 H26 C49 75 51 50 74 50 H100" /></svg>
        <div class="hub"><img src="~/assets/shutterspool.svg" alt="" width="34" height="34"><strong>Magazine shoot</strong></div>
        <svg class="wire" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 50 H26 C49 50 51 25 74 25 H100 M0 50 H26 C49 50 51 75 74 75 H100" /></svg>
        <div class="endpoints targets"><span><small>JPEG</small>Sharing folder</span><span><small>RAW</small>Editing folder</span></div>
      </div>
    </figure>
    <p>Each camera has its own FTPS login. Assign both sources to the same collection in ShutterSpool. The editor can then see shots from either camera in one place.</p>
  </div>
</template>

<style scoped>
.setup { container-type: inline-size; }
.setup p { max-width: 53ch; margin-top: 1rem; color: var(--muted); }
.routing { background: #191d22; padding: clamp(1rem, 2vw, 2rem); }
figcaption { margin: 0 0 1rem; }
.route { display: grid; grid-template-columns: 1fr .4fr 1.15fr .4fr 1.1fr; align-items: center; }
.endpoints { display: grid; grid-template-rows: 1fr 1fr; height: 7rem; }
.endpoints span { display: flex; align-items: center; gap: .45rem; font-weight: 650; }
.endpoints span:first-child { border-bottom: 1px solid var(--line); }
.targets { padding-left: .5rem; }
.targets small { font: .78rem ui-monospace, Consolas, monospace; color: var(--accent); }
.wire { display: block; width: 100%; height: 7rem; fill: none; stroke: var(--accent); stroke-width: 1.5; }
.hub { display: flex; justify-content: center; align-items: center; gap: .5rem; text-align: center; padding: .8rem .5rem; border: 1px solid #536585; }
@media (prefers-reduced-motion: no-preference) {
  .wire path { stroke-dasharray: 1 4; stroke-dashoffset: calc(1 - var(--draw, 1)); }
}
@container (max-width: 40rem) {
  .route { grid-template-columns: 1fr; justify-items: center; }
  .endpoints { width: 100%; height: auto; grid-template: auto / repeat(2, minmax(0,1fr)); }
  .endpoints span { justify-content: center; text-align: center; }
  .endpoints span:first-child { border: 0; }
  .targets { padding: 0; }
  .targets span { flex-direction: column; gap: 0; }
  .route .wire { width: 100%; height: 2rem; }
  .wire path { transform-box: view-box; transform-origin: center; transform: rotate(90deg); }
}
</style>
