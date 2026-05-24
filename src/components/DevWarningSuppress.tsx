"use client";

import { useEffect } from "react";

/**
 * Suppresses known third-party library deprecation warnings that cannot be
 * fixed from user code (e.g. THREE.Clock used internally by @react-three/fiber@8).
 * Only active in development; does nothing in production.
 */
export default function DevWarningSuppress() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const SUPPRESSED = [
      "THREE.THREE.Clock: This module has been deprecated",
      "THREE.WebGLShadowMap: PCFSoftShadowMap has been deprecated",
    ];

    const originalWarn = console.warn.bind(console);
    console.warn = (...args: unknown[]) => {
      const msg = typeof args[0] === "string" ? args[0] : "";
      if (SUPPRESSED.some((s) => msg.includes(s))) return;
      originalWarn(...args);
    };

    return () => {
      console.warn = originalWarn;
    };
  }, []);

  return null;
}
