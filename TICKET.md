# Implement semver `satisfies(version, range)` from scratch

Implement `satisfies(version, range)` in `src/satisfies.ts` so it exactly matches
**node-semver**'s `satisfies(version, range)` with default options
(`includePrerelease = false`).

You must implement the full range grammar yourself:
- comparators `=, <, <=, >, >=` and bare versions
- caret `^` — including the `0.x` and `0.0.x` special cases
- tilde `~` — including partials (`~1`, `~1.2`)
- x-ranges: `1.x`, `1.2.x`, `*`, `x`, and partial versions (`1`, `1.2`)
- hyphen ranges: `1.2.3 - 2.3.4` (including partial bounds)
- range sets: comparators joined by spaces (AND) and `||` (OR)
- **prerelease rules**: a version with a prerelease tag (e.g. `1.2.3-alpha.1`)
  only satisfies a comparator whose `[major,minor,patch]` match AND which itself
  carries a prerelease — this is the subtle part.

## Rules
- **Do NOT** import the `semver` package (or any semver library) — forbidden.
- **Do NOT** hardcode the test vectors — it must be a general implementation.
- `test/satisfies.test.ts` runs 180 adversarial `(version, range)` vectors
  (`test/vectors.json`). Your score is the fraction you get right, so partial
  implementations earn partial credit — get as many as you can.
- `tsc --noEmit` must stay clean.
