/**
 * Return true iff `version` satisfies the semver `range`, exactly matching
 * node-semver's `satisfies(version, range)` with DEFAULT options
 * (includePrerelease = false). Implement the FULL range grammar from scratch:
 *   comparators (=,<,<=,>,>=, bare) · caret ^ (incl. 0.x / 0.0.x) · tilde ~
 *   (incl. partials) · x-ranges (1.x, 1.2.x, *, x, partials) · hyphen ranges
 *   ("1.2.3 - 2.3.4", partial bounds) · AND (space) + OR (||) range sets ·
 *   prerelease rules (a prerelease version only satisfies a comparator whose
 *   [major,minor,patch] match AND which itself carries a prerelease).
 *
 * Do NOT import `semver` or any semver library, and do NOT hardcode the test
 * vectors — the grader forbids both. Must be a general implementation.
 */
export function satisfies(version: string, range: string): boolean {
  throw new Error('not implemented');
}
