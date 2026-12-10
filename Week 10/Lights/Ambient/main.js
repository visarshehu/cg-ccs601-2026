import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import GUI from 'lil-gui';

// Ambient light adds the same base colour to every object from every
// direction. It has no position and casts no shadows, so on its own a
// scene looks flat - it is used to lift the darkest areas of a scene.

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(4, 4, 6);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x111118);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1, 0);

// A small set of shapes so the even, directionless lighting is visible.
const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });

const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), material);
sphere.position.set(-2.2, 1, 0);
scene.add(sphere);

const box = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), material);
box.position.set(0, 0.75, 0);
scene.add(box);

const torus = new THREE.Mesh(new THREE.TorusKnotGeometry(0.6, 0.25, 128, 16), material);
torus.position.set(2.2, 1, 0);
scene.add(torus);

const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({ color: 0x333344 })
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// The star of this demo.
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const gui = new GUI();
gui.add(ambientLight, 'intensity', 0, 3, 0.01).name('intensity');
gui.addColor(ambientLight, 'color').name('color');

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
    requestAnimationFrame(animate);
    torus.rotation.y += 0.01;
    controls.update();
    renderer.render(scene, camera);
}

animate();
