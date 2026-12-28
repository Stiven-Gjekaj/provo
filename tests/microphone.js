import { h } from "../js/dom.js";
import { soundLevel } from "../js/level.js";
import { closeStream, openStream, setAudioPurpose } from "../js/media.js";

// A voice near the device gives more than this level.
const VOICE = 0.4;

export default {
  id: "microphone",
  supported: (device) => device.media && device.audio,

  start(area, { t }) {
    let stopped = false;
    let context = null;
    let stream = null;
    let frame = 0;

    async function run() {
      button.disabled = true;
      status.textContent = t("media.wait");
      setAudioPurpose("play-and-record");
      context ??= new AudioContext();
      const result = await openStream({
        // Get the sound without changes.
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      if (stopped) return closeStream(result.stream);
      if (result.error) {
        button.disabled = false;
        status.textContent = t(`media.${result.error}`);
        return;
      }
      stream = result.stream;
      button.hidden = true;
      meter.hidden = false;
      status.textContent = t("tests.microphone.quiet");
      context.resume();
      // The sound goes to the analyser only. Nothing records it or plays it.
      const analyser = context.createAnalyser();
      context.createMediaStreamSource(stream).connect(analyser);
      const samples = new Float32Array(analyser.fftSize);
      let heard = false;
      const read = () => {
        analyser.getFloatTimeDomainData(samples);
        const level = soundLevel(samples);
        bar.style.transform = `scaleX(${level})`;
        if (!heard && level > VOICE) {
          heard = true;
          status.textContent = t("tests.microphone.heard");
        }
        frame = requestAnimationFrame(read);
      };
      read();
    }

    const button = h("button", { class: "action", onclick: run }, t("tests.microphone.start"));
    const bar = h("div");
    const meter = h("div", { class: "meter", role: "img", "aria-label": t("tests.microphone.level"), hidden: true }, bar);
    const status = h("p", { role: "status" });
    area.append(button, meter, status);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      closeStream(stream);
      context?.close();
      setAudioPurpose("auto");
    };
  },
};
