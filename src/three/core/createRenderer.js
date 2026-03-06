import * as THREE from "three";

export function createRenderer() {
  const renderer = new THREE.WebGLRenderer({ antialias: true });

  // Better default pixel ratio handling (but keep it capped to avoid frying GPUs)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  return renderer;
}