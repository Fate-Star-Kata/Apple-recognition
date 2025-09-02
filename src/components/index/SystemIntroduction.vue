<template>
  <div class="System_Introduction">
    <h1 class="system-title">基于ResNet的智能病虫害识别系统</h1>
    <p class="system-desc">利用深度学习技术，快速准确识别农作物病虫害，为农业生产提供智能化解决方案</p>
    <div class="system-stats">
      <div class="stat-item">
        <span class="stat-icon">🟩</span>
        <span class="stat-value">50,000+</span>
        <span class="stat-label">训练样本</span>
      </div>
      <div class="stat-item">
        <span class="stat-icon">✅</span>
        <span class="stat-value">95.8%</span>
        <span class="stat-label">识别准确率</span>
      </div>
      <div class="stat-item">
        <span class="stat-icon">🐞</span>
        <span class="stat-value">120+</span>
        <span class="stat-label">病虫害类型</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineComponent } from 'vue'

defineComponent({
  name: 'SystemIntroduction',
})
</script>

<style scoped lang="scss">
.System_Introduction {
  background: linear-gradient(135deg, #6a8cff 0%, #a084ee 100%);
  border-radius: 20px;
  padding: 48px 24px;
  color: #fff;
  text-align: center;
  margin: 24px auto;
  max-width: 1000px;
  box-shadow: 0 4px 24px rgba(106,140,255,0.08);
}
.system-title {
  font-size: 2.6rem;
  font-weight: bold;
  margin-bottom: 16px;
}
.system-desc {
  font-size: 1.2rem;
  margin-bottom: 40px;
}
.system-stats {
  display: flex;
  justify-content: center;
  gap: 64px;
  margin-top: 24px;
}
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.stat-icon {
  font-size: 2.2rem;
  margin-bottom: 8px;
}
.stat-value {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 4px;
}
.stat-label {
  font-size: 1rem;
  color: #e0e0e0;
}
@media (max-width: 600px) {
  .System_Introduction {
    padding: 24px 8px;
    max-width: 98vw;
  }
  .system-title {
    font-size: 1.6rem;
  }
  .system-desc {
    font-size: 1rem;
  }
  .system-stats {
    flex-direction: column;
    gap: 24px;
  }
}
</style>