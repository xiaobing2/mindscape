<template>
  <div id="app">
    <SceneCanvas />
    <JournalUI />
  </div>
</template>

<script setup lang="ts">
import SceneCanvas from './components/SceneCanvas.vue';
import JournalUI from './components/JournalUI.vue';
</script>

<style>
/* 全局样式 */
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: #0a0a0a;
  color: #fff;
  overflow: hidden; /* 防止滚动条出现 */
}

#app {
  position: relative;
  width: 100vw;
  height: 100vh;
}
</style>