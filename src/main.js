import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

// 1. Scene Setup
const canvas = document.querySelector('canvas.webgl');
const scene = new THREE.Scene();

// 2. Premium Studio Lighting (Crucial for jewelry metallic shine!)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

const backLight = new THREE.DirectionalLight(0xffffff, 1.5);
backLight.position.set(-5, 3, -5);
scene.add(backLight);

// 3. Window Responsiveness
const sizes = { width: window.innerWidth, height: window.innerHeight };

window.addEventListener('resize', () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();
  renderer.setSize(sizes.width, sizes.height);
});

// 4. Camera Setup
const camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height, 0.1, 100);
camera.position.set(0, 0, 4);
scene.add(camera);

// 5. Renderer Setup
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;

// 6. Load the Ring Model & Bind to Scroll
const loader = new GLTFLoader();
const modelPath = window.location.protocol === 'file:'
  ? './public/models/ring.glb'
  : '/models/ring.glb';
let ringInstance = null;

console.log('Loading ring model from:', modelPath);

loader.load(
  modelPath,
  (gltf) => {
    ringInstance = gltf.scene;
    
    ringInstance.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    // Adjust scale so it fits nicely on screen
    ringInstance.scale.set(1.2, 1.2, 1.2);
    ringInstance.position.set(0, 0, 0);
    
    scene.add(ringInstance);

    // GSAP Scroll Animation Timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: 'main',       // Watch scrolling inside the <main> tag
        start: 'top top',      // Start immediately
        end: 'bottom bottom',  // Finish when reaching the bottom
        scrub: 1,              // Smooth catching-up effect (1 second smoothing delay)
      }
    });

    // Page 1 -> Page 2: Spin the ring to show a side angle
    tl.to(ringInstance.rotation, { x: 0.5, y: Math.PI * 0.8, z: 0 })
      .to(ringInstance.position, { x: -0.5 }, 0); // Shift left to clear room for text

    // Page 2 -> Page 3: Tilt upward for close-up detail
    tl.to(ringInstance.rotation, { x: 1.2, y: Math.PI * 1.5, z: 0.3 })
      .to(ringInstance.position, { x: 0.5, y: -0.2 }, '>'); 
  },
  undefined,
  (error) => {
    console.error('Failed to load ring model:', error);
    alert('Ring model failed to load. Check the browser console for details.');
  }
);

// 7. Animation Loop (Running at 60fps)
const clock = new THREE.Clock();

const tick = () => {
  const elapsedTime = clock.getElapsedTime();

  // Subtle floating motion so the ring looks "alive" even when not scrolling
  if (ringInstance) {
    ringInstance.position.y += Math.sin(elapsedTime * 1.5) * 0.001;
  }

  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
};

tick();