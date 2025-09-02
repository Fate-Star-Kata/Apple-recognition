<template>
  <svg
    class="icon"
    :width="size"
    :height="size"
    viewBox="0 0 1025 1024"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    :style="{ color }"
  >
    <path d="M512 0c282.77 0 512 229.23 512 512s-229.23 512-512 512S0 794.77 0 512 229.23 0 512 0z m0 90C278.936 90 90 278.936 90 512s188.936 422 422 422 422-188.936 422-422S745.064 90 512 90z" :fill="color" />
    <path d="M468 204m45 0l0 0q45 0 45 45l0 254q0 45-45 45l0 0q-45 0-45-45l0-254q0-45 45-45Z" :fill="color" />
    <path d="M765.442172 691.802561m-31.819806 31.819805l0 0q-31.819805 31.819805-63.63961 0l-179.605122-179.605122q-31.819805-31.819805 0-63.63961l0 0q31.819805-31.819805 63.63961 0l179.605122 179.605122q31.819805 31.819805 0 63.63961Z" :fill="color" />
  </svg>
</template>
<script setup lang="ts">
defineProps({
  size: {
    type: [Number, String],
    default: 24
  },
  color: {
    type: String,
    default: '#333'
  }
})
</script>
