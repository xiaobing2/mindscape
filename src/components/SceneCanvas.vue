<template>
  <div ref="canvasContainer" class="scene-canvas"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { useJournalStore } from '../stores/journal';
import vertexShader from '../shaders/lineart.vert.glsl';
import fragmentShader from '../shaders/lineart.frag.glsl';

const canvasContainer = ref<HTMLDivElement | null>(null);
const journalStore = useJournalStore();

let renderer: THREE.WebGLRenderer;
let scene: THREE.Scene;
let camera: THREE.PerspectiveCamera;
let controls: OrbitControls;

const initScene = () => {
  if (!canvasContainer.value) return;

  // 场景
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0a0a);
  scene.fog = new THREE.Fog(0x0a0a0a, 10, 50);

  // 相机
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 5, 10);

  // 渲染器
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  canvasContainer.value.appendChild(renderer.domElement);

  // 控制器
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;

  // 光源
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);
  const pointLight = new THREE.PointLight(0xffffff, 1);
  pointLight.position.set(10, 10, 10);
  scene.add(pointLight);

  // 地板
  const gridHelper = new THREE.GridHelper(100, 100, 0x222222, 0x222222);
  scene.add(gridHelper);

  animate();
};

const animate = () => {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
};

const onResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
};

// 监听日记条目变化，更新3D场景
watch(() => journalStore.entries, (newEntries) => {
  // 清理旧的雕塑
  scene.children.forEach(child => {
    if (child.userData.isSculpture) {
      scene.remove(child);
    }
  });

    // 为每个日记条目创建雕塑
  newEntries.forEach((entry, index) => {
    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
    
    // 创建手绘线条材质
    const lineartMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        // 可以在这里传递颜色等参数
      }
    });

    // 创建一个基础材质用于填充
    const baseMaterial = new THREE.MeshBasicMaterial({ color: entry.sculpture.color, transparent: true, opacity: 0.5 });

    const sculpture = new THREE.Group();
    const fill = new THREE.Mesh(geometry, baseMaterial);
    const outline = new THREE.Mesh(geometry, lineartMaterial);
    outline.scale.set(1.02, 1.02, 1.02); // 使轮廓稍微大一点

    sculpture.add(fill);
    sculpture.add(outline);
    
    sculpture.position.set((index % 5 - 2) * 5, 2, Math.floor(index / 5) * -5);
    sculpture.userData.isSculpture = true;
    sculpture.userData.entryId = entry.id;
    scene.add(sculpture);
  });
}, { deep: true });

onMounted(() => {
  initScene();
  window.addEventListener('resize', onResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', onResize);
});
</script>

<style scoped>
.scene-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}
</style>