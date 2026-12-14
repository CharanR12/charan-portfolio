// Draw anything to an offscreen canvas, then turn its visible pixels into
// particle targets (position + colour). Every story state uses this.

export interface Sampled {
  pos: Float32Array; // xyz, world units, centred
  col: Float32Array; // rgb 0..1
}

interface Opts {
  width: number;          // canvas px
  height: number;         // canvas px
  worldHeight: number;    // how tall the result is in world units
  count: number;
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
  alphaMin?: number;      // 0..255 threshold
  depth?: (r: number, g: number, b: number) => number; // z from colour
  jitter?: number;        // world-unit jitter
}

export function sample(o: Opts): Sampled {
  const c = document.createElement("canvas");
  c.width = o.width;
  c.height = o.height;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  o.draw(ctx, o.width, o.height);
  const data = ctx.getImageData(0, 0, o.width, o.height).data;

  const candidates: number[] = [];
  const min = o.alphaMin ?? 128;
  for (let i = 0; i < o.width * o.height; i++) if (data[i * 4 + 3] >= min) candidates.push(i);

  const pos = new Float32Array(o.count * 3);
  const col = new Float32Array(o.count * 3);
  const scale = o.worldHeight / o.height;
  const jit = o.jitter ?? scale * 0.9;
  if (!candidates.length) return { pos, col };

  for (let n = 0; n < o.count; n++) {
    const idx = candidates[(Math.random() * candidates.length) | 0];
    const px = idx % o.width;
    const py = (idx / o.width) | 0;
    const r = data[idx * 4] / 255, g = data[idx * 4 + 1] / 255, b = data[idx * 4 + 2] / 255;
    pos[n * 3] = (px - o.width / 2) * scale + (Math.random() - 0.5) * jit;
    pos[n * 3 + 1] = -(py - o.height / 2) * scale + (Math.random() - 0.5) * jit;
    pos[n * 3 + 2] = o.depth ? o.depth(r, g, b) : (Math.random() - 0.5) * 0.04;
    col[n * 3] = r; col[n * 3 + 1] = g; col[n * 3 + 2] = b;
  }
  return { pos, col };
}

export function loadImage(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}
