import assert from 'node:assert/strict'
import { test } from 'node:test'

const preview = new URL('http://127.0.0.1:4173')

test('the static landing page exposes the story, visitor links and assets', async () => {
  const page = await fetch(preview)
  assert.equal(page.status, 200)
  assert.match(page.headers.get('content-type'), /^text\/html\b/)
  const html = await page.text()
  assert.match(html, /<h1\b[^>]*>\s*\S/)
  assert.doesNotMatch(html, /noindex/i)
  assert.match(html, /rel="canonical" href="https:\/\/shutterspool\.com\/"/)

  const links = Array.from(html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g), match => match[1])
  for (const id of ['workflow', 'event-setup', 'receive', 'review', 'deliver', 'gallery']) {
    assert.ok(links.includes('#' + id) && html.includes('id="' + id + '"'), id)
  }
  for (const destination of ['https://demo.shutterspool.com/?login=1', 'https://docs.shutterspool.com/', 'https://docs.shutterspool.com/roadmap', 'https://github.com/SeWieland/ShutterSpool', 'https://github.com/sponsors/SeWieland']) {
    assert.ok(links.includes(destination), destination)
  }
  const drafts = links.filter(link => link.startsWith('mailto:')).map(link => new URL(link))
  const subjects = new Set(drafts.map(draft => draft.searchParams.get('subject')?.trim()).filter(Boolean))
  assert.ok(subjects.size >= 2, 'distinct demo and commercial drafts')
  for (const draft of drafts) assert.equal(draft.pathname, 'support@shutterspool.com')

  const assets = new Set(Array.from(html.matchAll(/(?:href|src)="(\/_nuxt\/[^"#]+)"/g), match => match[1]))
  const shareImage = html.match(/<meta\b[^>]*property="og:image"[^>]*content="([^"]+)"/)?.[1]
  assert.ok(shareImage, 'the page includes a share image')
  const shareUrl = new URL(shareImage)
  assert.equal(shareUrl.origin, 'https://shutterspool.com')
  assert.ok(assets.has(shareUrl.pathname), 'the share image is on the page')
  for (const asset of assets) {
    const response = await fetch(new URL(asset, preview))
    assert.equal(response.status, 200, asset)
    if (asset === shareUrl.pathname) {
      assert.match(response.headers.get('content-type'), /^image\//)
      assert.ok((await response.arrayBuffer()).byteLength > 0)
    }
  }

  assert.equal((await fetch(new URL('/missing-page', preview))).status, 404)
  const sitemap = await (await fetch(new URL('/sitemap.xml', preview))).text()
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]), [
    'https://shutterspool.com/',
    'https://shutterspool.com/privacy/',
  ])
})

test('the privacy notice is available from the footer and sitemap', async () => {
  const homepage = await (await fetch(preview)).text()
  assert.match(homepage, /<a href="\/privacy\/">Privacy<\/a>/)

  const page = await fetch(new URL('/privacy/', preview))
  assert.equal(page.status, 200)
  assert.match(page.headers.get('content-type'), /^text\/html\b/)
  const html = await page.text()
  assert.match(html, /<title>Privacy \| ShutterSpool<\/title>/)
  assert.match(html, /rel="canonical" href="https:\/\/shutterspool\.com\/privacy\/"/)
  assert.match(html, /no analytics or ad trackers/)
  assert.match(html, /visitor IP addresses for security/)
  assert.match(html, /https:\/\/docs\.github\.com\/en\/pages\/getting-started-with-github-pages\/what-is-github-pages#data-collection/)

  const sitemap = await (await fetch(new URL('/sitemap.xml', preview))).text()
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]), [
    'https://shutterspool.com/',
    'https://shutterspool.com/privacy/',
  ])
})
