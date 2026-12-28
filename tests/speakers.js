import { h } from "../js/dom.js";
import { setAudioPurpose } from "../js/media.js";

// Low, middle, and high tones. A damaged speaker can lose only some of them.
const TONES = [220, 440, 880, 1760];
const LENGTH = 0.45;

const SIDES = [
  ["left", -1],
  ["right", 1],
  ["both", 0],
];

export default {
  id: "speakers",
  supported: (device) => device.audio,

  start(area, { t }) {
    let context = null;

    const stop = () => {
      context?.close();
      context = null;
    };

    function play(side) {
      stop();
      setAudioPurpose("playback");
      context = new AudioContext();
      const volume = context.createGain();
      const pan = context.createStereoPanner();
      pan.pan.value = side;
      volume.gain.value = 0;
      volume.connect(pan).connect(context.destination);
      TONES.forEach((frequency, i) => {
        const begin = context.currentTime + 0.1 + i * LENGTH;
        const tone = context.createOscillator();
        tone.frequency.value = frequency;
        tone.connect(volume);
        tone.start(begin);
        tone.stop(begin + LENGTH);
        // Increase and decrease the volume slowly, so the test makes no click.
        volume.gain.setValueAtTime(0, begin);
        volume.gain.linearRampToValueAtTime(0.5, begin + 0.03);
        volume.gain.setValueAtTime(0.5, begin + LENGTH - 0.06);
        volume.gain.linearRampToValueAtTime(0, begin + LENGTH - 0.02);
      });
      context.resume();
    }

    area.append(
      h("div", { class: "row" }, SIDES.map(([name, side]) =>
        h("button", { class: "action", onclick: () => play(side) }, t(`tests.speakers.${name}`)),
      )),
    );
    return () => {
      stop();
      setAudioPurpose("auto");
    };
  },
};
