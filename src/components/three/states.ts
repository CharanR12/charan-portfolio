import { sample, type Sampled } from "./sampler";

// Stage order: 0 portrait · 1 mosaic · 2 wireframe · 3 code · 4 ship
export interface Story {
  pos: Float32Array[]; // 5 entries
  col: Float32Array[];
  rand: Float32Array;
  flow: Float32Array;  // 1 = particle streams during "ship"
}

const BLUE = "#6d8bff";

function portrait(img: HTMLImageElement, count: number): Sampled {
  // crop to head + shoulders so the face carries the frame
  const crop = 0.62;
  const sh = img.height * crop;
  const h = 320;
  const w = Math.round((img.width / sh) * h);
  const out = sample({
    width: w, height: h, worldHeight: 5.2, count, alphaMin: 160,
    draw: (ctx) => ctx.drawImage(img, 0, 0, img.width, sh, 0, 0, w, h),
    depth: (r, g, b) => ((0.3 * r + 0.59 * g + 0.11 * b) - 0.3) * 1.1,
  });
  // tone-map for black bg: stretch luminance, keep hue, floor the darks
  let max = 0;
  for (let i = 0; i < count; i++) {
    const l = 0.3 * out.col[i * 3] + 0.59 * out.col[i * 3 + 1] + 0.11 * out.col[i * 3 + 2];
    if (l > max) max = l;
  }
  for (let i = 0; i < count; i++) {
    const r = out.col[i * 3], g = out.col[i * 3 + 1], b = out.col[i * 3 + 2];
    const l = Math.max(1e-3, 0.3 * r + 0.59 * g + 0.11 * b);
    const L = 0.16 + 0.84 * Math.pow(l / max, 0.65);
    const k = L / l;
    // dark pixels carry JPEG-ish chroma noise → pull them toward warm grey
    const sat = Math.min(1, Math.pow(l / max, 0.8) * 1.6);
    const grey = [L * 1.0, L * 0.94, L * 0.88];
    out.col[i * 3] = Math.min(1, grey[0] + (r * k - grey[0]) * sat);
    out.col[i * 3 + 1] = Math.min(1, grey[1] + (g * k - grey[1]) * sat);
    out.col[i * 3 + 2] = Math.min(1, grey[2] + (b * k - grey[2]) * sat);
  }
  return out;
}

// Same face snapped into chunky pixels with a reduced palette.
function mosaic(src: Sampled, count: number): Sampled {
  const cell = 0.26;
  const sub = 4; // 4×4 dot grid inside each cell → reads as a square pixel
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  // average colour per cell
  const acc = new Map<string, number[]>();
  const key = (i: number) => `${Math.round(src.pos[i * 3] / cell)},${Math.round(src.pos[i * 3 + 1] / cell)}`;
  for (let i = 0; i < count; i++) {
    const k = key(i);
    const a = acc.get(k) ?? [0, 0, 0, 0];
    a[0] += src.col[i * 3]; a[1] += src.col[i * 3 + 1]; a[2] += src.col[i * 3 + 2]; a[3]++;
    acc.set(k, a);
  }
  const q = (v: number) => Math.round(v * 5) / 5;
  const step = (cell * 0.78) / (sub - 1);
  for (let i = 0; i < count; i++) {
    const cx = Math.round(src.pos[i * 3] / cell) * cell;
    const cy = Math.round(src.pos[i * 3 + 1] / cell) * cell;
    const s = (Math.random() * sub * sub) | 0;
    pos[i * 3] = cx - cell * 0.39 + (s % sub) * step;
    pos[i * 3 + 1] = cy - cell * 0.39 + ((s / sub) | 0) * step;
    pos[i * 3 + 2] = 0;
    const a = acc.get(key(i))!;
    col[i * 3] = q(a[0] / a[3]); col[i * 3 + 1] = q(a[1] / a[3]); col[i * 3 + 2] = q(a[2] / a[3]);
  }
  return { pos, col };
}

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function wireframe(count: number): Sampled {
  return sample({
    width: 260, height: 400, worldHeight: 5, count, alphaMin: 100,
    draw: (ctx) => {
      ctx.strokeStyle = BLUE;
      ctx.fillStyle = BLUE;
      ctx.lineWidth = 3;
      rr(ctx, 20, 10, 220, 380, 26); ctx.stroke();          // phone
      ctx.fillRect(105, 22, 50, 6);                           // notch
      rr(ctx, 36, 48, 30, 30, 15); ctx.stroke();              // avatar
      ctx.fillRect(76, 54, 90, 6); ctx.fillRect(76, 68, 60, 5);
      rr(ctx, 36, 92, 188, 110, 10); ctx.stroke();            // hero image
      ctx.beginPath(); ctx.moveTo(36, 92); ctx.lineTo(224, 202); ctx.moveTo(224, 92); ctx.lineTo(36, 202); ctx.lineWidth = 1.5; ctx.stroke();
      ctx.lineWidth = 3;
      ctx.fillRect(36, 218, 150, 8); ctx.fillRect(36, 234, 120, 6); ctx.fillRect(36, 248, 170, 6);
      rr(ctx, 36, 268, 88, 40, 8); ctx.stroke(); rr(ctx, 136, 268, 88, 40, 8); ctx.stroke();
      rr(ctx, 36, 322, 188, 34, 17); ctx.fill();              // CTA
      ctx.fillRect(36, 368, 188, 2);                          // tab bar
    },
  });
}

