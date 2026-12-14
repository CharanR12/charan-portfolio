"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Story } from "./states";

const vertex = /* glsl */ `
  uniform float uStage;
  uniform float uTime;
  uniform float uSize;
  uniform vec2 uMouse;
  uniform float uMotion;
  uniform float uOpacity;
  uniform float uDim;
  attribute vec3 p1; attribute vec3 p2; attribute vec3 p3; attribute vec3 p4;
  attribute vec3 c0; attribute vec3 c1; attribute vec3 c2; attribute vec3 c3; attribute vec3 c4;
  attribute float aRand;
  attribute float aFlow;
  varying vec3 vColor;
  varying float vAlpha;

  float ease(float x) { return x * x * (3.0 - 2.0 * x); }

  void main() {
    // per-particle delay → ripple; exact at integer stages
    float k1 = ease(clamp((uStage - 0.0) * 1.35 - aRand * 0.35, 0.0, 1.0));
    float k2 = ease(clamp((uStage - 1.0) * 1.35 - aRand * 0.35, 0.0, 1.0));
    float k3 = ease(clamp((uStage - 2.0) * 1.35 - aRand * 0.35, 0.0, 1.0));
    float k4 = ease(clamp((uStage - 3.0) * 1.35 - aRand * 0.35, 0.0, 1.0));

    vec3 pos = position;
    pos = mix(pos, p1, k1); pos = mix(pos, p2, k2); pos = mix(pos, p3, k3); pos = mix(pos, p4, k4);
    vec3 col = c0;
    col = mix(col, c1, k1); col = mix(col, c2, k2); col = mix(col, c3, k3); col = mix(col, c4, k4);

    // mid-transition scatter: particles lift off and swirl between shapes
    float mid = 0.0;
    mid += sin(k1 * 3.14159); mid += sin(k2 * 3.14159); mid += sin(k3 * 3.14159); mid += sin(k4 * 3.14159);
    vec3 dir = normalize(vec3(sin(aRand * 91.0), cos(aRand * 57.0), sin(aRand * 23.0)) + 1e-4);
    pos += dir * mid * (0.6 + aRand * 1.2);

    // ship: streak particles flow off to the right
    float f = fract(uTime * 0.28 + aRand * 7.0);
    pos.x += k4 * aFlow * f * 6.5 * max(uMotion, 0.4);
    float flowFade = mix(1.0, (1.0 - f) * smoothstep(0.0, 0.08, f), k4 * aFlow);

    // entering from nothing: particles stream in from the left
    float gone = 1.0 - uOpacity;
    pos.x -= gone * (2.0 + aRand * 6.0);
    pos.y += gone * (aRand - 0.5) * 3.0;

    // breathing
    pos += uMotion * 0.015 * vec3(sin(uTime + aRand * 40.0), cos(uTime * 0.8 + aRand * 30.0), 0.0);

    vec4 world = modelMatrix * vec4(pos, 1.0);

    // cursor sweeps particles aside like sand
    vec2 d = world.xy - uMouse;
    float dist = length(d);
    float force = smoothstep(1.1, 0.0, dist) * 0.55 * uMotion;
    world.xy += normalize(d + 1e-4) * force;
    world.z += force * 0.6;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.75 + aRand * 0.5) * (7.0 / -mv.z);

    // lift dark pixels so the portrait reads on black
    // gold duotone: everything maps onto ink → gold → cream by luminance
    float lum = dot(col, vec3(0.3, 0.59, 0.11));
    vec3 ink = vec3(0.16, 0.12, 0.06);
    vec3 gold = vec3(0.91, 0.71, 0.28);
    vec3 cream = vec3(1.0, 0.95, 0.83);
    vec3 duo = mix(ink, gold, smoothstep(0.0, 0.55, lum));
    duo = mix(duo, cream, smoothstep(0.6, 1.0, lum));
    vColor = duo;
    vAlpha = uOpacity * flowFade * uDim;
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.15, d) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;

export interface StoryState { stage: number; opacity: number; shiftX: number }

export default function Particles({ story, motion, read }: {
  story: Story; motion: boolean; read: () => StoryState;
}) {
  const ref = useRef<THREE.Points>(null);
  const { viewport, size, gl } = useThree();
  const mouse = useRef(new THREE.Vector2(99, 99));
  const target = useRef(new THREE.Vector2());
  const smooth = useRef({ stage: 0, opacity: 0, shiftX: 0 });
  const moved = useRef(false);

  useEffect(() => {
    const on = () => { moved.current = true; };
    window.addEventListener("pointermove", on, { once: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const n = (a: Float32Array, k: number) => new THREE.BufferAttribute(a, k);
    g.setAttribute("position", n(story.pos[0], 3));
    story.pos.slice(1).forEach((p, i) => g.setAttribute(`p${i + 1}`, n(p, 3)));
    story.col.forEach((c, i) => g.setAttribute(`c${i}`, n(c, 3)));
    g.setAttribute("aRand", n(story.rand, 1));
    g.setAttribute("aFlow", n(story.flow, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
    return g;
  }, [story]);

  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uStage: { value: 0 }, uTime: { value: 0 }, uSize: { value: 1 },
      uMouse: { value: new THREE.Vector2(99, 99) }, uOpacity: { value: 0 },
      uMotion: { value: motion ? 1 : 0 }, uDim: { value: 1 },
    },
  }), [motion]);

  useFrame((state, delta) => {
    const t = read();
    const s = smooth.current;
    const k = motion ? 1 - Math.pow(0.003, Math.min(delta, 0.1)) : 1;
    s.stage += (t.stage - s.stage) * k;
    s.opacity += (t.opacity - s.opacity) * k * 0.7;
    s.shiftX += (t.shiftX - s.shiftX) * k;

    if (moved.current) {
      target.current.set((state.pointer.x * viewport.width) / 2, (state.pointer.y * viewport.height) / 2);
      mouse.current.lerp(target.current, 0.15);
    }

    const mobile = size.width < 768;
    const p = ref.current;
    if (!p) return;
    const u = (p.material as THREE.ShaderMaterial).uniforms;
    u.uStage.value = s.stage;
    u.uOpacity.value = s.opacity;
    u.uTime.value = motion ? state.clock.elapsedTime : 0;
    u.uMouse.value.copy(mouse.current);
    // on phones the object sits behind copy: dim it except in hero/contact
    u.uDim.value = mobile ? 1 - 0.45 * Math.min(1, s.stage * 2) : 1;
    u.uSize.value = (mobile ? 2.6 : 2.4) * gl.getPixelRatio();

    {
      p.position.x = mobile ? 0 : s.shiftX * viewport.width * 0.24;
      p.position.y = mobile ? 0.15 : 0;
      // parallax tilt shows the portrait's depth relief
      p.rotation.y = state.pointer.x * 0.28 * (motion ? 1 : 0);
      p.rotation.x = -state.pointer.y * 0.12 * (motion ? 1 : 0);
      p.scale.setScalar(mobile ? Math.min(0.78, Math.max(0.5, viewport.width / 4.6)) : 1);
    }
  });

  return <points ref={ref} geometry={geometry} material={material} frustumCulled={false} />;
}
