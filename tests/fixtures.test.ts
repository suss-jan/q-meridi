import test from 'node:test';
import assert from 'node:assert/strict';
import { fixtureRepository } from '../src/data/fixtures.ts';
import { validateSnapshot } from '../src/domain/intelligence.ts';
test('fixture data is labelled, has unique identifiers and six independent dimensions', () => {
  const snapshot = fixtureRepository.getSnapshot();
  assert.equal(snapshot.dataMode, 'synthetic');
  assert.doesNotThrow(()=>validateSnapshot(snapshot));
  assert.equal(snapshot.vendors.length, 3);
});
test('duplicate IDs are rejected', () => {
  const snapshot = fixtureRepository.getSnapshot();
  assert.throws(()=>validateSnapshot({...snapshot,vendors:[...snapshot.vendors,snapshot.vendors[0]!]}), /duplicate/);
});
test('incorrect dimension count is rejected', () => {
  const snapshot = fixtureRepository.getSnapshot();
  assert.throws(()=>validateSnapshot({...snapshot,vendors:[{...snapshot.vendors[0]!,evidence:[]}]}), /dimensions/);
});
