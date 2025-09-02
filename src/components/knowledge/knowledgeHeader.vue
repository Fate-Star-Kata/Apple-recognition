<template>
  <div class="knowledge-header">
    <div class="title">病虫害知识库</div>
    <div class="subtitle">全面的农作物病虫害防治知识，助力现代农业发展</div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.knowledge-header {
  width: 100%;
  min-height: 120px;
  background: linear-gradient(90deg, #34d97b 0%, #27c2e6 100%);
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 36px 0 32px 0;
  box-sizing: border-box;
}
.title {
  color: #fff;
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 12px;
  letter-spacing: 2px;
  text-align: center;
}
.subtitle {
  color: #fff;
  font-size: 18px;
  opacity: 0.92;
  text-align: center;
  letter-spacing: 1px;
}
</style>