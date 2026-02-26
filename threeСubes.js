import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.168/+esm';


const canvas = document.getElementById('three');
const scene = new THREE.Scene();
scene.background = null;

const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
camera.position.set(8, 9, 8);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(devicePixelRatio);

// Свет
scene.add(new THREE.AmbientLight(0xffffff, 7));
scene.add(new THREE.DirectionalLight(0xffffff, 20).position.set(10, 5, 10));


// Плоскость (опционально)
// const plane = new THREE.Mesh(
//   new THREE.PlaneGeometry(30, 30),
//   new THREE.MeshStandardMaterial({ color: 0x111122 })
// );
// plane.rotation.x = -Math.PI / 2;
// scene.add(plane);

const geo = new THREE.BoxGeometry(3.8, 3.8, 3.8);

const group = new THREE.Group();
group.rotation.y = -Math.PI / -2;

const texture = new THREE.TextureLoader().load('../img/Texture.png');
texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
texture.colorSpace = THREE.SRGBColorSpace;

const baseMat = new THREE.MeshStandardMaterial({ map: texture });

const cube1 = new THREE.Mesh(geo, baseMat.clone());
cube1.material.map = texture.clone();
cube1.material.map.repeat.set(3, 3);
cube1.material.needsUpdate = true;
cube1.position.set(-4.5, 1.8, 0);
group.add(cube1);

const cube2 = new THREE.Mesh(geo, baseMat.clone());
cube2.material.map = texture.clone();
cube2.material.map.repeat.set(2, 2);
cube2.material.needsUpdate = true;
cube2.position.set(0, 1.8, 0);
group.add(cube2);

const cube3 = new THREE.Mesh(geo, baseMat.clone());
cube3.material.map = texture.clone();
cube3.material.map.repeat.set(2, 2);
cube3.material.needsUpdate = true;
cube3.position.set(0, 1.8, 4.5);
group.add(cube3);

scene.add(group);


// Свет сверху (сильный направленный вниз)
const topLight = new THREE.DirectionalLight(0xffffff, 7);
topLight.position.set(6, 0, 1);
scene.add(topLight);

// Доп. свет справа снизу (тёплый, мягкий)
const bottomRightLight = new THREE.DirectionalLight(0xE0FAFF, 1);
bottomRightLight.position.set(15, -5, 5);
scene.add(bottomRightLight);

function animate() {
  requestAnimationFrame(animate);
  const t = performance.now() * 0.0005;
  cube1.position.y = 1.8 + Math.sin(t * 1.5) * 0.2;
  cube2.position.y = 1.8 + Math.sin(t * 1.5 + 2) * 0.2;
  cube3.position.y = 1.8 + Math.sin(t * 1.5 + 4) * 0.2;
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});