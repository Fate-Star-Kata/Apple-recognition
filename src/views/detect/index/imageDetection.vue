<template>
  <div class="image-detection-container">
    <div class="header">
      <span class="icon-title">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M3 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z"
            stroke="#666"
            stroke-width="1.5"
          />
          <circle cx="10" cy="10" r="3" stroke="#666" stroke-width="1.5" />
        </svg>
      </span>
      <span class="title">图片识别检测</span>
    </div>

    <!-- 控制区域 -->
    <div class="controls">
      <div class="slider-group">
        <span>置信度阈值：</span>
        <input type="range" min="0.1" max="1" step="0.1" v-model="confidence" style="width: 120px" />
        <span class="confidence-value">{{ confidence }}</span>
      </div>
      <div class="mode-group">
        <span>检测模式：</span>
        <select v-model="mode" style="width: 120px">
          <option value="precise">精准检测</option>
          <option value="fast">快速检测</option>
        </select>
      </div>
    </div>

    <!-- 主体内容 -->
    <div class="main-content">
      <!-- 上传区域 -->
      <div class="upload-area" v-if="!result">
        <ReceiveFiles model="image" :max-size="1024 * 1024 * 10" @file-selected="handleFile" />
      </div>

      <!-- 识别结果区域 -->
      <div class="result-area" v-else>
        <div class="result-left">
          <img :src="url + result.result_image_url" alt="识别结果" class="result-image" />
        </div>
        <div class="result-right">
          <div class="result-title">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 17V3h14v14H3z" stroke="#666" stroke-width="1.5" />
              <path d="M7 13l2-2 2 2 2-2" stroke="#409EFF" stroke-width="1.5" />
            </svg>
            <span>识别结果</span>
          </div>
          <div class="result-list">
            <div v-for="item in result.detections" :key="item.id" class="result-item">
              <span class="disease-name">{{ item.class_zh || item.class }}</span>
              <span class="confidence">{{ (item.confidence * 100).toFixed(2) }}%</span>
            </div>
          </div>

          <!-- 重新上传按钮 -->
          <div class="retry-upload">
            <button class="retry-btn" @click="retryUpload">重新上传</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { detectImage } from '@/util/Api/yolo'
import { ElMessage } from 'element-plus'
import ReceiveFiles from '@/components/generic/ReceiveFiles.vue'

// 检测结果接口定义
interface Detection {
  id: number
  class: string
  class_zh?: string
  confidence: number
}

interface DetectionResult {
  result_image_url: string
  detections: Detection[]
}

const confidence = ref(0.8)
const mode = ref('precise')
const result = ref<DetectionResult | null>(null)
const url = import.meta.env.VITE_API_BASE_URL

async function handleFile(file: File) {
  if (!beforeUpload(file)) return
  const formData = new FormData()
  formData.append('image', file)
  formData.append('confidence', confidence.value.toString())

  try {
    const res = await detectImage(formData)
    if (!res.data) throw new Error('识别失败')
    result.value = res.data
    ElMessage.success('识别成功')
    console.log('识别结果', res.data)
  } catch (err) {
    console.error('识别接口报错', err)
    ElMessage.error('识别失败')
  }
}

function beforeUpload(file: File) {
  const isImage =
    file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg'
  const isLt10M = file.size / 1024 / 1024 < 10
  if (!isImage) {
    ElMessage.error('仅支持 JPG/PNG/JPEG 格式图片！')
    return false
  }
  if (!isLt10M) {
    ElMessage.error('图片大小不能超过 10MB！')
    return false
  }
  return true
}

function retryUpload() {
  result.value = null
}
</script>

<style scoped>
.image-detection-container {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  padding: 24px;
  margin-top: 16px;
  color: #333;
}
.header {
  display: flex;
  align-items: center;
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 16px;
}
.icon-title {
  margin-right: 8px;
}
.controls {
  display: flex;
  gap: 32px;
  margin-bottom: 24px;
}
.slider-group,
.mode-group {
  display: flex;
  align-items: center;
  gap: 8px;
}
.confidence-value {
  color: #409eff;
  font-weight: 500;
}
.main-content {
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.upload-area {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  border: 2px dashed #409eff;
  border-radius: 8px;
  background: #f8faff;
}
.result-area {
  display: flex;
  gap: 24px;
}
.result-left {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}
.result-image {
  max-width: 100%;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
.result-right {
  flex: 1;
  background: #f8faff;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
}
.result-title {
  display: flex;
  align-items: center;
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 12px;
  color: #409eff;
  gap: 8px;
}
.result-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex-grow: 1;
}
.result-item {
  display: flex;
  justify-content: space-between;
  padding: 8px;
  background: #fff;
  border-radius: 6px;
  border: 1px solid #eee;
}
.disease-name {
  font-weight: 500;
}
.confidence {
  color: #409eff;
  font-weight: 500;
}
.retry-upload {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}
.retry-btn {
  padding: 8px 16px;
  background-color: #409eff;
  border: none;
  border-radius: 6px;
  color: white;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;
}
.retry-btn:hover {
  background-color: #66b1ff;
}
</style>
