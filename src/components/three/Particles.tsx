"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildShapes } from "./shapes";

const vertex = /* glsl */ `
  uniform float uStage;
  uniform float uTime;
  uniform float uSize;
  uniform vec2 uMouse;
  uniform float uMotion;
  attribute vec3 aGrid;
  attribute vec3 aSphere;
  attribute vec3 aTorus;
  attribute float aRand;
  varying float vRand;
  varying float vDepth;

  void main() {
    vec3 pos = position; // cloud
    // per-point stagger so the morph ripples instead of snapping
    float s = clamp(uStage + (aRand - 0.5) * 0.25, 0.0, 3.0);
    float k1 = smoothstep(0.0, 1.0, clamp(s, 0.0, 1.0));
    float k2 = smoothstep(0.0, 1.0, clamp(s - 1.0, 0.0, 1.0));
    float k3 = smoothstep(0.0, 1.0, clamp(s - 2.0, 0.0, 1.0));
    pos = mix(pos, aGrid, k1);
    pos = mix(pos, aSphere, k2);
    pos = mix(pos, aTorus, k3);

    // idle drift (strongest in cloud state)
    float drift = (1.0 - k1) * 0.18 + 0.03;
    pos += uMotion * drift * vec3(
      sin(uTime * 0.6 + aRand * 40.0),
      cos(uTime * 0.5 + aRand * 30.0),
      sin(uTime * 0.4 + aRand * 20.0)
    );

    vec4 world = modelMatrix * vec4(pos, 1.0);

    // cursor repel in world xy
    vec2 d = world.xy - uMouse;
    float dist = length(d);
    float force = smoothstep(1.6, 0.0, dist) * 0.7 * uMotion;
    world.xy += normalize(d + 1e-4) * force;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.6 + aRand * 0.8) * (8.0 / -mv.z);
    vRand = aRand;
    vDepth = -mv.z;
  }
`;

const fragment = /* glsl */ `
  uniform float uStage;
  uniform float uOpacity;
  varying float vRand;
  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, d);

    vec3 white = vec3(0.96, 0.95, 0.92);
    vec3 figma = vec3(0.36, 0.49, 1.0);
    vec3 warm  = vec3(1.0, 0.62, 0.36);
    vec3 col = white;
    col = mix(col, figma, smoothstep(0.3, 1.0, uStage) * (1.0 - smoothstep(1.2, 2.0, uStage)));
    col = mix(col, warm, smoothstep(2.3, 3.0, uStage) * (0.4 + vRand * 0.6));

    float fade = smoothstep(14.0, 4.0, vDepth);
    gl_FragColor = vec4(col, alpha * uOpacity * (0.35 + vRand * 0.65) * fade);
  }
`;

export interface StoryState {
  stage: number;
  opacity: number;
  shiftX: number;
}

export default function Particles({
  count,
  motion,
  read,
}: {
  count: number;
  motion: boolean;
  read: () => StoryState;
}) {
  const ref = useRef<THREE.Points>(null);
  const { viewport, size } = useThree();
  const mouse = useRef(new THREE.Vector2(99, 99));
  const smooth = useRef({ stage: 0, opacity: 0, shiftX: 0 });
  const moved = useRef(false);
  useEffect(() => {
    const on = () => { moved.current = true; };
    window.addEventListener("pointermove", on, { once: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);

  const geometry = useMemo(() => {
    const s = buildShapes(count);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(s.cloud, 3));
    g.setAttribute("aGrid", new THREE.BufferAttribute(s.grid, 3));
    g.setAttribute("aSphere", new THREE.BufferAttribute(s.sphere, 3));
    g.setAttribute("aTorus", new THREE.BufferAttribute(s.torus, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(s.rand, 1));
    return g;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uStage: { value: 0 },
          uTime: { value: 0 },
          uSize: { value: size.width < 768 ? 2.2 : 2.8 },
          uMouse: { value: new THREE.Vector2(99, 99) },
          uOpacity: { value: 0 },
          uMotion: { value: motion ? 1 : 0 },
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [motion]
  );

  useFrame((state, delta) => {
    const target = read();
    const s = smooth.current;
    const k = motion ? 1 - Math.pow(0.002, delta) : 1;
    s.stage += (target.stage - s.stage) * k;
    s.opacity += (target.opacity - s.opacity) * k;
    s.shiftX += (target.shiftX - s.shiftX) * k;

    // pointer → world coords on z=0 plane
    const px = (state.pointer.x * viewport.width) / 2;
    const py = (state.pointer.y * viewport.height) / 2;
    if (moved.current) mouse.current.lerp(new THREE.Vector2(px, py), 0.12);

    const u = material.uniforms;
    u.uStage.value = s.stage;
    u.uOpacity.value = s.opacity;
    u.uTime.value = state.clock.elapsedTime;
    u.uMouse.value.copy(mouse.current);

    if (ref.current) {
      const spin = motion ? state.clock.elapsedTime : 0;
      ref.current.position.x = s.shiftX * viewport.width * 0.25;
      ref.current.rotation.y = spin * (0.05 + Math.max(0, s.stage - 1.5) * 0.12) + state.pointer.x * 0.15;
      ref.current.rotation.x = state.pointer.y * -0.1 + (s.stage > 2.5 ? Math.sin(spin * 0.3) * 0.2 : 0);
      const scale = size.width < 768 ? 0.62 : 1;
      ref.current.scale.setScalar(scale);
    }
  });

  return <points ref={ref} geometry={geometry} material={material} />;
}
