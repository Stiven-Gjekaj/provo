// Change sound samples into a level from 0 to 1.
// -60 dB gives 0. -10 dB gives 1.
export function soundLevel(samples) {
  let sum = 0;
  for (const sample of samples) sum += sample * sample;
  const decibels = 10 * Math.log10(sum / samples.length || 1e-12);
  return Math.min(1, Math.max(0, (decibels + 60) / 50));
}
