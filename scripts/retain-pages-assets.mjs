import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const digest = bytes => createHash('sha256').update(bytes).digest('hex')

function validAsset(name, sha256) {
  return /^_nuxt\/[\w./-]+$/.test(name) && path.posix.normalize(name) === name
    && !name.split('/').includes('..') && typeof sha256 === 'string' && /^[a-f0-9]{64}$/.test(sha256)
}

export function retiredAssets(manifest, current, previous, now) {
  if (!manifest || manifest.revision !== previous || !manifest.assets || typeof manifest.assets !== 'object'
    || Array.isArray(manifest.assets) || !Object.keys(manifest.assets).length || !manifest.retained
    || typeof manifest.retained !== 'object' || Array.isArray(manifest.retained)) {
    throw new Error('The published asset manifest does not match the live revision')
  }
  const files = new Map()
  for (const [name, sha256] of Object.entries(manifest.assets)) {
    if (!validAsset(name, sha256)) throw new Error('Invalid published asset')
    files.set(name, { sha256, expiry: now + 3600000 })
  }
  for (const [name, entry] of Object.entries(manifest.retained)) {
    if (files.has(name) || !entry || !validAsset(name, entry.sha256) || !Number.isFinite(entry.expiry)) {
      throw new Error('Invalid retained asset')
    }
    files.set(name, entry)
  }
  return [...files].filter(([name, entry]) => !Object.hasOwn(current, name) && entry.expiry > now)
}

export function verifyAsset(name, bytes, sha256) {
  if (digest(bytes) !== sha256) throw new Error(`Recovered asset does not match ${name}`)
}

export function bootstrapManifest(manifest, previous) {
  if (manifest.revision !== previous) {
    throw new Error(`No bootstrap for live revision ${previous}; verify the deployed build before updating the bootstrap`)
  }
  return manifest
}

async function prepare(site, revision) {
  async function assets(directory = '_nuxt') {
    const files = {}
    for (const entry of await readdir(path.join(site, directory), { withFileTypes: true })) {
      const name = `${directory}/${entry.name}`
      if (entry.isDirectory()) Object.assign(files, await assets(name))
      else if (entry.isFile()) files[name] = digest(await readFile(path.join(site, name)))
    }
    return files
  }
  async function get(url) {
    return fetch(url, { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(15000) })
  }
  function publishedRevision() {
    const repository = process.env.GITHUB_REPOSITORY
    const api = endpoint => JSON.parse(execFileSync('gh', ['api', `repos/${repository}/${endpoint}`], { encoding: 'utf8' }))
    for (const deployment of api('deployments?environment=github-pages&per_page=100')) {
      if (api(`deployments/${deployment.id}/statuses`)[0]?.state === 'success') return deployment.sha
    }
    throw new Error('No successful Pages deployment found')
  }

  const current = await assets()
  const retained = {}
  const now = Date.now()
  // Pages caches HTML for ten minutes. Keep retired assets for an hour.
  if (process.env.RECOVER_WITHOUT_CACHED_ASSETS !== 'true') {
    const origin = 'https://shutterspool.com'
    const liveRevision = await get(`${origin}/revision.txt?t=${now}`)
    if (!liveRevision.ok) throw new Error('Cannot identify the published revision')
    const previous = (await liveRevision.text()).trim()
    if (!/^[a-f0-9]{40}$/.test(previous) || previous !== publishedRevision()) {
      throw new Error('The live revision and Pages deployment disagree')
    }
    const response = await get(`${origin}/asset-manifest.json?t=${now}`)
    const manifest = response.status === 404
      ? bootstrapManifest(JSON.parse(await readFile(new URL('./pages-bootstrap-assets.json', import.meta.url), 'utf8')), previous)
      : response.ok ? await response.json() : null
    for (const [name, entry] of retiredAssets(manifest, current, previous, now)) {
      const asset = await get(`${origin}/${name}`)
      if (!asset.ok) throw new Error(`Cannot recover ${name}`)
      const bytes = Buffer.from(await asset.arrayBuffer())
      verifyAsset(name, bytes, entry.sha256)
      const destination = path.join(site, name)
      await mkdir(path.dirname(destination), { recursive: true })
      await writeFile(destination, bytes)
      retained[name] = entry
    }
  }
  await writeFile(path.join(site, 'asset-manifest.json'), JSON.stringify({ revision, assets: current, retained }))
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  if (!process.argv[2] || !process.env.GITHUB_SHA) throw new Error('Missing site path or GitHub revision')
  await prepare(path.resolve(process.argv[2]), process.env.GITHUB_SHA)
}
