# Coverage of the sweep (2026-12-18)

Every source item that was checked, and where it went: a row on the page, or the
reason it is not one. Rescan these sources when adding results; anything new that
is not in this file has not been looked at yet.

## dzoba.com blog posts (`~/Developer/dzobadotcom/src/posts/`)

Posts before 2026-09 are software and art, with no math results.

| post | row or reason |
|---|---|
| 2026-10-22 venn-diagrams-23-curves | 17/19-curve row and 23-curve row |
| 2026-10-23 constant-weight-codes | Brouwer constant-weight codes; quantum codes |
| 2026-10-24 minimum-venn-diagram-8 | 8-Venn with 37 crossings |
| 2026-10-25 seven-venn-diagrams-56 | exactly 56 simple symmetric 7-Venns |
| 2026-10-26 covering-arrays | seven covering arrays |
| 2026-10-27 venn-diagram-9-curves-73 | 9-Venn with 73 crossings |
| 2026-10-28 opencv-median-filter | left off: engineering (the network is Dobbelaere's) |
| 2026-10-29 monotone-venn-diagrams | monotone-if-no-local-minimum proof |
| 2026-10-30 layered-venn-diagrams-brunnian | no Brunnian link among 370,888 layered 11-Venns |
| 2026-10-31 costas-arrays | Costas arrays 32 and 33 |
| 2026-11-01 what-didnt-work | four open problems that didn't give |
| 2026-11-02 bremner-magic-squares-genus-3 | Bremner's degree-8 family |
| 2026-11-04 beckett-gray-9 | cyclic 9-bit Beckett-Gray codes |
| 2026-12-15 flexagon-lab | flexagon designs |
| 2026-12-29 goldbug-numbers (scheduled) | Goldbug row; not linked until live |
| 2027-01-12 magic-squares-of-powers (scheduled) | 12×12/20×20 row; not linked until live |
| everything else (software, art, essays) | not math |

## arXiv (author Dzoba)

| paper | row |
|---|---|
| 2609.26546 Simple symmetric Venn diagrams with 17, 19 (and 23) curves | 17/19 and 23 rows |
| 2610.24025 Constant-weight codes and two quantum codes | Brouwer and quantum rows |
| 2610.24758 Optimal single-track Gray codes | single-track row |
| submit/8432784 (26 Nov), submit/8544019 and submit/8544031 (17 Dec) | under moderation, not public; check again when announced |

## Zenodo (creator "Dzoba, Chris")

| record | row |
|---|---|
| 10.5281/zenodo.22885649 Venn 17/19 | 17/19 row |
| 23464443 minimum 8-Venn | 8-Venn row |
| 23936430 9-bit Beckett-Gray | Beckett-Gray row |
| photovoltaics record by a different Dzoba | not Chris |

## OEIS

| entry | row |
|---|---|
| A306746 Goldbug numbers (Chris's comments, revision of 8 Dec) | Goldbug row |

## Repos in `~/Developer/mathematics`

| folder | row or reason |
|---|---|
| venn, min-venn-8 | Venn rows |
| beckett-gray-9 | Beckett-Gray row |
| costas-32-33 | Costas row |
| single-track-gray-23 | single-track row |
| quantum-codes | quantum row |
| boyer-magic-squares | Bremner row; 3×3 partial theorems; quadratic fields; search to 10^20; 5×5 bimagic; 6×6 add-mult; Picard rank 426 held back (contradicts Auel–Singer, unchecked by a person, unsent) |
| qc | p-adic tooling behind the Bremner row; no separate result |
| erdos-gyarfas | left off: a feasibility scan of a published census |
| mols10, kobon, no-three-in-line, skew-hadamard, aperiodic-polyomino | no finding (searches found nothing new) |
| conway-99-graph | left off: one sector 98% excluded by a single implementation, not closed |
| type-ii-72-code | no finding; still open |
| krenn-gu-ghz-graphs | the claimed proof is someone else's |
| mega-paper | write-up of rows already listed |
| utility-problems, paid-problems-2026-10, next-problem-2026-10/11, related-problems-2026-10, physics-search-2026-10, tools-survey-2026-10, hardware-research, grants, evolve | problem scouting and tooling, no results |

## Other repos in `~/Developer`

| repo | row or reason |
|---|---|
| venn17, venn-diagram, venn-inspector | Venn rows; inspector is a viewer |
| beckett-gray-codes | Beckett-Gray row |
| goldbug | Goldbug row |
| magic-squares | 12×12/20×20 and 11×11/18×18 rows |
| pegg-math | gaussian-aliquot: Gaussian amicable pairs; consecutive-squares: tiling to n = 44; fermat-catalan: the x^7 + 2y^2 = z^3 row (its Gaussian (3,7,2) example C1 is the same three numbers, so one row); golomb: Golomb row; big-pizza: no finding |
| hexaflexagon | flexagon row |
| heesch | no finding |
| quantum-tcount | held back: says a published VarTODD figure is wrong; unchecked by a person, not sent |
| msq-ext | other people's repos |
| lava-impl-codes-polar, mathlab | tooling |

## Sent mail to table keepers and authors

Each result announced by email maps to a row above. Results found only in mail
(no post or paper yet): Golomb ruler, Gaussian amicable pairs, squares tiling,
Fermat solution, 11×11/18×18 squares. Engineering PRs (OpenCV #30429, SageMath
#43055) are not math results.

## Outside work credited on the page

- Quantum codes: Michel de Messieres found the same two parameters independently
  and deposited them on Zenodo (record 23303035) on 2026-10-11, a few hours
  before Chris's first email to Grassl.

## Cross-check by claim (2026-12-18)

A grep over every project note (`mathematics`, `pegg-math`, `goldbug`,
`magic-squares`, `hexaflexagon`, `heesch`, `quantum-tcount`, `venn17`,
`beckett-gray-codes`) for "new record", "beats the table", "first known",
"previously unknown", "new lower/upper bound" and "best known" turned up nothing
beyond the rows above. Every hit was one of:

- a row already listed;
- a plan or target, such as the 28×28 fifth-power square that the 20×20 and
  18×18 later beat;
- someone else's prior work quoted from the literature;
- an internal step inside a search, such as the three pruning witnesses in
  `magic-squares/drafts/rank20_common_value.md`.

Per folder: 37 folders searched, 12 with hits. The hits in boyer-magic-squares,
min-venn-8, quantum-codes, pegg-math and magic-squares are rows already on the
page. grants and paid-problems-2026-10 summarise those same rows for grant
applications. mols10 and related-problems-2026-10 state targets ("a pack of 8
would be a new record") or quote published papers. next-problem-2026-10 and
quantum-tcount quote other people's papers. utility-problems is a hypothetical.
The other 25 folders have no such claim.

Full-folder check of the three projects first read from status files:
- conway-99-graph: 3,968 files. Every one of its 29 `.result` run outputs
  reports `matrices 0`, so no graph was found.
- type-ii-72-code: 33 files, all plans and literature notes, with no run
  output.
- krenn-gu-ghz-graphs: 74 files, all plans and literature notes, with no run
  output.

Second search, with different wording ("this settles", "this resolves", "this
answers", "answers the open question", "disproves", "counterexample to",
"first ever"), across the same notes. Every hit falls into one group:
- rows already on the page (Venn 17/19/23, 8-Venn, 56 seven-Venns);
- internal steps of the magic-square work. The Auel–Singer Remark A.2 answer
  is part of the curve classification in the partial-theorems row.
- other people's work:
  - the skew-Hadamard "settles" lines (539, order 18, order 3732) come from a
    third-party repo saved under `skew-hadamard/sources/kumar/`;
  - the Carathéodory, Jacobian and periodic-tiling counterexamples are quoted
    from reports on others' results;
- targets, referee instructions, or plans.
