# CLAUDE.md — math.dzoba.com

Chris's math results: title, date, and how big each one
is, in two orders: newest first at `/` and biggest first at `/by-size/`.
Static, no dependencies. `npm run build` writes `dist/`; pushing to `main`
deploys it through GitHub Pages (same setup as art.dzoba.com). DNS is a GoDaddy
CNAME `math` -> `dzoba.github.io`; `public/CNAME` holds the custom domain.

## Adding a result

Add an object to `results.json` and run `npm run build`:

```json
{
  "title": "A 9-bit Beckett-Gray code",
  "date": "2026-10-31",
  "size": "big",
  "note": "One short factual line, optional.",
  "links": [{ "label": "Post", "href": "https://dzoba.com/blog/beckett-gray-9" }]
}
```

- `date` is when the result was first found or first reported to someone
  (email, arXiv, Zenodo, OEIS), not the blog post's date. Blog posts are
  scheduled two weeks apart and trail the work.
- When a result is improved (a smaller magic square, more Goldbug numbers),
  add a new entry for the improvement if it is a separate find, or update the
  existing entry's numbers if it is the same work continuing. Keep the date of
  the first find.
- Only link to public things: dzoba.com posts that are already live (not
  future-dated drafts), arXiv, Zenodo, OEIS, public GitHub repos, public
  tables. Never link to or quote private email.
- Only list results that are Chris's (with his agents). Other people's results
  that show up in his email or repos don't go here.

## Sizes

Pick by what the result does, not by how hard it was:

- `big`: settles a question someone published as open (a survey's open
  problem, a named conjecture's case, a prize problem, a question in a paper).
- `medium`: beats a published record or table entry (Brouwer's tables,
  codetables.de, Boyer's records, best-known constructions), or extends the
  largest known example of something.
- `small`: a new example, a short proof that may already be known, a partial
  result, or a negative/exhaustive-search result.

The page sets each title's type size from this field, so the rating is the
design. Keep `big` rare.

## Sources to rescan

Blog posts in `~/Developer/dzobadotcom/src/posts/`, arXiv (author Dzoba),
Zenodo (creator "Dzoba, Chris"), OEIS edits, repos in `~/Developer`, and sent
mail to table maintainers and authors.
