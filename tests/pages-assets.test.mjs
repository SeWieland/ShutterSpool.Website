import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { retiredAssets, verifyAsset } from '../scripts/retain-pages-assets.mjs'

const bytes = Buffer.from('previous script')
const sha256 = createHash('sha256').update(bytes).digest('hex')
const previous = 'a'.repeat(40)

test('retains previous and recently retired assets until expiry', () => {
  const manifest = {
    revision: previous,
    assets: { '_nuxt/old.js': sha256, '_nuxt/current.js': sha256 },
    retained: {
      '_nuxt/recent.js': { sha256, expiry: 200 },
      '_nuxt/expired.js': { sha256, expiry: 90 },
    },
  }
  assert.deepEqual(retiredAssets(manifest, { '_nuxt/current.js': sha256 }, previous, 100), [
    ['_nuxt/old.js', { sha256, expiry: 3600100 }],
    ['_nuxt/recent.js', { sha256, expiry: 200 }],
  ])
})

test('rejects mismatched revisions, noncanonical paths and altered bytes', () => {
  const manifest = { revision: previous, assets: { '_nuxt/old.js': sha256 }, retained: {} }
  assert.throws(() => retiredAssets(manifest, {}, 'b'.repeat(40), 100))
  for (const invalid of [{ assets: true }, { assets: {} }, { retained: true }, { retained: [] }]) {
    assert.throws(() => retiredAssets({ ...manifest, ...invalid }, {}, previous, 100))
  }
  for (const name of ['_nuxt/./old.js', '_nuxt//old.js', '_nuxt/../old.js']) {
    assert.throws(() => retiredAssets({ ...manifest, assets: { [name]: sha256 } }, {}, previous, 100))
  }
  verifyAsset('_nuxt/old.js', bytes, sha256)
  assert.throws(() => verifyAsset('_nuxt/old.js', Buffer.from('changed'), sha256))
})
