<template>
  <div class="knowledge-list">
    <div
      v-for="item in items"
      :key="item.id"
      class="knowledge-card"
      @click="onCardClick(item.id)"
    >
      <div class="card-img" v-if="item.image">
        <img :src="item.image" alt="图片" />
      </div>
      <div class="card-content">
        <div class="card-tag" v-if="item.category_name">{{ item.category_name }}</div>
        <div class="card-title">{{ item.name }}</div>
        <div class="card-desc">{{ item.description }}</div>
        <div class="card-section" v-if="item.affected_crops">
          <div class="section-title warn"><span>🌱</span> 影响作物</div>
          <ul>
            <li>{{ item.affected_crops }}</li>
          </ul>
        </div>
        <div class="card-section" v-if="item.severity_level_display">
          <div class="section-title green"><span>📋</span> 严重程度</div>
          <div class="section-content">{{ item.severity_level_display }}</div>
        </div>
        <div class="card-section" v-if="item.created_at">
          <div class="section-title"><span>🕒</span> 创建时间</div>
          <div class="section-content">{{ item.created_at }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'
import type{ diseasesResult } from '@/util/types'


defineProps<{ items: diseasesResult[] }>()
const emit = defineEmits<(e: 'card-click', payload:number|string ) => void>()
function onCardClick( id: string|number) {
  emit('card-click', id)
}
</script>
<style scoped lang="scss">
.knowledge-list {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}
.knowledge-card {
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 2px 8px 0 rgba(36, 180, 120, 0.06);
  width: 370px;
  min-height: 420px;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: box-shadow 0.2s, transform 0.2s;
  overflow: hidden;
}
.knowledge-card:hover {
  box-shadow: 0 8px 24px 0 rgba(36, 180, 120, 0.13);
  transform: translateY(-4px) scale(1.02);
}
.card-img {
  width: 100%;
  height: 160px;
  background: #f6f8fa;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 24px 24px 18px 24px;
}
.card-tag {
  display: inline-block;
  background: #2eb872;
  color: #fff;
  border-radius: 16px;
  font-size: 16px;
  padding: 2px 16px;
  margin-bottom: 12px;
}
.card-title {
  font-size: 22px;
  font-weight: bold;
  color: #222;
  margin-bottom: 8px;
}
.card-desc {
  font-size: 16px;
  color: #555;
  margin-bottom: 10px;
  min-height: 36px;
}
.card-section {
  margin-top: 10px;
  background: #f8fafd;
  border-radius: 12px;
  padding: 12px 16px;
}
.section-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
}
.section-title.warn {
  color: #e74c3c;
}
.section-title.green {
  color: #2eb872;
}
.section-content {
  font-size: 15px;
  color: #2eb872;
}
ul {
  padding-left: 18px;
  margin: 0;
}
li {
  font-size: 15px;
  color: #444;
  margin-bottom: 2px;
}
</style>
