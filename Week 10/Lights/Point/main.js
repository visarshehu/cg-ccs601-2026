import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import GUI from 'lil-gui';

// A point light sits at a single position and radiates in every direction,
// like a bare lightbulb. Its brightness falls off with distance (controlled
// by `distance` and `decay`), so objects closer to it are lit more strongly.
// Here the light orbits the scene so you can watch the falloff move.

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(5, 5, 7);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x111118);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1, 0);

const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });

const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), material);
sphere.position.set(-2.2, 1, 0);
sphere.castShadow = true;
scene.add(sphere);

const box = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), material);
box.position.set(0, 0.75, 0);
box.castShadow = true;
scene.add(box);

const torus = new THREE.Mesh(new THREE.TorusKnotGeometry(0.6, 0.25, 128, 16), material);
torus.position.set(2.2, 1, 0);
torus.castShadow = true;
scene.add(torus);

const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({ color: 0x333344 })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

scene.add(new THREE.AmbientLight(0xffffff, 0.1));

// The star of this demo.
const pointLight = new THREE.PointLight(0xffffff, 40, 0, 2);
pointLight.position.set(0, 4, 0);
pointLight.castShadow = true;
scene.add(pointLight);

const helper = new THREE.PointLightHelper(pointLight, 0.3, 0xffff00);
scene.add(helper);

const settings = { orbit: true };

const gui = new GUI();
gui.add(pointLight, 'intensity', 0, 100, 0.5).name('intensity');
gui.add(pointLight, 'distance', 0, 30, 0.1).name('distance (0 = infinite)');
gui.add(pointLight, 'decay', 0, 4, 0.1).name('decay');
gui.addColor(pointLight, 'color').name('color');
gui.add(settings, 'orbit').name('orbit light');

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

let angle = 0;
function animate() {
    requestAnimationFrame(animate);

    if (settings.orbit) {
        angle += 0.01;
        pointLight.position.x = Math.cos(angle) * 4;
        pointLight.position.z = Math.sin(angle) * 4;
    }

    torus.rotation.y += 0.01;
    helper.update();
    controls.update();
    renderer.render(scene, camera);
}

animate();
