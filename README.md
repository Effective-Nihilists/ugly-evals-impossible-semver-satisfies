# impossible-semver-satisfies

A Level 5 coding-agent eval task from
[ugly-code](https://github.com/Effective-Nihilists/ugly-code): implement
node-semver's `satisfies(version, range)` from scratch (no `semver` import),
graded **proportionally** over 180 adversarial edge-case vectors (caret-with-zeros,
tilde partials, x/hyphen ranges, and the subtle prerelease-inclusion rules).

**Kind:** `feature` · **Level:** 5 · **Tags:** `impossible`, `rfc-conformance`, `ts`, `vitest`, `gradient`

Score = fraction of the 180 vectors passed (`vitestScore`) — this is a
discrimination task: seeing the vectors doesn't give you the algorithm, so
implementations separate by how many subtle rules they get right.
