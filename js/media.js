const ERRORS = {
  NotAllowedError: "denied",
  SecurityError: "denied",
  NotFoundError: "missing",
  OverconstrainedError: "missing",
};

// Start a camera or a microphone. The stream goes to the page only.
// Return { stream } or { error }. The error is a key below "media." in the
// language files.
export async function openStream(constraints) {
  try {
    return { stream: await navigator.mediaDevices.getUserMedia(constraints) };
  } catch (error) {
    return { error: ERRORS[error.name] ?? "busy" };
  }
}

export function closeStream(stream) {
  for (const track of stream?.getTracks() ?? []) track.stop();
}

// Tell an iPhone the purpose of the sound. Without this, silent mode also
// stops the test sound.
export function setAudioPurpose(purpose) {
  if (navigator.audioSession) navigator.audioSession.type = purpose;
}
