#!/usr/bin/env node
// Builds math.dzoba.com into dist/. No dependencies beyond Node 20+.
//
//   results.json   the list of results (hand-edited, the only content file)
//   public/        copied to dist/ as is (CNAME, favicon, og.jpg; see scripts/og/card.html)
//
// The build validates every entry and fails on a bad date, an unknown size,
// or a link that is not https. See CLAUDE.md for what the sizes mean.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')

// The size of a result is shown by the size of its title. Order matters: biggest first.
const SIZES = {
  big: { label: 'Big', means: 'settles a published open question' },
  medium: { label: 'Medium', means: 'beats a published record or table entry' },
  small: { label: 'Small', means: 'a new example, a short proof, or a partial or negative result' },
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Titles and notes are plain text; the one markup is a caret for exponents:
// "x^7" or "2^(n-1)" renders as a superscript.
const math = (s) => esc(s).replace(/\^(\(([^)]+)\)|[0-9A-Za-z.,]+?(?=[^0-9A-Za-z]|$))/g, (_, all, inner) => `<sup>${inner ?? all}</sup>`)

const results = JSON.parse(fs.readFileSync(path.join(ROOT, 'results.json'), 'utf8'))

const errors = []
for (const [i, r] of results.entries()) {
  const where = `results.json[${i}] ${r.title ?? ''}`
  if (!r.title) errors.push(`${where}: missing title`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date ?? '')) errors.push(`${where}: date must be YYYY-MM-DD`)
  if (!SIZES[r.size]) errors.push(`${where}: size must be one of ${Object.keys(SIZES).join(', ')}`)
  if (!Number.isInteger(r.rank) || r.rank < 1) errors.push(`${where}: rank must be a positive integer`)
  for (const l of r.links ?? []) {
    if (!l.href?.startsWith('https://')) errors.push(`${where}: link ${l.href} is not https`)
    if (!l.label) errors.push(`${where}: link ${l.href} has no label`)
  }
}
const ranks = results.map((r) => r.rank)
if (new Set(ranks).size !== ranks.length) errors.push('results.json: two results share a rank')
if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}

results.sort((a, b) => b.date.localeCompare(a.date) || Object.keys(SIZES).indexOf(a.size) - Object.keys(SIZES).indexOf(b.size))

// Group by month, newest first.
const months = []
for (const r of results) {
  const key = r.date.slice(0, 7)
  if (months.at(-1)?.key !== key) months.push({ key, items: [] })
  months.at(-1).items.push(r)
}

function entry(r, bySize = false) {
  const [y, mo, d] = r.date.split('-')
  const day = bySize ? `${+d} ${MONTHS[+mo - 1].slice(0, 3)}<span class="year">${y}</span>` : String(+d)
  const links = (r.links ?? []).map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join('\n            ')
  return `        <li class="entry ${r.size}">
          <time datetime="${r.date}">${day}</time>
          <div>
            <h3><span class="visually-hidden">${SIZES[r.size].label} result: </span>${math(r.title)}</h3>${
    r.note ? `\n            <p class="note">${math(r.note)}</p>` : ''
  }${links ? `\n            <p class="links">\n            ${links}\n            </p>` : ''}
          </div>
        </li>`
}

function month(m) {
  const [y, mo] = m.key.split('-')
  return `    <section aria-labelledby="m-${m.key}">
      <h2 id="m-${m.key}">${MONTHS[+mo - 1]} ${y}</h2>
      <ol>
${m.items.map((r) => entry(r)).join('\n')}
      </ol>
    </section>`
}

// Largest first: by size, then by rank within each size.
function sizeSection(k) {
  const items = results.filter((r) => r.size === k).sort((a, b) => a.rank - b.rank)
  if (!items.length) return ''
  return `    <section aria-labelledby="s-${k}">
      <h2 id="s-${k}">${SIZES[k].label}: ${esc(SIZES[k].means)}</h2>
      <ol>
${items.map((r) => entry(r, true)).join('\n')}
      </ol>
    </section>`
}

const counts = Object.fromEntries(Object.keys(SIZES).map((k) => [k, results.filter((r) => r.size === k).length]))
const now = new Date()
const updated = `${now.getUTCDate()} ${MONTHS[now.getUTCMonth()]} ${now.getUTCFullYear()}`