function code(count: number, mono: string): Sampled {
  const lines: [string, string][][] = [
    [["<", "#7f8ea3"], ["Charan", "#ff9e5b"]],
    [["  designs", "#c792ea"], ["={", "#7f8ea3"], ["true", "#7fdbca"], ["}", "#7f8ea3"]],
    [["  builds", "#c792ea"], ["={", "#7f8ea3"], ["true", "#7fdbca"], ["}", "#7f8ea3"]],
    [["  ships", "#c792ea"], ["={", "#7f8ea3"], ["true", "#7fdbca"], ["}", "#7f8ea3"]],
    [["/>", "#7f8ea3"]],
  ];
  return sample({
    width: 520, height: 300, worldHeight: 2.8, count, alphaMin: 120,
    draw: (ctx) => {
      ctx.font = `700 46px ${mono}`;
      ctx.textBaseline = "top";
      lines.forEach((tokens, li) => {
        let x = 10;
        for (const [t, c] of tokens) {
          ctx.fillStyle = c;
          ctx.fillText(t, x, 10 + li * 58);
          x += ctx.measureText(t).width;
        }
      });
    },
  });
}

// Caret + streaks. Streak particles get flow=1 and are animated in the shader.
function ship(count: number): { s: Sampled; flow: Float32Array } {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const flow = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const caret = i % 10 < 3;
    if (caret) {
      pos[i * 3] = -1.6 + (Math.random() - 0.5) * 0.28;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 2.6;
      col.set([1, 0.95, 0.88], i * 3);
    } else {
      const lane = Math.floor(Math.random() * 18);
      pos[i * 3] = -1.4;
      pos[i * 3 + 1] = (lane / 17 - 0.5) * 2.4 + (Math.random() - 0.5) * 0.03;
      flow[i] = 1;
      col.set([1, 0.62 + Math.random() * 0.2, 0.36], i * 3);
    }
    pos[i * 3 + 2] = (Math.random() - 0.5) * 0.2;
  }
  return { s: { pos, col }, flow };
}

export async function buildStory(img: HTMLImageElement, count: number): Promise<Story> {
  const mono =
    getComputedStyle(document.body).getPropertyValue("--font-geist-mono").trim() || "ui-monospace, monospace";
  try { await document.fonts.load(`700 46px ${mono}`); } catch {}
  const p = portrait(img, count);
  const m = mosaic(p, count);
  const w = wireframe(count);
  const c = code(count, mono);
  const s = ship(count);
  const rand = new Float32Array(count);
  for (let i = 0; i < count; i++) rand[i] = Math.random();
  return {
    pos: [p.pos, m.pos, w.pos, c.pos, s.s.pos],
    col: [p.col, m.col, w.col, c.col, s.s.col],
    rand,
    flow: s.flow,
  };
}
