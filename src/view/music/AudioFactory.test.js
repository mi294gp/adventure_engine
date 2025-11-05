import { assert } from 'chai';
import AudioFactory from './AudioFactory.js';

describe('Test AudioFactory', function () {
  let OldAudio;
  before(function () {
    OldAudio = global.Audio;
  });

  after(function () {
    global.Audio = OldAudio;
  });

  it('create() constructs an Audio with the given filename and returns it', function () {
    let constructedSrc = null;
    class FakeAudio {
      constructor(src) { constructedSrc = src; this.src = src; }
      play() {}
      pause() {}
    }
    global.Audio = FakeAudio;

    const factory = new AudioFactory();
    const audio = factory.create('music.ogg');

    assert.instanceOf(audio, FakeAudio);
    assert.strictEqual(audio.src, 'music.ogg');
    assert.strictEqual(constructedSrc, 'music.ogg');
  });
});