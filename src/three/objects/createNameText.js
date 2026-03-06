import * as THREE from "three";
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import helvetikerFont from "three/examples/fonts/helvetiker_regular.typeface.json";

export function createNameText({ text = "Sami Ullah" } = {}) {
  const loader = new FontLoader();
  const font = loader.parse(helvetikerFont);

  const geometry = new TextGeometry(text, {
    font,
    size: 0.6,
    height: 0.08,
    curveSegments: 8,
    bevelEnabled: false,
    bevelThickness: 0,
    bevelSize: 0,
    bevelOffset: 0,
    bevelSegments: 0,
  });

  geometry.computeBoundingBox();
  geometry.center(); // centers text around (0,0,0)

  const material = new THREE.MeshStandardMaterial({
    color: 0x8afff0,
    emissive: 0x114540,
    roughness: 0.35,
    metalness: 0.35,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = "NameText";
  mesh.position.set(0, 0, 0);

  return mesh;
}