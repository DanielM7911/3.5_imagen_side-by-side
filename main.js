import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { VRButton } from 'https://unpkg.com/three@0.160.0/examples/jsm/webxr/VRButton.js';

let scene, camera, renderer, mesh;

init();
animate();

function init() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);

  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 0);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.xr.enabled = true;
  renderer.domElement.style.display = "none";
  document.body.appendChild(renderer.domElement);

  const loader = new THREE.TextureLoader();
  const texture = loader.load('img/foto.jpg');
  const geometry = new THREE.PlaneGeometry(2.4, 1.35); // 🔹 más ancho, menos alto
  const material = new THREE.MeshBasicMaterial({ map: texture });
  mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(0, 0, -2);
  scene.add(mesh);

  const preview = document.getElementById("preview");
  const enterVR = document.getElementById("enterVR");

  enterVR.addEventListener("click", async () => {
    preview.style.opacity = "0";
    preview.style.transform = "scale(0.95)";
    setTimeout(() => preview.style.display = "none", 300);

    renderer.domElement.style.display = "block";
    document.body.appendChild(VRButton.createButton(renderer));

    const sessionInit = { optionalFeatures: ["local-floor", "bounded-floor"] };
    const session = await navigator.xr.requestSession("immersive-vr", sessionInit);
    renderer.xr.setSession(session);
  });

  renderer.xr.addEventListener('sessionstart', () => {
    mesh.position.set(0, 0, -1.8);
    mesh.scale.set(1, 1, 1);
  });

  renderer.xr.addEventListener('sessionend', () => {
    preview.style.display = "block";
    preview.style.opacity = "1";
    preview.style.transform = "scale(1)";
    renderer.domElement.style.display = "none";
    mesh.position.set(0, 0, -2);
  });

  window.addEventListener('resize', onWindowResize);
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
  renderer.setAnimationLoop(() => {
    renderer.render(scene, camera);
  });
}
