import { expect, test } from 'bun:test'

import { GET } from '../api/[...path]'

test('the health check answers ok', async () => {
  const res = await GET(new Request('https://example.test/api/health'))
  expect(res.status).toBe(200)
  expect((await res.json()).ok).toBe(true)
})

test('unknown API routes never fall through to HTML', async () => {
  const res = await GET(new Request('https://example.test/api/missing'))
  expect(res.status).toBe(404)
  expect((await res.json()).error).toBeString()
})
