import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';
import {
  playMicroSound,
  resetSoundEngineForTest,
} from '../../lib/sound-engine';

const originalDateNow = Date.now;
let clockOffsetMs = 0;

describe('sound-engine lifecycle', () => {
  const originalWindow = globalThis.window;

  afterEach(() => {
    resetSoundEngineForTest();
    Date.now = originalDateNow;
    clockOffsetMs = 0;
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

  test('suspended AudioContext never leaks voices and plays once running', () => {
    let resumeCalls = 0;
    const kinds = ['tick', 'pop', 'confirm', 'toggle'] as const;

    class SuspendedAudioContext {
      static instance: SuspendedAudioContext | null = null;
      state = 'suspended';
      currentTime = 0;
      destination = {};
      constructor() {
        SuspendedAudioContext.instance = this;
      }
      resume() {
        resumeCalls += 1;
        return Promise.reject(new Error('autoplay blocked'));
      }
      createOscillator() {
        return {
          type: 'sine',
          frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
          onended: null as null | (() => void),
          connect() {},
          start() {},
          stop() {},
          disconnect() {},
        };
      }
      createGain() {
        return {
          gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
          connect() {},
          disconnect() {},
        };
      }
    }

    // @ts-expect-error injecting minimal window stub for unit test
    globalThis.window = { AudioContext: SuspendedAudioContext };

    for (let round = 0; round < 3; round += 1) {
      for (const kind of kinds) {
        resetThrottleOnly();
        assert.equal(playMicroSound(kind), false);
      }
    }
    assert.ok(resumeCalls > 0);

    // Context becomes running: audio must work, proving no voices leaked
    if (!SuspendedAudioContext.instance) {
      throw new Error('Expected SuspendedAudioContext instance');
    }
    SuspendedAudioContext.instance.state = 'running';
    resetThrottleOnly();
    assert.equal(playMicroSound('tick'), true);
  });

  test('node creation failure does not corrupt the voice count', () => {
    let failNext = false;
    const endedCallbacks: Array<() => void> = [];

    class FlakyAudioContext {
      state = 'running';
      currentTime = 0;
      destination = {};
      resume() {
        return Promise.resolve();
      }
      createOscillator() {
        if (failNext) {
          failNext = false;
          throw new Error('node allocation failed');
        }
        const osc = {
          type: 'sine',
          frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
          onended: null as null | (() => void),
          connect() {},
          start() {},
          stop() {
            endedCallbacks.push(() => osc.onended?.());
          },
          disconnect() {},
        };
        return osc;
      }
      createGain() {
        return {
          gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
          connect() {},
          disconnect() {},
        };
      }
    }

    // @ts-expect-error injecting minimal window stub for unit test
    globalThis.window = { AudioContext: FlakyAudioContext };

    // One live voice, then a failed allocation must not release it
    assert.equal(playMicroSound('pop'), true);
    failNext = true;
    assert.equal(playMicroSound('tick'), false);

    assert.equal(playMicroSound('confirm'), true);
    assert.equal(playMicroSound('toggle'), true);
    resetThrottleOnly();
    assert.equal(playMicroSound('tick'), true);
    resetThrottleOnly();
    // Four voices are live, so a fifth stays capped
    assert.equal(playMicroSound('pop'), false);
    assert.equal(endedCallbacks.length, 4);
  });

  test('reset clears the cached AudioContext', () => {
    let constructed = 0;
    class CountingAudioContext {
      state = 'running';
      currentTime = 0;
      destination = {};
      constructor() {
        constructed += 1;
      }
      resume() {
        return Promise.resolve();
      }
      createOscillator() {
        return {
          type: 'sine',
          frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
          onended: null as null | (() => void),
          connect() {},
          start() {},
          stop() {},
          disconnect() {},
        };
      }
      createGain() {
        return {
          gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
          connect() {},
          disconnect() {},
        };
      }
    }

    // @ts-expect-error injecting minimal window stub for unit test
    globalThis.window = { AudioContext: CountingAudioContext };

    assert.equal(playMicroSound('tick'), true);
    resetSoundEngineForTest();
    assert.equal(playMicroSound('tick'), true);
    assert.equal(constructed, 2);
  });
});

// Advances the clock past per-kind throttling without touching voice
// accounting, so tests can observe whether voices leaked.
function resetThrottleOnly() {
  clockOffsetMs += 1000;
  Date.now = () => originalDateNow() + clockOffsetMs;
}
