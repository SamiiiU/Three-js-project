import * as THREE from "three";
import { createRenderer } from "../core/createRenderer";
import { createScene } from "../core/createScene";
import { createCamera } from "../core/createCamera";
import { handleResize } from "../core/resize";
import { createNameText } from "../objects/createNameText";

export function initThree(hostEl) {
    const renderer = createRenderer();
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    hostEl.appendChild(renderer.domElement);

    const scene = createScene();

    const camera = createCamera(hostEl.clientWidth, hostEl.clientHeight);
    camera.position.set(0, 0, 8);
    camera.lookAt(0, 0, 0);

    const frameCameraToObject = (object) => {
        const box = new THREE.Box3().setFromObject(object);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const fov = (camera.fov * Math.PI) / 180;
        const distance = maxDim / (2 * Math.tan(fov / 2));

        camera.position.set(center.x, center.y, center.z + distance * 0.89);
        camera.near = 0.1;
        camera.far = Math.max(100, distance * 20);
        camera.updateProjectionMatrix();
        camera.lookAt(center);
    };

    const ambient = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambient);

    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(4, 6, 10);
    scene.add(key);

    const nameText = createNameText({ text: "Sami Ullah" });
    scene.add(nameText);
    frameCameraToObject(nameText);

    

    // Size once
    handleResize({ renderer, camera, hostEl });

    const clock = new THREE.Clock();
    let rafId = 0;

    function animate() {
        rafId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        nameText.rotation.y = Math.sin(t * 0.35) * 0.08;

        renderer.render(scene, camera);
    }

    animate();

    const onResize = () => handleResize({ renderer, camera, hostEl });
    window.addEventListener("resize", onResize);

    // CLEANUP
    return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", onResize);

        hostEl.removeChild(renderer.domElement);

        nameText.geometry.dispose();
        nameText.material.dispose();

        renderer.dispose();
    };
}