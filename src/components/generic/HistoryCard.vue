<template>
  <div class="history-card">
    <div class="img-wrap">
      <img class="img" :src="url + img" :alt="imgDescribe" />
    </div>
    <div class="info">
      <div class="disease">{{ disease }}</div>
      <div class="confidence">{{ confidence }}</div>
      <div class="time">{{ time }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

const url = import.meta.env.VITE_API_BASE_URL
interface HistoryCardProps {
  img: string
  imgDescribe: string
  disease: string
  confidence: string
  time: string
}
defineProps<HistoryCardProps>()
</script>

<style scoped lang="scss">
.history-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 5px rgba(106,140,255,0.2);
  padding: 18px 18px;
  width: 320px;
  display: flex;
  flex-direction: row;
  align-items: center;
  transition: box-shadow 0.2s;
}
.history-card:hover {
  box-shadow: 0 4px 10px rgba(106,140,255,0.3);
}
.img-wrap {
  flex-shrink: 0;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 18px;
}
.img {
  width: 68px;
  height: 68px;
  border-radius: 8px;
  object-fit: cover;
  background: #f3f6fa;
}
.info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.disease {
  font-size: 1.2rem;
  font-weight: 500;
  color: #2d5c88;
  margin-bottom: 8px;
}
.confidence {
  font-size: 1rem;
  color: #27ae60;
  font-weight: bold;
  margin-bottom: 8px;
}
.time {
  font-size: 0.95rem;
  color: #7b8fa1;
}
</style>
