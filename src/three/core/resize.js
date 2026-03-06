export function handleResize({ renderer, camera, hostEl }) {
  const { clientWidth: w, clientHeight: h } = hostEl;

  camera.aspect = w / h;
  camera.updateProjectionMatrix();

  renderer.setSize(w, h, false);
}