<template>
  <transition name="modal-fade">
    <div v-if="show" class="modal-overlay" @click.self="onClose">
      <div class="modal beautified-modal upgraded-modal">
        <button class="close-btn" @click="onClose">×</button>
        <template v-if="item">
          <div class="modal-header">
            <h2 class="modal-title">{{ item.name }}</h2>
            <span class="modal-category-tag">{{ item.category_name }}</span>
          </div>
          <div class="modal-desc">{{ item.description }}</div>
          <div class="modal-divider"></div>
          <div class="modal-section">
            <h3 class="modal-section-title">主要症状</h3>
            <div class="modal-list-item">{{ item.symptoms }}</div>
          </div>
          <div class="modal-section">
            <h3 class="modal-section-title">防治方法</h3>
            <div class="modal-list-item">{{ item.treatment }}</div>
          </div>
          <div class="modal-section">
            <h3 class="modal-section-title">预防措施</h3>
            <div class="modal-list-item">{{ item.prevention }}</div>
          </div>
          <div class="modal-section">
            <h3 class="modal-section-title">流行季节</h3>
            <div class="modal-list-item">{{ item.season }}</div>
          </div>
          <div class="modal-section">
            <h3 class="modal-section-title">影响作物</h3>
            <div class="modal-list-item">{{ item.affected_crops }}</div>
          </div>
          <div class="modal-section">
            <h3 class="modal-section-title">严重程度</h3>
            <div class="modal-list-item">{{ item.severity_level_display }}</div>
          </div>
          <div class="modal-divider"></div>
          <div class="modal-footer">
            <div class="modal-footer-item">
              <span class="modal-footer-label">创建人：</span>
              <span>{{ item.created_by_username }}</span>
            </div>
            <div class="modal-footer-item">
              <span class="modal-footer-label">创建时间：</span>
              <span>{{ item.created_at }}</span>
            </div>
            <div class="modal-footer-item">
              <span class="modal-footer-label">更新时间：</span>
              <span>{{ item.updated_at }}</span>
            </div>
          </div>
        </template>
        <template v-else>
          <div style="text-align:center;color:#888;">暂无数据</div>
        </template>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'
import type { diseaseInfoRes } from '@/util/types'
defineProps<{ show: boolean; item: diseaseInfoRes | null }>()
const emits = defineEmits(['close'])
const onClose = () => {
  emits('close')
}
</script>

<style scoped lang="scss">
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}
.modal {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  width: 600px;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
}
.close-btn {
  position: absolute;
  right: 12px;
  top: 12px;
  background: transparent;
  border: none;
  font-size: 24px;
  cursor: pointer;
}
.category {
  display: inline-block;
  background: #34d97b;
  color: #fff;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 14px;
  margin-bottom: 8px;
}
.beautified-modal {
  padding: 32px 24px 32px 24px;
}
.modal-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
  margin-top: 10px;
}
.modal-category {
  font-size: 16px;
  color: #4caf50;
  margin-bottom: 16px;
}
.modal-desc {
  font-size: 15px;
  color: #333;
  margin-bottom: 18px;
}
.modal-section-title {
  font-size: 18px;
  font-weight: 600;
  margin: 18px 0 8px 0;
}
.modal-list {
  margin-bottom: 18px;
  padding-left: 18px;
}
.modal-list-item {
  font-size: 15px;
  margin-bottom: 6px;
}
.modal-treatment {
  font-size: 15px;
  color: #222;
  margin-bottom: 10px;
}
.upgraded-modal {
  box-shadow: 0 8px 32px rgba(60, 60, 120, 0.18);
  border-radius: 18px;
  background: linear-gradient(135deg, #f8fafc 80%, #e6f7ff 100%);
  padding: 36px 32px 32px 32px;
  min-width: 420px;
  max-width: 680px;
  border: 1px solid #e0e7ef;
}
.modal-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 10px;
}
.modal-title {
  font-size: 28px;
  font-weight: 700;
  color: #222;
  margin-bottom: 0;
  margin-top: 0;
}
.modal-category-tag {
  background: #34d97b;
  color: #fff;
  padding: 4px 14px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(52,217,123,0.08);
}
.modal-desc {
  font-size: 16px;
  color: #444;
  margin-bottom: 18px;
  line-height: 1.7;
}
.modal-divider {
  height: 1px;
  background: linear-gradient(90deg, #e0e7ef 60%, #c3e6cb 100%);
  margin: 18px 0;
  border-radius: 2px;
}
.modal-section {
  margin-bottom: 12px;
}
.modal-section-title {
  font-size: 18px;
  font-weight: 600;
  color: #2e7d32;
  margin: 10px 0 6px 0;
}
.modal-list-item {
  font-size: 15px;
  color: #222;
  margin-bottom: 2px;
  padding-left: 8px;
  line-height: 1.6;
}
.modal-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 18px;
  font-size: 14px;
  color: #666;
}
.modal-footer-item {
  display: flex;
  align-items: center;
  gap: 4px;
}
.modal-footer-label {
  font-weight: 500;
  color: #4caf50;
}
.close-btn {
  position: absolute;
  right: 18px;
  top: 18px;
  background: transparent;
  border: none;
  font-size: 28px;
  color: #888;
  cursor: pointer;
  transition: color 0.2s;
}
.close-btn:hover {
  color: #34d97b;
}
</style>

<style>
.modal-fade-enter-active, .modal-fade-leave-active {
  transition: opacity 0.35s;
}
.modal-fade-enter-from, .modal-fade-leave-to {
  opacity: 0;
}
.modal-fade-enter-to, .modal-fade-leave-from {
  opacity: 1;
}
</style>
