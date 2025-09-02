<template>
  <div class="System_Introduction">
    <div class="history-banner">
      <div class="banner-title">
        <icon-history class="icon" :size="48" color="#FFFFFF" />
        <h1>识别历史记录</h1>
      </div>
      <div class="info">
        <p>查看您的所有病虫害识别记录，支持筛选和搜索</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineComponent } from 'vue'
import IconHistory from '@/components/icon/icon_history.vue'
defineComponent({
  name: 'historyIntroduction',
})
</script>

<style scoped lang="scss">
.System_Introduction {
  .history-banner {
    background: linear-gradient(90deg, #7b8ffb 0%, #a16ae8 100%);
    border-radius: 16px;
    padding: 32px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    margin-bottom: 32px;
    .banner-title {
      display: flex;
      align-items: center;
      margin-right: 24px;
      .icon {
        width: 48px;
        height: 48px;
        margin-right: 16px;
      }
      h1 {
        color: #fff;
        font-size: 2rem;
        font-weight: bold;
        margin-bottom: 0;
      }
    }
    .info {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      p {
        color: #f8f9fa;
        font-size: 1.1rem;
      }
    }
  }
}
</style>
