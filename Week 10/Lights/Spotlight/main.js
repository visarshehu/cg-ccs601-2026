import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import GUI from 'lil-gui';

// A spotlight emits a cone of light from its position towards its target,
// like a stage or torch light. `angle` sets how wide the cone is, `penumbra`
// softens its edge, and `distance`/`decay` control falloff. The cone sweeps
// across the scene here so the lit circle and its soft edge are easy to see.

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(5, 5, 8);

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
const spotLight = new THREE.SpotLight(0xffffff, 60, 0, Math.PI / 8, 0.3, 2);
spotLight.position.set(0, 6, 0);
spotLight.castShadow = true;
spotLight.shadow.mapSize.set(1024, 1024);
scene.add(spotLight);
scene.add(spotLight.target);

const helper = new THREE.SpotLightHelper(spotLight, 0xffff00);
scene.add(helper);

const settings = { sweep: true };

const gui = new GUI();
gui.add(spotLight, 'intensity', 0, 150, 1).name('intensity');
gui.add(spotLight, 'angle', 0.05, Math.PI / 3, 0.01).name('angle');
gui.add(spotLight, 'penumbra', 0, 1, 0.01).name('penumbra');
gui.add(spotLight, 'distance', 0, 30, 0.1).name('distance (0 = infinite)');
gui.add(spotLight, 'decay', 0, 4, 0.1).name('decay');
gui.addColor(spotLight, 'color').name('color');
gui.add(settings, 'sweep').name('sweep target');

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

let angle = 0;
function animate() {
    requestAnimationFrame(animate);

    if (settings.sweep) {
        angle += 0.01;
        spotLight.target.position.x = Math.cos(angle) * 2.5;
        spotLight.target.position.z = Math.sin(angle) * 2.5;
        spotLight.target.updateMatrixWorld();
    }

    torus.rotation.y += 0.01;
    helper.update();
    controls.update();
    renderer.render(scene, camera);
}

animate();
