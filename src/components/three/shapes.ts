// Point targets for each story stage. All arrays have the same length.
export function buildShapes(count: number) {
  const cloud = new Float32Array(count * 3);
  const grid = new Float32Array(count * 3);
  const sphere = new Float32Array(count * 3);
  const torus = new Float32Array(count * 3);
  const rand = new Float32Array(count);

  // 0 — "idea": soft gaussian-ish nebula
  for (let i = 0; i < count; i++) {
    const r = Math.pow(Math.random(), 0.6) * 3.2;
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(2 * Math.random() - 1);
    cloud[i * 3] = r * Math.sin(p) * Math.cos(t) * 1.5;
    cloud[i * 3 + 1] = r * Math.sin(p) * Math.sin(t) * 0.8;
    cloud[i * 3 + 2] = r * Math.cos(p) * 0.9;
    rand[i] = Math.random();
  }

  // 1 — "wireframe": points sitting on the lines of a tilted grid
  const lines = 14;
  const size = 6.5;
  for (let i = 0; i < count; i++) {
    const line = Math.floor(Math.random() * lines);
    const along = (Math.random() - 0.5) * size;
    const across = (line / (lines - 1) - 0.5) * size;
    const vertical = i % 2 === 0;
    const x = vertical ? across : along;
    const y = vertical ? along : across;
    grid[i * 3] = x;
    grid[i * 3 + 1] = y * 0.55;
    grid[i * 3 + 2] = -y * 0.6;
  }

  // 2 — "built": fibonacci sphere (solid form)
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const rr = Math.sqrt(1 - y * y);
    const th = golden * i;
    const R = 2.1;
    sphere[i * 3] = Math.cos(th) * rr * R;
    sphere[i * 3 + 1] = y * R;
    sphere[i * 3 + 2] = Math.sin(th) * rr * R;
  }

  // 3 — "running": torus knot (system in motion)
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    const p = 2, q = 3;
    const r = 1.4 + 0.5 * Math.cos(q * t);
    const cx = r * Math.cos(p * t);
    const cy = r * Math.sin(p * t);
    const cz = 0.5 * Math.sin(q * t);
    const a = Math.random() * Math.PI * 2;
    const tube = 0.22 * Math.sqrt(Math.random());
    torus[i * 3] = cx + Math.cos(a) * tube;
    torus[i * 3 + 1] = cy + Math.sin(a) * tube;
    torus[i * 3 + 2] = cz + Math.cos(a + 1.3) * tube;
  }

  return { cloud, grid, sphere, torus, rand };
}
