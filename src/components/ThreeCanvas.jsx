import { useEffect, useRef } from "react";
import { initThree } from "../three/app/initThree";

export default function ThreeCanvas() {
  const hostRef = useRef(null);

  useEffect(() => {
    if (!hostRef.current) return;

    // initThree returns a cleanup function
    const cleanup = initThree(hostRef.current);

    return () => {
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      style={{ position: "fixed", inset: 0, overflow: "hidden" }}
    />
  );
}