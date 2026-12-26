// Same answers as the Hono Worker in src/worker: a health check, and JSON
// (never the HTML page) for any other API path.
export function GET(request: Request) {
  const { pathname } = new URL(request.url)

  if (pathname === '/api/health') {
    return Response.json({ ok: true })
  }

  return Response.json({ error: 'Not found.' }, { status: 404 })
}
