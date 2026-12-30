// Peel and press sounds, made from noise so there is no audio file to load.
let ctx = null;

/** Browsers only allow sound after a tap or click, so call this from one. Resolves once sound can play. */
export async function unlockSound() {
  if (!window.AudioContext) return;
  ctx ??= new AudioContext();
  if (ctx.state !== 'running') await ctx.resume();
}

/** Plays `sample(t)` for t from 0 to 1 through a high- and a low-pass filter. */
function play(seconds, sample, low, high) {
  if (ctx?.state !== 'running') return;
  const buffer = ctx.createBuffer(1, Math.round(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = sample(i / data.length);
  const source = new AudioBufferSourceNode(ctx, { buffer });
  source
    .connect(new BiquadFilterNode(ctx, { type: 'highpass', frequency: low, Q: 0.5 }))
    .connect(new BiquadFilterNode(ctx, { type: 'lowpass', frequency: high, Q: 0.5 }))
    .connect(ctx.destination);
  source.start();
}

const noise = () => Math.random() * 2 - 1;

/** One quick peel: glue letting go in hundreds of tiny snaps that speed up until the sticker is free. */
export function peelSound() {
  let snap = 0;
  play(
    0.32 + Math.random() * 0.08,
    (t) => {
      if (Math.random() < (500 + 1100 * t) / ctx.sampleRate) snap = 0.4 + 0.6 * Math.random();
      snap *= 0.93;
      const swell = Math.min(1, t / 0.06) * (0.5 + 0.5 * t) * Math.min(1, (1 - t) / 0.1);
      return noise() * (snap + 0.1) * swell * 0.8;
    },
    900,
    6500
  );
}

/** A soft pat as the sticker is pressed back down. */
export function pressSound() {
  play(0.09, (t) => noise() * Math.min(1, t / 0.05) * (1 - t) ** 3 * 0.5, 120, 900);
}
