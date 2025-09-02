<template>
  <div class="card ">
    <div class="title">
      <h1>{{ title }}</h1>
    </div>
    <div class="record">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
interface RecordCardProps {
  title: string
}
defineProps<RecordCardProps>()
</script>

<style scoped lang="scss">
  .card {
    background: #fff;
    border-radius: 20px;
    padding: 48px 24px;
    margin: 30px auto;
    max-width: 1000px;
    height: fit-content;
    color: #2c3e50;
    text-align: center;
    box-shadow: 0 4px 24px rgba(106, 140, 255, 0.08);
    .title {
      h1 {
        font-size: 24px;
        font-weight: bold;
        margin-bottom: 24px;
      }
    }
  }
</style>
