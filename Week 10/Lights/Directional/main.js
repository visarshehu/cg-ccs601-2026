import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import GUI from 'lil-gui';

// A directional light emits parallel rays in a single direction, like the
// sun. Only the direction from its position towards its target matters -
// the distance does not - so every object is lit from the same angle. It
// is the usual choice for casting sharp, scene-wide shadows.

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

// A little ambient so shadowed faces are not pure black.
scene.add(new THREE.AmbientLight(0xffffff, 0.15));

// The star of this demo.
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
directionalLight.position.set(4, 6, 4);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.set(1024, 1024);
scene.add(directionalLight);
scene.add(directionalLight.target);

const helper = new THREE.DirectionalLightHelper(directionalLight, 1, 0xffff00);
scene.add(helper);

const gui = new GUI();
gui.add(directionalLight, 'intensity', 0, 4, 0.01).name('intensity');
gui.addColor(directionalLight, 'color').name('color');
const pos = gui.addFolder('position');
pos.add(directionalLight.position, 'x', -10, 10, 0.1);
pos.add(directionalLight.position, 'y', 0, 15, 0.1);
pos.add(directionalLight.position, 'z', -10, 10, 0.1);

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
    requestAnimationFrame(animate);
    torus.rotation.y += 0.01;
    helper.update();
    controls.update();
    renderer.render(scene, camera);
}

animate();
