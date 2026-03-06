import * as THREE from "three";

export function createStars({ count = 2000, radius = 50 } = {}) {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    // random points in a sphere-ish volume
    const r = radius * Math.cbrt(Math.random());
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.sin(phi) * Math.sin(theta);
    const z = r * Math.cos(phi);

    positions[i * 3 + 0] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.03,
    sizeAttenuation: true,
  });

  const points = new THREE.Points(geometry, material);
  points.name = "Stars";
  return points;
}