// Tests for /panopticode/go: the rail and the page's sections name each other, and the
// lines where the routes end in the outputs are the lines that the code panels mark.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const page = fs.readFileSync(new URL('../panopticode/go/index.html', import.meta.url), 'utf8');

test('the rail links every section of the scan page, in order', () => {
  const rail = [...page.matchAll(/<a href="#([\w-]+)" data-n=/g)].map((m) => m[1]);
  const steps = [...page.matchAll(/<section class="step" id="([\w-]+)"/g)].map((m) => m[1]);
  assert.deepEqual(rail, steps);
});

test('the marked code lines end where the outputs say the route ends', () => {
  const marked = [...page.matchAll(/<span class="ln ln--\w+"><i>(\d+)<\/i>/g)].map((m) => Number(m[1]));
  // store.go:49 (SQL), server.go:81 (city), server.go:136 (status)
  for (const line of [49, 81, 136]) {
    assert.ok(marked.includes(line), `line ${line} is not marked in the code`);
    assert.match(page, new RegExp(`\\w+\\.go:${line}\\b`));
  }
});
