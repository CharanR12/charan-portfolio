"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const Scene = dynamic(() => import("@/components/three/Scene"), { ssr: false });

export default function SceneLoader() {
  // 3D story only lives on the homepage
  return usePathname() === "/" ? <Scene /> : null;
}
