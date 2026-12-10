import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import GUI from 'lil-gui';

// SHADOWS
// For a shadow to appear three things must all be true:
//   1. the renderer has shadow maps enabled,
//   2. the light has `castShadow = true` (ambient lights never can),
//   3. the object casting it has `castShadow = true`, and the surface
//      receiving it has `receiveShadow = true`.
// This scene mixes objects and lights that opt in and out, and draws a
// helper for each light so you can see where it is and what it covers.

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(6, 6, 9);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x111118);

// Step 1: turn shadow maps on for the whole renderer.
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1, 0);

// ---------------------------------------------------------------------------
// The plane that receives the shadows.
// ---------------------------------------------------------------------------
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshStandardMaterial({ color: 0x3a3a46, roughness: 0.9 })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true; // surfaces must opt in to receive shadows
scene.add(floor);

// ---------------------------------------------------------------------------
// Objects that DO cast shadows.
// ---------------------------------------------------------------------------
const litMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });

const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), litMaterial);
sphere.position.set(-3, 1, 0);
sphere.castShadow = true;
scene.add(sphere);

const box = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), litMaterial);
box.position.set(0, 0.75, 0);
box.castShadow = true;
scene.add(box);

const torus = new THREE.Mesh(new THREE.TorusKnotGeometry(0.6, 0.25, 128, 16), litMaterial);
torus.position.set(3, 1.2, 0);
torus.castShadow = true;
scene.add(torus);

// ---------------------------------------------------------------------------
// Object that does NOT cast a shadow (castShadow left false). It is tinted
// so it is easy to spot the one with no shadow beneath it.
// ---------------------------------------------------------------------------
const ghost = new THREE.Mesh(
    new THREE.ConeGeometry(0.8, 1.6, 32),
    new THREE.MeshStandardMaterial({ color: 0xffcc33, roughness: 0.5 })
);
ghost.position.set(0, 0.8, 3);
ghost.castShadow = false; // explicitly NOT casting
scene.add(ghost);

// ---------------------------------------------------------------------------
// Lights.
// ---------------------------------------------------------------------------

// Ambient: fills the dark areas. An ambient light can never cast a shadow,
// so it has no castShadow property and no helper.
const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambientLight);

// Directional light that DOES cast shadows, with 1024x1024 shadow map.
const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
dirLight.position.set(5, 8, 4);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
dirLight.shadow.camera.near = 0.5;
dirLight.shadow.camera.far = 30;
dirLight.shadow.camera.left = -12;
dirLight.shadow.camera.right = 12;
dirLight.shadow.camera.top = 12;
dirLight.shadow.camera.bottom = -12;
scene.add(dirLight);
scene.add(dirLight.target);

const dirHelper = new THREE.DirectionalLightHelper(dirLight, 1.5, 0xffff00);
scene.add(dirHelper);
// A camera helper shows the exact volume the shadow map covers.
const dirShadowHelper = new THREE.CameraHelper(dirLight.shadow.camera);
scene.add(dirShadowHelper);

// Spotlight that DOES cast shadows, with 1024x1024 shadow map.
const spotLight = new THREE.SpotLight(0xffffff, 80, 40, Math.PI / 7, 0.3, 2);
spotLight.position.set(-6, 9, 4);
spotLight.castShadow = true;
spotLight.shadow.mapSize.set(1024, 1024);
spotLight.shadow.camera.near = 1;
spotLight.shadow.camera.far = 30;
spotLight.target.position.set(0, 0, 0);
scene.add(spotLight);
scene.add(spotLight.target);

const spotHelper = new THREE.SpotLightHelper(spotLight, 0xff8800);
scene.add(spotHelper);

// Directional light that does NOT cast shadows. It still lights the scene,
// but notice it produces no shadow of its own. Its helper is drawn in cyan.
const fillLight = new THREE.DirectionalLight(0x88aaff, 0.6);
fillLight.position.set(-4, 5, -6);
fillLight.castShadow = false; // explicitly NOT casting
scene.add(fillLight);
scene.add(fillLight.target);

const fillHelper = new THREE.DirectionalLightHelper(fillLight, 1.5, 0x00ffff);
scene.add(fillHelper);

// ---------------------------------------------------------------------------
// GUI: flip the toggles to see each rule above take effect.
// ---------------------------------------------------------------------------
const gui = new GUI();

const fLights = gui.addFolder('Lights');
fLights.add(ambientLight, 'intensity', 0, 2, 0.01).name('ambient intensity');
fLights.add(dirLight, 'castShadow').name('directional casts shadow');
fLights.add(dirLight, 'intensity', 0, 4, 0.01).name('directional intensity');
fLights.add(spotLight, 'castShadow').name('spotlight casts shadow');
fLights.add(spotLight, 'intensity', 0, 200, 1).name('spotlight intensity');
fLights.add(fillLight, 'intensity', 0, 2, 0.01).name('fill (no shadow) intensity');

const fObjects = gui.addFolder('Objects');
fObjects.add(sphere, 'castShadow').name('sphere casts shadow');
fObjects.add(box, 'castShadow').name('box casts shadow');
fObjects.add(torus, 'castShadow').name('torus casts shadow');
fObjects.add(ghost, 'castShadow').name('cone casts shadow');
fObjects.add(floor, 'receiveShadow').name('floor receives shadow');

const fHelpers = gui.addFolder('Helpers');
fHelpers.add(dirHelper, 'visible').name('directional helper');
fHelpers.add(dirShadowHelper, 'visible').name('shadow camera helper');
fHelpers.add(spotHelper, 'visible').name('spotlight helper');
fHelpers.add(fillHelper, 'visible').name('fill light helper');

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
    requestAnimationFrame(animate);

    torus.rotation.y += 0.01;
    box.rotation.y += 0.005;

    // Keep the helpers in sync with their lights.
    dirHelper.update();
    dirShadowHelper.update();
    spotHelper.update();
    fillHelper.update();

    controls.update();
    renderer.render(scene, camera);
}

animate();
