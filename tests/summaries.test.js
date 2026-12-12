// Checks the weekly summaries are well formed, so a typo can't break the Week tab.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SUMMARIES } from '../summaries.js';

test('summaries: dated, newest first, no repeated weeks', () => {
  assert.ok(SUMMARIES.length > 0);
  const weeks = SUMMARIES.map(w => w.week);
  for (const d of weeks) assert.match(d, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual([...weeks].sort().reverse(), weeks);
  assert.equal(new Set(weeks).size, weeks.length);
});

test('summaries: every section has a title and text items', () => {
  for (const w of SUMMARIES) {
    assert.ok(w.reviewed, `${w.week}: reviewed`);
    assert.ok(w.sections.length > 0, `${w.week}: sections`);
    for (const s of w.sections) {
      assert.ok(s.title, `${w.week}: section title`);
      for (const it of s.items) {
        const ok = typeof it === 'string' ? it.length > 0
          : Array.isArray(it) && it.length === 2 && it.every(x => typeof x === 'string' && x.length > 0);
        assert.ok(ok, `${w.week} / ${s.title}: bad item ${JSON.stringify(it)}`);
      }
    }
  }
});
