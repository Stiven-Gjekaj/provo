import { h } from "../js/dom.js";
import { closeStream, openStream } from "../js/media.js";

export default {
  id: "cameras",
  supported: (device) => device.media,

  start(area, { t }) {
    let stopped = false;
    let stream = null;
    // Each start has a number. A slow camera must not replace a newer one.
    let turn = 0;

    async function open(deviceId) {
      turn += 1;
      const mine = turn;
      // Many phones can use only one camera at a time.
      closeStream(stream);
      stream = null;
      video.srcObject = null;
      button.disabled = true;
      status.textContent = t("media.wait");
      const result = await openStream({ video: deviceId ? { deviceId: { exact: deviceId } } : true });
      if (stopped || mine !== turn) return closeStream(result.stream);
      button.disabled = false;
      if (result.error) {
        status.textContent = t(`media.${result.error}`);
        video.hidden = true;
        return;
      }
      stream = result.stream;
      button.hidden = true;
      status.textContent = "";
      video.hidden = false;
      video.srcObject = stream;
      video.play().catch(() => {});
      const current = stream.getVideoTracks()[0].getSettings().deviceId;
      await showCameras(current, mine);
    }

    // The browser gives the names only after the permission.
    async function showCameras(current, mine) {
      const devices = await navigator.mediaDevices.enumerateDevices();
      if (stopped || mine !== turn) return;
      const cameras = devices.filter(({ kind }) => kind === "videoinput");
      list.replaceChildren(
        ...cameras.map(({ deviceId, label }, i) =>
          h(
            "button",
            { "aria-pressed": String(deviceId === current), onclick: () => choose(deviceId, i) },
            label || t("tests.cameras.camera", { n: i + 1 }),
          ),
        ),
      );
    }

    function choose(deviceId, index) {
      [...list.children].forEach((item, i) => item.setAttribute("aria-pressed", String(i === index)));
      open(deviceId);
    }

    const button = h("button", { class: "action", onclick: () => open() }, t("tests.cameras.start"));
    const list = h("div", { class: "row" });
    const video = h("video", {
      class: "camera",
      playsinline: true,
      muted: true,
      hidden: true,
      "aria-label": t("tests.cameras.picture"),
    });
    video.muted = true;
    const status = h("p", { role: "status" });
    area.append(button, list, video, status);
    return () => {
      stopped = true;
      closeStream(stream);
      video.srcObject = null;
    };
  },
};
