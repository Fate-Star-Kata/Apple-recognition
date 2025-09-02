<script setup lang="ts">
import { RouterView } from 'vue-router'
import { isRouting } from './stores/routing'

console.log(isRouting.value)
</script>

<template>
  <div class="main-content">
    <RouterView />
  </div>
</template>

<style scoped>
.main-content {
  padding-top: 64px;
  height: 100%;
}
</style>
