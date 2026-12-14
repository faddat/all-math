# all-math — ranked open math problems

Browse **85,000+ unsolved mathematics problems ranked by difficulty** — easiest first, so you can work the low-hanging fruit.

**Live site:** https://faddat.github.io/all-math/

## What this is

A GitHub Pages UI over the [`faddat/all-the-math`](https://github.com/faddat/all-the-math) dataset:
one global difficulty scale (1–100) across every source, no grouping by type. The shipped slice
contains the easiest 6,000 problems plus all prize/bounty-tagged and frontier-tier entries, each
with statement text, tier badge, Lean-formalization flag, and source link.

| Tier | Range | Meaning |
|---|---|---|
| 🟢 warmup | 1–19 | textbook-level warmups |
| 🟢 easy | 20–39 | empirical/computational conjectures (most OEIS) |
| 🟡 moderate | 40–59 | advanced but attackable (UM L3–L4, MO/SE, arXiv) |
| 🟠 research | 60–79 | curated research-open problems |
| 🔴 frontier | 80–100 | Millennium/Hilbert/Smale class |

## Features

- Global difficulty ordering (ascending = attack order)
- Search across titles + statements
- Filters: tier, Lean-formalized (machine-checkable proofs!), prize/bounty
- KaTeX rendering of statements
- Click any problem for the full statement and source link

## Data pipeline

`all-the-math` aggregates: 48k Lean statements · catalog (3.9k) · Wikipedia/OPG/Erdős extras (801) ·
long-tail pools (36k+: OEIS conjectures, UnsolvedMath, arXiv conjectures, Open Problems Data) ·
MathOverflow dump (35.6k strict + 10.7k widened) · multi-agent curated harvests — all deduplicated,
status-checked (unsolved only), and difficulty-calibrated.

Regenerate the shipped slice from the data repo:
`data/difficulty.json` + `data/low_hanging_fruit.json` → `data/problems.json` (see repo scripts).
