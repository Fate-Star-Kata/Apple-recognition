<template>
  <div class="video-detection-container">
    <div class="header">
      <span class="icon-title">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M3 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5z" stroke="#666"
            stroke-width="1.5" />
          <rect x="7" y="7" width="6" height="6" rx="1" stroke="#666" stroke-width="1.5" />
        </svg>
      </span>
      <span class="title">视频识别检测</span>
    </div>
    <div class="controls">
      <div class="slider-group">
        <span>置信度阈值：</span>
        <input type="range" min="0" max="1" step="0.01" v-model="confidence" style="width:120px" />
        <span class="confidence-value">{{ confidence }}</span>
      </div>
      <div class="freq-group">
        <span>检测频率：</span>
        <select v-model="frequency" style="width:120px">
          <option value="5">每秒5帧</option>
          <option value="2">每秒2帧</option>
          <option value="1">每秒1帧</option>
        </select>
      </div>
    </div>
    <div class="main-content">
      <div class="upload-area">
        <ReceiveFiles model="video" :allowSuffix="['mp4', 'avi', 'mov']" :max-size="1024 * 1024 * 100"
          @file-selected="handleFile" />
        <div class="video-preview" v-if="videoUrl">
          <video :src="videoUrl" controls width="100%" height="320" />
          <div class="video-actions" v-if="originalFile">
            <button class="download-btn" @click="downloadOriginalVideo">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round" />
                <polyline points="7,10 12,15 17,10" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                  stroke-linejoin="round" />
                <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
              下载原视频
            </button>
          </div>
        </div>
        <div v-else class="video-placeholder">
          <svg width="64" height="64" fill="#bbb" viewBox="0 0 1024 1024">
            <rect x="192" y="256" width="640" height="512" rx="32" fill="#222" />
            <path d="M512 448v128l96-64-96-64z" fill="#bbb" />
          </svg>
          <div>请选择视频文件进行识别</div>
        </div>
      </div>
      <div class="result-area">
        <div class="result-title">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 17V3h14v14H3z" stroke="#666" stroke-width="1.5" />
            <path d="M7 13l2-2 2 2 2-2" stroke="#409EFF" stroke-width="1.5" />
          </svg>
          <span>识别结果</span>
        </div>
        <div class="result-content">
          <div v-if="!result" class="empty-result">
            <span>请上传视频进行识别</span>
          </div>
          <div v-else>
            <div class="detection-info">
              <div class="info-item">
                <span class="label">检测对象数量：</span>
                <span class="value">{{ result.detected_objects }}</span>
              </div>
              <div class="info-item">
                <span class="label">置信度阈值：</span>
                <span class="value">{{ result.threshold }}</span>
              </div>
              <div class="info-item">
                <span class="label">处理帧数：</span>
                <span class="value">{{ result.processed_frames }}/{{ result.total_frames }}</span>
              </div>
              <div class="info-item">
                <span class="label">处理速度：</span>
                <span class="value">{{ result.fps?.toFixed(2) }} FPS</span>
              </div>
            </div>

            <!-- 结果视频预览 -->
            <div class="result-video" v-if="result.result_video_url">
              <div class="result-video-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <polygon points="23 7 16 12 23 17 23 7" stroke="#409EFF" stroke-width="2" stroke-linecap="round"
                    stroke-linejoin="round" />
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2" stroke="#409EFF" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span>检测结果视频</span>
              </div>
              <video :src="serverPath + result.result_video_url" controls width="100%" height="240"
                style="border-radius: 8px; margin-top: 8px;" />
              <div class="result-video-actions">
                <button class="download-btn result-download" @click="downloadResultVideo">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" stroke-width="2"
                      stroke-linecap="round" stroke-linejoin="round" />
                    <polyline points="7,10 12,15 17,10" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                      stroke-linejoin="round" />
                    <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" stroke-width="2"
                      stroke-linecap="round" />
                  </svg>
                  下载结果视频
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { detectVideo } from '@/util/Api/yolo'
import ReceiveFiles from '@/components/generic/ReceiveFiles.vue'
// 从环境变量中获取服务器路径
const serverPath = import.meta.env.VITE_API_URL;
const confidence = ref(0.7)
const frequency = ref('5')
const videoUrl = ref('')
const result = ref(null)
const originalFile = ref<File | null>(null)

