# CLAUDE.md — math.dzoba.com

Chris's math results: title, date, and how big each one
is, in two orders: largest first at `/` (by size, then `rank`) and newest
first at `/by-date/`. `/by-size/` redirects to `/`.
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
  "rank": 6,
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
  future-dated drafts), arXiv, alphaXiv, Zenodo, OEIS, public GitHub repos, public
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

`rank` orders the largest-first view within each size: 1 is the largest
result overall, and no two results share a rank. Inserting a result means
renumbering the ones below it. Sizes and ranks were last reviewed on 2026-12-18
by GPT-6.3 Astra (via Codex), checked against the sources before applying.

## What was left off on purpose (2026-12-18)

- Picard rank 426 of the nine-square surface and the VarTODD T-count finding:
  both say a published paper is wrong and neither has been checked by a person
  or sent to the authors. Add them after that happens.
- Not new math: OpenCV median PR, SageMath PR, qLDPC (known code triple),
  median networks for 5/7/9 (in Smith 1996), the Erdős–Gyárfás census scan.
- No finding to state: MOLS(10), Kobon, no-three-in-line, skew-Hadamard,
  polyomino census, 29-Venn, Heesch, big pizza. Rule 30 partials: source gone.
- Other people's work: Stan Wagon's power-sum counterexample, the 6x6 cubes
  enigma, third-party repos under msq-ext.

## Sources to rescan

Blog posts in `~/Developer/dzobadotcom/src/posts/`, arXiv and alphaXiv (author Dzoba),
Zenodo (creator "Dzoba, Chris"), OEIS edits, repos in `~/Developer`, and sent
mail to table maintainers and authors.
