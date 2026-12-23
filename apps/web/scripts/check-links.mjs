// Checks every link in the built site (run after `npm run build`):
// - internal links must resolve to a built page or file,
// - GitHub repository links must exist and be public,
// - other external links are listed for a manual check (LinkedIn blocks automated requests).
// Set GITHUB_TOKEN to raise the GitHub API rate limit.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const DIST = fileURLToPath(new URL('../dist/', import.meta.url))
const SITE = 'https://anushprabhu.com'
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]))
const pages = walk(DIST).filter((f) => f.endsWith('.html'))

const internal = new Map() // path -> pages that link to it
const external = new Map()
for (const page of pages) {
  const html = readFileSync(page, 'utf8')
  const from = page.slice(DIST.length).replace(/\\/g, '/')
  for (const [, url] of html.matchAll(/\s(?:href|src)="([^"#][^"]*)"/g)) {
    if (url.startsWith('mailto:') || url.startsWith('data:')) continue
    const abs = url.startsWith(SITE) ? url.slice(SITE.length) || '/' : url
    const target = /^https?:/.test(abs) ? external : internal
    const key = abs.split('#')[0].split('?')[0]
    if (!target.has(key)) target.set(key, new Set())
    target.get(key).add(from)
  }
}

const resolves = (path) => {
  const p = path.replace(/^\//, '')
  if (p === '') return existsSync(join(DIST, 'index.html'))
  return [p, `${p}.html`, join(p, 'index.html')].some((c) => existsSync(join(DIST, c)))
}

const problems = []
for (const [path, from] of internal)
  if (!resolves(path)) problems.push(`broken internal link ${path} (on ${[...from].join(', ')})`)

const headers = {
  'User-Agent': 'anushprabhu.com link check',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
}
const manual = []
for (const url of external.keys()) {
  const gh = url.match(/^https:\/\/github\.com\/([^/]+)\/([^/#?]+)\/?$/)
  if (gh) {
    const res = await fetch(`https://api.github.com/repos/${gh[1]}/${gh[2]}`, { headers })
    if (res.status === 404) problems.push(`GitHub repo not found or private: ${url}`)
    else if (!res.ok) manual.push(`${url} (GitHub API ${res.status})`)
    else if ((await res.json()).private) problems.push(`GitHub repo is private: ${url}`)
    continue
  }
  if (/^https:\/\/github\.com\/[^/]+\/?$/.test(url)) {
    const res = await fetch(`https://api.github.com/users/${url.split('/')[3]}`, { headers })
    if (!res.ok) problems.push(`GitHub user not found: ${url}`)
    continue
  }
  manual.push(url)
}

console.log(`Checked ${pages.length} pages: ${internal.size} internal links, ${external.size} external links.`)
if (manual.length)
  console.log(`Check by hand (automated requests are blocked or rate-limited):\n  ${manual.join('\n  ')}`)
if (problems.length) {
  console.error(`✗ ${problems.length} problem(s):\n  ${problems.join('\n  ')}`)
  process.exit(1)
}
console.log('✓ All checkable links resolve')
