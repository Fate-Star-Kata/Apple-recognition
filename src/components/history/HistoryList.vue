<template>
  <div class="history-list">
    <div v-for="item in items" :key="item.id" class="history-item">
      <img :src="item.image" alt="识别图片" class="history-img" />
      <div class="history-info">
        <div class="disease-name">{{ item.disease_name }}</div>
        <div class="disease-category">{{ item.disease_category }}</div>
        <div class="confidence">置信度：{{ item.confidence }}%</div>
        <div class="recognition-time">识别时间：{{ formatTime(item.recognition_time) }}</div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { defineProps } from 'vue'
import { historyItem } from '@/util/types'

defineProps<{ items: historyItem[]}>()
function formatTime(time: string) {
  return time.replace('T', ' ').split('.')[0]
}
</script>
<style scoped>
.history-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.history-item {
  display: flex;
  align-items: center;
  padding: 16px;
  border-radius: 12px;
  background: #f7fafd;
  box-shadow: 0 2px 8px rgba(33,150,243,0.08);
}
.history-img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
  margin-right: 24px;
}
.history-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.disease-name {
  font-size: 1.3rem;
  font-weight: 600;
  color: #2196f3;
}
.disease-category {
  font-size: 1rem;
  color: #7b8fa1;
}
.confidence {
  font-size: 1rem;
  color: #2d5c88;
}
.recognition-time {
  font-size: 0.95rem;
  color: #b3c6e0;
}
</style>
