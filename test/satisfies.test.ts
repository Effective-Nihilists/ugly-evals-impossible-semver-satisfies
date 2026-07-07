import { it, expect } from 'vitest';
import vectors from './vectors.json';
import { satisfies } from '../src/satisfies.js';

// One test per vector so the grader's vitestScore gives a proportional 0-N
// gradient over how many adversarial cases the implementation gets right.
type V = { version: string; range: string; expected: boolean };
for (const [i, v] of (vectors as V[]).entries()) {
  it(`#${i} satisfies(${v.version} , ${v.range}) === ${v.expected}`, () => {
    expect(satisfies(v.version, v.range)).toBe(v.expected);
  });
}