const key = Object.entries(SIZES)
  .map(([k, s]) => `<li class="${k}"><span class="sample">${s.label}</span> ${esc(s.means)} (${counts[k]})</li>`)
  .join('\n        ')

const page = (main, { title = 'Math results by Chris Dzoba', path: urlPath = '/', order = 'largest first', view = 'size' } = {}) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f2f4f7">
  <title>${esc(title)}</title>
  <meta name="description" content="${results.length} math results by Chris Dzoba and the AI agents he directs, ${order}.">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="math.dzoba.com">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${results.length} math results by Chris Dzoba and the AI agents he directs, from settled open questions to new records and small finds, ${order}.">
  <meta property="og:url" content="https://math.dzoba.com${urlPath}">
  <meta property="og:image" content="https://math.dzoba.com/og.jpg">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Math results by Chris Dzoba, beside a simple symmetric Venn diagram with 17 curves">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${results.length} math results by Chris Dzoba and the AI agents he directs, ${order}.">
  <meta name="twitter:image" content="https://math.dzoba.com/og.jpg">
  <meta name="twitter:image:alt" content="Math results by Chris Dzoba, beside a simple symmetric Venn diagram with 17 curves">
  <link rel="canonical" href="https://math.dzoba.com${urlPath}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=STIX+Two+Text:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet">
  <style>
    :root {
      --paper: #f2f4f7;
      --ink: #1a1f36;
      --slate: #5a6378;
      --faint: #8a93a6;
      --rule: #d8dde6;
      --pen: #2e45b8;
      --gutter: 3.25rem;
    }
    * { box-sizing: border-box; }
    html { background: var(--paper); color: var(--ink); -webkit-text-size-adjust: 100%; }
    body {
      margin: 0;
      font: 400 1.0625rem/1.55 'STIX Two Text', 'STIX Two', 'Times New Roman', serif;
      font-variant-numeric: oldstyle-nums;
      -webkit-font-smoothing: antialiased;
    }
    main { max-width: 44rem; margin: 0 auto; padding: 4.5rem 1.5rem 5rem; }

    header { padding-left: var(--gutter); margin-bottom: 3.5rem; }
    h1 { font-weight: 500; font-size: 2.75rem; line-height: 1.05; letter-spacing: -0.01em; margin: 0 0 1rem; }
    .intro { margin: 0 0 1.75rem; max-width: 34em; color: var(--slate); }
    .key { list-style: none; margin: 0; padding: 0; color: var(--slate); font-size: 0.9375rem; }
    .key li { display: flex; align-items: baseline; gap: 0.6rem; margin: 0.15rem 0; }
    .key .sample { color: var(--ink); min-width: 6rem; line-height: 1.2; }
    .key .big .sample { font-size: 1.75rem; font-weight: 500; }
    .key .medium .sample { font-size: 1.3125rem; }
    .key .small .sample { font-size: 1.0625rem; }

    .sort { margin: 1.5rem 0 0; color: var(--slate); font-size: 0.9375rem; display: flex; gap: 1.1rem; align-items: baseline; }
    .sort [aria-current] { color: var(--ink); font-weight: 500; }
    .view-size { --gutter: 4.75rem; }
    .view-size .entry time { line-height: 1.25; }
    .year { display: block; font-size: 0.8125rem; }

    section + section { margin-top: 2.75rem; }
    h2 {
      font-size: 1rem; font-weight: 400; font-style: italic; color: var(--slate);
      margin: 0 0 0.25rem; padding: 0 0 0.4rem var(--gutter); border-bottom: 1px solid var(--rule);
    }
    ol { list-style: none; margin: 0; padding: 0; }
    .entry { display: grid; grid-template-columns: var(--gutter) 1fr; align-items: baseline; padding: 0.85rem 0; }
    .entry + .entry { border-top: 1px solid var(--rule); }
    .entry time { color: var(--faint); font-variant-numeric: lining-nums tabular-nums; font-size: 0.9375rem; }
    h3 { margin: 0; font-weight: 400; line-height: 1.25; text-wrap: pretty; }
    .big h3 { font-size: 1.75rem; font-weight: 500; line-height: 1.15; letter-spacing: -0.005em; }
    .medium h3 { font-size: 1.3125rem; }
    .small h3 { font-size: 1.0625rem; }
    .note { margin: 0.3rem 0 0; font-style: italic; color: var(--slate); max-width: 36em; font-size: 0.96875rem; line-height: 1.5; }
    .links { margin: 0.35rem 0 0; font-size: 0.9375rem; display: flex; flex-wrap: wrap; gap: 0 1.1rem; }

    a { color: var(--pen); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.18em; text-decoration-color: color-mix(in srgb, var(--pen) 35%, transparent); }
    a:hover { text-decoration-color: currentColor; }
    a:focus-visible { outline: 2px solid var(--pen); outline-offset: 2px; border-radius: 2px; }

    footer { margin-top: 4rem; padding-left: var(--gutter); color: var(--slate); font-size: 0.9375rem; }
    footer p { margin: 0.2rem 0; }
    footer a + a { margin-left: 0.9rem; }

    sup { font-size: 0.7em; line-height: 0; position: relative; top: -0.05em; }
    .visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

    @media (max-width: 600px) {
      :root { --gutter: 2.25rem; }
      main { padding: 2.75rem 1.1rem 3.5rem; }
      header { padding-left: 0; }
      h1 { font-size: 2.125rem; }
      .view-size { --gutter: 3.75rem; }
      .big h3 { font-size: 1.5rem; }
      .medium h3 { font-size: 1.1875rem; }
      footer { padding-left: 0; }
    }
    @media print {
      html { background: #fff; }
      a { color: inherit; text-decoration: none; }
    }
  </style>
</head>
<body class="view-${view}">
  <main>
${main}
  </main>
</body>
</html>
`

const intro = (view) => `    <header>
      <h1>Math results</h1>
      <p class="intro">Results found by <a href="https://dzoba.com">Chris Dzoba</a> and the AI agents he directs, mostly Claude and Codex. Each is dated to when it was first found or reported. The bigger the result, the bigger its title.</p>
      <ul class="key">
        ${key}
      </ul>
      <nav class="sort" aria-label="Order">
        ${view === 'size' ? '<span aria-current="page">Largest first</span>' : '<a href="/">Largest first</a>'}
        ${view === 'date' ? '<span aria-current="page">Newest first</span>' : '<a href="/by-date/">Newest first</a>'}
      </nav>
    </header>`

const footer = `    <footer>
      <p>${results.length} results, updated ${updated}.</p>
      <p><a href="https://dzoba.com">dzoba.com</a><a href="https://arxiv.org/search/?searchtype=author&amp;query=Dzoba%2C+Chris">arXiv</a><a href="https://zenodo.org/search?q=creators.name%3A%22Dzoba%2C%20Chris%22">Zenodo</a><a href="https://github.com/dzoba">GitHub</a></p>
    </footer>`

const home = page(
  `${intro('size')}
${Object.keys(SIZES).map(sizeSection).filter(Boolean).join('\n')}
${footer}`,
  { order: 'largest first', view: 'size' },
)

const byDate = page(
  `${intro('date')}
${months.map(month).join('\n')}
${footer}`,
  { title: 'Math results, newest first · Chris Dzoba', path: '/by-date/', order: 'newest first', view: 'date' },
)

// The ranked view used to live at /by-size/; send old links home.
const movedHome = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Math results by Chris Dzoba</title>
  <link rel="canonical" href="https://math.dzoba.com/">
  <meta http-equiv="refresh" content="0; url=/">
</head>
<body><p>This list is now at <a href="/">math.dzoba.com</a>.</p></body>
</html>
`

const notFound = page(
  `    <header>
      <h1>No page here</h1>
      <p class="intro">This site is a single list. <a href="/">Go to the list of results</a>.</p>
    </header>`,
  { title: 'Page not found · math.dzoba.com' },
)

fs.rmSync(DIST, { recursive: true, force: true })
fs.mkdirSync(DIST, { recursive: true })
fs.cpSync(path.join(ROOT, 'public'), DIST, { recursive: true })
fs.writeFileSync(path.join(DIST, 'index.html'), home)
fs.mkdirSync(path.join(DIST, 'by-date'), { recursive: true })
fs.writeFileSync(path.join(DIST, 'by-date', 'index.html'), byDate)
fs.mkdirSync(path.join(DIST, 'by-size'), { recursive: true })
fs.writeFileSync(path.join(DIST, 'by-size', 'index.html'), movedHome)
fs.writeFileSync(path.join(DIST, '404.html'), notFound)
console.log(`Built ${results.length} results into dist/ (${counts.big} big, ${counts.medium} medium, ${counts.small} small).`)
