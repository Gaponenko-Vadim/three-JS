import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.screenSpacePanning = false;
controls.minDistance = 2;
controls.maxDistance = 10;

const ambientLight = new THREE.AmbientLight("white", 0.1);
const dirLight = new THREE.DirectionalLight("white", 1);

const texture = new THREE.TextureLoader().load(
  "./img/flame.png",
  undefined,
  undefined,
  (err) => {
    if (err) console.error("Ошибка загрузки текстуры:", err); // Отладка текстуры
  }
);
const textMaterial = new THREE.MeshBasicMaterial({
  map: texture,
  emissive: "black",
});

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshStandardMaterial({ color: "red" });
const cube = new THREE.Mesh(geometry, material);
const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(),
  new THREE.MeshStandardMaterial({ color: "red" })
);

cube.position.set(-2, 0, 0);
sphere.position.set(2, 0, 0);
dirLight.position.set(5, 5, 5);
scene.add(cube, dirLight, ambientLight, sphere);

let isRotating = true;

// Отслеживание нажатия и отпускания левой кнопки мыши
renderer.domElement.addEventListener("mousedown", (event) => {
  if (event.button === 0) {
    isRotating = false; // Отключаем вращение
  }
});

renderer.domElement.addEventListener("mouseup", (event) => {
  if (event.button === 0) {
    isRotating = true; // Включаем вращение
  }
});

// gsap.to(cube.position, {
//   y: 2,
//   x: 1,
//   duration: 1,
//   ease: "power1.inOut",
//   repeat: -1,
//   yoyo: true,
// });

// Raycaster для кликов
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function onClick(event) {
  // Нормализация координат мыши
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  // Обновляем raycaster
  raycaster.setFromCamera(mouse, camera);

  // Проверяем пересечения только с кубом и сферой
  const intersects = raycaster.intersectObjects([cube, sphere]);

  // Если есть пересечение, меняем цвет первого объекта
  if (intersects.length > 0) {
    const object = intersects[0].object;
    const currentColor = object.material.color.getHex();
    const redColor = new THREE.Color("red").getHex();
    const blueColor = new THREE.Color("blue").getHex();

    // Если цвет красный, меняем на синий, и наоборот
    if (currentColor === redColor) {
      object.material.color.set("blue");
    } else if (currentColor === blueColor) {
      object.material.color.set("red");
    }
  }
}

window.addEventListener("click", onClick);

function animate() {
  requestAnimationFrame(animate);
  if (isRotating) {
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
  }
  controls.update();
  renderer.render(scene, camera);
}

animate();

// Отладка для проверки импортов
console.log("THREE:", THREE);
console.log("OrbitControls:", OrbitControls);
