import test from 'node:test';
import assert from 'node:assert/strict';
import { externalDestination } from '../src/lib/external-link.ts';

test('reads the destination of a rewritten email link from the query string', () => {
  const target = 'https://staging.example.com/verify?token=TEST_ONLY&user=1';
  assert.equal(externalDestination(`?u=${encodeURIComponent(target)}`), target);
});

test('refuses missing, malformed and non-web destinations', () => {
  for (const search of ['', '?u=', '?u=not-a-url', `?u=${encodeURIComponent('javascript:alert(1)')}`, '?u=myapp%3A%2F%2Fverify']) {
    assert.equal(externalDestination(search), '', search);
  }
});
