"use client";
import { useEffect } from "react";
export default function ScrollTop() {
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, []);
  return null;
}
