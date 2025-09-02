<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 1024 1024"
    xmlns="http://www.w3.org/2000/svg"
    :style="{ display: 'inline-block', verticalAlign: 'middle' }"
    v-bind="$attrs"
  >
    <path
      d="M975.961 63.04A101.347 101.347 0 0 0 879.865 0.026H141.553a101.872 101.872 0 0 0-71.94 173.813l337.649 323.996v322.42a44.11 44.11 0 0 0 12.602 30.982l153.859 157.535a44.11 44.11 0 0 0 32.032 13.653 46.735 46.735 0 0 0 16.804-3.151 44.11 44.11 0 0 0 27.83-40.959v-482.58l305.618-321.896a101.872 101.872 0 0 0 19.954-110.8z"
      :fill="color"
    />
  </svg>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
defineProps({
  size: {
    type: [Number, String],
    default: 24,
  },
  color: {
    type: String,
    default: '#5E5C5C',
  },
})
</script>

<style scoped>
.icon {
  vertical-align: middle;
}
</style>