function handleFile(file: File) {
  videoUrl.value = URL.createObjectURL(file)
  originalFile.value = file
  result.value = null
  const formData = new FormData()
  formData.append('video', file)
  formData.append('confidence', confidence.value.toString())
  formData.append('frame_interval', frequency.value.toString())

  detectVideo(formData).then(res => {
    result.value = res.data
    ElMessage.success('识别成功')
  }).catch(err => {
    ElMessage.error(err.message)
  })
}

// 下载原视频
function downloadOriginalVideo() {
  if (originalFile.value) {
    const url = URL.createObjectURL(originalFile.value)
    const a = document.createElement('a')
    a.href = url
    a.download = originalFile.value.name
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    ElMessage.success('原视频下载成功')
  }
}

// 下载结果视频
function downloadResultVideo() {
  if (result.value?.download_url) {
    const a = document.createElement('a')
    a.href = result.value.download_url
    a.download = `detected_${originalFile.value?.name || 'result.mp4'}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    ElMessage.success('结果视频下载成功')
  }
}

</script>
<style scoped lang="scss">
@use '@/assets/styles/mixin.scss' as *;

.video-detection-container {
  @include layout;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  padding: 24px;
  margin-top: 16px;
  color: #333;
  height: 100%;
  overflow-y: auto;
  padding-bottom: 100px;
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
.freq-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.confidence-value {
  color: #409EFF;
  font-weight: 500;
}

.main-content {
  display: flex;
  gap: 32px;
}

.upload-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 220px;
}

.video-preview {
  margin-top: 16px;
  width: 100%;
  background: #222;
  border-radius: 8px;
  overflow: hidden;
}

.video-placeholder {
  margin-top: 16px;
  width: 100%;
  height: 320px;
  background: #222;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #bbb;
}

.result-area {
  flex: 1;
  background: #f8faff;
  border-radius: 8px;
  padding: 16px;
  min-height: 220px;
}

.result-title {
  display: flex;
  align-items: center;
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 12px;
  color: #409EFF;
}

.result-content {
  min-height: 120px;
}

.result-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.score {
  color: #409EFF;
  font-weight: 500;
}

.action-btns {
  margin-top: 32px;
  display: flex;
  gap: 24px;
  justify-content: center;
}

.start-btn {
  background: #27ae60;
  color: #fff;
  border: none;
  border-radius: 32px;
  padding: 12px 40px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background 0.2s;
}

.start-btn:disabled {
  background: #b2dfdb;
  cursor: not-allowed;
}

.stop-btn {
  background: #e74c3c;
  color: #fff;
  border: none;
  border-radius: 32px;
  padding: 12px 40px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background 0.2s;
}

.stop-btn:disabled {
  background: #ffcfcf;
  cursor: not-allowed;
}

.video-actions {
  margin-top: 12px;
  display: flex;
  justify-content: center;
}

.download-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #409EFF;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.download-btn:hover {
  background: #337ecc;
  transform: translateY(-1px);
}

.download-btn:active {
  transform: translateY(0);
}

.detection-info {
  margin-bottom: 20px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.info-item:last-child {
  border-bottom: none;
}

.info-item .label {
  color: #666;
  font-size: 14px;
}

.info-item .value {
  color: #409EFF;
  font-weight: 500;
  font-size: 14px;
}

.result-video {
  margin-top: 20px;
  padding: 16px;
  background: white;
  border-radius: 8px;
  border: 1px solid #e6f7ff;
}

.result-video-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 500;
  color: #409EFF;
  margin-bottom: 8px;
}

.result-video-actions {
  margin-top: 12px;
  display: flex;
  justify-content: center;
}

.result-download {
  background: #52c41a;
}

.result-download:hover {
  background: #389e0d;
}
</style>
