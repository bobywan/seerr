import { parseExternalSearchSites } from '@server/utils/externalSearchSites';
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

describe('parseExternalSearchSites', () => {
  it('returns the default sites when the variable is unset', () => {
    assert.deepEqual(
      parseExternalSearchSites().map((site) => site.name),
      ['Loadix', 'Movix']
    );
  });

  it('parses entries and keeps "=" inside the url', () => {
    assert.deepEqual(
      parseExternalSearchSites(
        ' A = https://a.cc/s?q={query} ;B=http://b.io/{query};'
      ),
      [
        { name: 'A', url: 'https://a.cc/s?q={query}' },
        { name: 'B', url: 'http://b.io/{query}' },
      ]
    );
  });

  it('drops entries without a name or with a non-http url', () => {
    assert.deepEqual(
      parseExternalSearchSites(
        'X=javascript:alert(1);=https://a.cc;Bad;https://d.cc/{query};C=https://c.cc/{query}'
      ),
      [{ name: 'C', url: 'https://c.cc/{query}' }]
    );
  });
});
