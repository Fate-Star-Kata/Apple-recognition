<template>
  <div class="footer">
    <div class="footer-content">
      <div class="footer-section">
        <h2>关于系统</h2>
        <p>基于ResNet深度学习模型的智能病虫害识别系统，为现代农业提供技术支持。</p>
      </div>
      <div class="footer-section">
        <h2>技术支持</h2>
        <p>深度学习框架: PyTorch<br>模型架构: ResNet-50<br>数据集: 自建病虫害数据库</p>
      </div>
      <div class="footer-section">
        <h2>联系我们</h2>
        <p>邮箱: support@pest-detection.com<br>电话: 400-123-4567</p>
      </div>
    </div>
    <div class="footer-copyright">
      © 2024 智能病虫害识别系统. 保留所有权利.
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineComponent } from 'vue'
defineComponent({
  name: 'IndexFooter'
})
</script>

<style scoped lang="scss">
.footer {
  background: #34495e;
  color: #f8f9fa;
  padding: 40px 0 0 0;
  .footer-content {
    display: flex;
    justify-content: space-around;
    align-items: flex-start;
    max-width: 1200px;
    margin: 0 auto;
    padding-bottom: 24px;
    .footer-section {
      flex: 1;
      min-width: 220px;
      margin: 0 24px;
      h2 {
        color: #3498db;
        font-size: 1.2rem;
        margin-bottom: 16px;
        font-weight: bold;
      }
      p {
        color: #f8f9fa;
        font-size: 1rem;
        line-height: 1.8;
      }
    }
  }
  .footer-copyright {
    text-align: center;
    color: #f8f9fa;
    font-size: 0.95rem;
    padding: 18px 0 12px 0;
    border-top: 1px solid #3b5872;
    margin-top: 12px;
  }
}
</style>
