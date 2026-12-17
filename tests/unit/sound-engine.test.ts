import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  playMicroSound,
  resetSoundEngineForTest,
} from '../../lib/sound-engine';

describe('sound-engine lifecycle', () => {
  const originalWindow = globalThis.window;

  afterEach(() => {
    resetSoundEngineForTest();
    if (originalWindow === undefined) {
      // @ts-expect-error restoring undefined window in headless test env
      delete globalThis.window;
    } else {
      globalThis.window = originalWindow;
    }
  });

  test('gracefully returns false when Web Audio API is unavailable', () => {
    // @ts-expect-error simulating headless / unsupported browser
    delete globalThis.window;
    assert.equal(playMicroSound('tick'), false);
  });

  test('throttles rapid sounds, caps concurrent voices, and disconnects nodes on end', () => {
    let oscDisconnected = 0;
    let gainDisconnected = 0;
    const endedCallbacks: Array<() => void> = [];

    class FakeAudioContext {
      state = 'running';
      currentTime = 0;
      destination = {};
      resume() {
        return Promise.resolve();
      }
      createOscillator() {
        const osc = {
          type: 'sine',
          frequency: {
            setValueAtTime() {},
            exponentialRampToValueAtTime() {},
          },
          onended: null as null | (() => void),
          connect() {},
          start() {},
          stop() {
            endedCallbacks.push(() => {
              if (osc.onended) osc.onended();
            });
          },
          disconnect() {
            oscDisconnected += 1;
          },
        };
        return osc;
      }
      createGain() {
        return {
          gain: {
            setValueAtTime() {},
            exponentialRampToValueAtTime() {},
          },
          connect() {},
          disconnect() {
            gainDisconnected += 1;
          },
        };
      }
    }

    // @ts-expect-error injecting minimal window stub for unit test
    globalThis.window = { AudioContext: FakeAudioContext };

    assert.equal(playMicroSound('tick'), true);
    // Immediate repeat of same kind is throttled
    assert.equal(playMicroSound('tick'), false);

    // Different kinds succeed up to MAX_CONCURRENT_VOICES (4)
    assert.equal(playMicroSound('pop'), true);
    assert.equal(playMicroSound('confirm'), true);
    assert.equal(playMicroSound('toggle'), true);

    // Flush ended handlers and verify node cleanup
    while (endedCallbacks.length > 0) {
      endedCallbacks.shift()?.();
    }
    assert.equal(oscDisconnected, 4);
    assert.equal(gainDisconnected, 4);
  });
});
