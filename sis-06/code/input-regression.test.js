
import test from 'node:test';
import assert from 'node:assert/strict';

test('F7: hexadecimal input must be rejected by the UI', async () => {
  let submitHandler;

  const elements = {
    'seat-form': {
      addEventListener(type, handler) {
        if (type === 'submit') submitHandler = handler;
      }
    },
    requested: { value: '0x2' },
    remaining: { value: '10' },
    'event-open': { value: 'true' },
    result: { className: '' },
    status: { textContent: '' },
    reason: { textContent: '' },
    message: { textContent: '' },
    'remaining-display': { textContent: '' }
  };

  const previousDocument = globalThis.document;

  globalThis.document = {
    getElementById(id) {
      return elements[id];
    }
  };

  try {
    await import('./app.js?f7-regression');

    submitHandler({
      preventDefault() {}
    });

    assert.equal(
      elements.reason.textContent,
      'Reason Code: invalid_request'
    );

    assert.equal(
      elements.status.textContent,
      'UNAVAILABLE'
    );
  } finally {
    if (previousDocument === undefined) {
      delete globalThis.document;
    } else {
      globalThis.document = previousDocument;
    }
  }
});
