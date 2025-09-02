<template>
  <div class="realtime-detection-container">
    <div class="header">
      <span class="icon-title">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M4 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" stroke="#666" stroke-width="1.5" />
          <rect x="3" y="8" width="14" height="8" rx="2" stroke="#666" stroke-width="1.5" />
          <circle cx="10" cy="12" r="2" stroke="#666" stroke-width="1.5" />
        </svg>
      </span>
      <span class="title">实时摄像头检测</span>
    </div>
    <div class="controls">
      <div class="slider-group">
        <span>置信度阈值：</span>
        <input type="range" min="0" max="1" step="0.01" v-model="confidence" style="width: 120px" />
        <span class="confidence-value">{{ confidence }}</span>
      </div>
      <div class="interval-group">
        <span>检测间隔：</span>
        <select v-model="interval" style="width: 120px">
          <option value="1000">1秒</option>
          <option value="2000">2秒</option>
          <option value="5000">5秒</option>
        </select>
      </div>
      <div class="status-group">
        <span>连接状态：</span>
        <div class="status-indicator">
          <div
            class="status-dot"
            :class="{ connected: wsConnected, disconnected: !wsConnected }"
          ></div>
          <span class="status-text">{{ wsConnected ? 'WebSocket已连接' : 'WebSocket未连接' }}</span>
        </div>
      </div>
      <div class="device-group">
        <span>摄像头设备：</span>
        <select v-model="selectedDeviceId" @change="switchCamera" style="width: 200px">
          <option value="">选择摄像头设备</option>
          <option v-for="device in videoDevices" :key="device.deviceId" :value="device.deviceId">
            {{ device.label || `摄像头 ${device.deviceId.slice(0, 8)}` }}
          </option>
        </select>
        <button @click="refreshDevices" class="refresh-btn">刷新设备</button>
      </div>
    </div>
    <div class="main-content">
      <div class="camera-area">
        <div v-if="cameraActive" class="camera-preview">
          <video ref="videoRef" autoplay playsinline muted width="100%" height="320"></video>
        </div>
        <div v-else class="camera-placeholder" @click="startCamera">
          <svg width="64" height="64" fill="#bbb" viewBox="0 0 1024 1024">
            <circle cx="512" cy="512" r="320" fill="#222" />
            <path
              d="M512 384a128 128 0 1 0 0 256 128 128 0 0 0 0-256zm0 192a64 64 0 1 1 0-128 64 64 0 0 1 0 128z"
              fill="#bbb"
            />
          </svg>
          <div>点击开启摄像头进行实时检测</div>
        </div>
      </div>
      <div class="result-area">
        <div class="result-title">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 17V3h14v14H3z" stroke="#666" stroke-width="1.5" />
            <path d="M7 13l2-2 2 2 2-2" stroke="#409EFF" stroke-width="1.5" />
          </svg>
          <span>实时结果</span>
        </div>
        <div class="result-content">
          <div v-if="!result || result.length === 0" class="empty-result">
            <span>开启摄像头开始实时检测</span>
          </div>
          <div v-else>
            <div v-for="(item, idx) in result" :key="idx" class="result-item">
              <span>{{ item.label }}</span>
              <span class="score">{{ item.score }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="action-btns">
      <button class="start-btn" @click="startCamera" :disabled="cameraActive">
        <icon_start :size="20" :color="'#fff'" style="vertical-align: middle; margin-right: 6px" />
        启用摄像头
      </button>
      <button class="stop-btn" @click="stopCamera" :disabled="!cameraActive">
        <icon_pause :size="20" :color="'#fff'" style="vertical-align: middle; margin-right: 6px" />
        关闭摄像头
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import icon_start from '@/components/icon/icon_start.vue'
import icon_pause from '@/components/icon/icon_pause.vue'
import {
  initWebSocket,
  closeWebSocket,
  startVideoCapture,
  stopVideoCapture,
} from '@/util/websocket'
import { ElMessage } from 'element-plus'

// 定义检测结果项的接口
interface DetectionItem {
  label: string
  score: string
}

// 定义检测数据的接口
interface DetectionData {
  chinese_name?: string
  label?: string
  class_name?: string
  confidence?: number
  score?: number | string
}

// 定义WebSocket消息的接口
interface WebSocketMessage {
  type: string
  detections?: DetectionData[]
  data?: {
    detections?: DetectionData[]
  }
  detection?: DetectionData
  result?: DetectionData[]
}

// 定义视频设备的接口
interface VideoDevice {
  deviceId: string
  label: string
  kind: string
}

const confidence = ref(0.6)
const interval = ref('1000')
const cameraActive = ref(false)
const result = ref<DetectionItem[] | null>(null)
const videoRef = ref<HTMLVideoElement | null>(null)
const wsConnected = ref(false)
const videoDevices = ref<VideoDevice[]>([])
const selectedDeviceId = ref('')
const permissionStatus = ref('unknown')
let stream: MediaStream | null = null
// 检查摄像头权限
async function checkCameraPermission() {
  try {
    const permission = await navigator.permissions.query({ name: 'camera' as PermissionName })
    permissionStatus.value = permission.state
    console.log('摄像头权限状态:', permission.state)
    return permission.state === 'granted'
  } catch (e) {
    console.error('查询摄像头权限失败:', e)
    console.log('无法查询权限状态，尝试直接获取摄像头')
    return true // 如果无法查询权限，尝试直接获取
  }
}

// 获取可用的视频设备
async function getVideoDevices() {
  try {
    const devices = await navigator.mediaDevices.enumerateDevices()
    videoDevices.value = devices.filter((device) => device.kind === 'videoinput') as VideoDevice[]
    console.log('可用摄像头设备:', videoDevices.value)

    // 如果没有选中设备且有可用设备，选择第一个
    if (!selectedDeviceId.value && videoDevices.value.length > 0) {
      selectedDeviceId.value = videoDevices.value[0].deviceId
    }
  } catch (error) {
    console.error('获取设备列表失败:', error)
    ElMessage.error('获取摄像头设备列表失败')
  }
}

// 刷新设备列表
async function refreshDevices() {
  await getVideoDevices()
  ElMessage.success('设备列表已刷新')
}

// 切换摄像头设备
async function switchCamera() {
  if (cameraActive.value) {
    stopCamera()
    await new Promise((resolve) => setTimeout(resolve, 100)) // 等待一下再启动
    startCamera()
  }
}

async function startCamera() {
  if (cameraActive.value) return

  try {
    // 检查权限
    const hasPermission = await checkCameraPermission()
    if (!hasPermission && permissionStatus.value === 'denied') {
      ElMessage.error('摄像头权限被拒绝，请在浏览器设置中允许摄像头访问')
      return
    }

    // 获取设备列表
    await getVideoDevices()

    // 构建媒体约束
    const constraints: MediaStreamConstraints = {
      video: selectedDeviceId.value
        ? { deviceId: { exact: selectedDeviceId.value } }
        : { facingMode: 'user' }, // 默认前置摄像头
    }

    console.log('请求摄像头，约束条件:', constraints)

    const s = await navigator.mediaDevices.getUserMedia(constraints)
    stream = s
    cameraActive.value = true

    // 等待DOM渲染出<video/>元素
    await nextTick()

    if (videoRef.value) {
      videoRef.value.srcObject = stream

      // 等待视频元数据加载
      videoRef.value.onloadedmetadata = () => {
        console.log(
          '视频元数据已加载，尺寸:',
          videoRef.value?.videoWidth,
          'x',
          videoRef.value?.videoHeight,
        )
      }

      // 确保视频开始播放
      try {
        await videoRef.value.play()
        console.log('视频播放成功')
        ElMessage.success('摄像头启动成功')
      } catch (playError) {
        console.error('视频播放失败:', playError)
        ElMessage.error('视频播放失败，请检查浏览器设置')
      }
    } else {
      console.warn('videoRef 尚未就绪，无法绑定流')
    }

    // 连接WebSocket服务
    connectWebSocket()
  } catch (err: unknown) {
    console.error('获取摄像头失败:', err)
    let errorMessage = '无法访问摄像头'

    if (err instanceof Error) {
      if (err.name === 'NotAllowedError') {
        errorMessage = '摄像头权限被拒绝，请允许网站访问摄像头'
      } else if (err.name === 'NotFoundError') {
        errorMessage = '未找到摄像头设备'
      } else if (err.name === 'NotReadableError') {
        errorMessage = '摄像头被其他应用占用'
      } else if (err.name === 'OverconstrainedError') {
        errorMessage = '指定的摄像头设备不可用，请选择其他设备'
      } else if (err.name === 'SecurityError') {
        errorMessage = '非安全上下文下无法访问摄像头，请使用 https 或 localhost 访问'
      }
    }

    ElMessage.error(errorMessage)
    permissionStatus.value = 'denied'
  }
}
function stopCamera() {
  if (stream) {
    stream.getTracks().forEach((track) => track.stop())
    stream = null
  }
  cameraActive.value = false
  result.value = null

  // 停止视频帧捕获
  stopVideoCapture()

  // 关闭WebSocket连接
  closeWebSocket()
  wsConnected.value = false
}

// WebSocket连接函数
function connectWebSocket() {
  const wsUrl = 'ws://192.168.124.3:8765'

  const onMessage = (event: MessageEvent) => {
    try {
      const data: WebSocketMessage = JSON.parse(event.data)
      console.log('收到WebSocket消息:', data)

      if (data.type === 'detection_result') {
        // 处理检测结果：兼容多种返回结构
        let items: DetectionData[] = []
        if (Array.isArray(data.detections)) {
          items = data.detections
        } else if (Array.isArray(data.data?.detections)) {
          items = data.data.detections
        } else if (data.detection && typeof data.detection === 'object') {
          items = [data.detection]
        } else if (Array.isArray(data.result)) {
          items = data.result
        } else {
          items = []
        }

        result.value = items.map((det: DetectionData) => {
          const label = det.chinese_name || det.label || det.class_name || '未知'
          const score =
            typeof det.confidence === 'number' ? det.confidence.toFixed(3) : (det.score ?? '-')
          return { label, score: String(score) }
        })
      }
    } catch (error) {
      console.error('解析WebSocket消息失败:', error)
    }
  }

  const onOpen = () => {
    wsConnected.value = true
    ElMessage.success('WebSocket连接成功')
    console.log('WebSocket连接已建立')

    // 连接成功后开始发送视频帧
    if (videoRef.value) {
      startVideoFrameCapture()
    }
  }

  const onClose = () => {
    wsConnected.value = false
    console.log('WebSocket连接已关闭')
  }

  initWebSocket(wsUrl, onMessage, onOpen, onClose)
}

// 开始视频帧捕获和发送
function startVideoFrameCapture() {
  if (videoRef.value && wsConnected.value) {
    // 每秒6帧的频率发送视频帧
    const fps = 6
    const sendDataTemplate = {
      type: 'image_detection',
    }

    startVideoCapture(videoRef.value, fps, sendDataTemplate)
    console.log(videoRef.value, fps, sendDataTemplate)
  }
}

// 页面加载时获取设备列表
onMounted(() => {
  getVideoDevices()
})
</script>
<style scoped>
.realtime-detection-container {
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
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #222;
}

.icon-title {
  margin-right: 10px;
}

.controls {
  display: flex;
  gap: 40px;
  margin-bottom: 28px;
  background: #f4f8fb;
  border-radius: 8px;
  padding: 16px 24px;
}

.slider-group,
.interval-group,
.status-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.confidence-value {
  color: #409eff;
  font-weight: 600;
  font-size: 1.1rem;
}

.main-content {
  display: flex;
  gap: 40px;
}

.camera-area {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 240px;
}

.camera-preview {
  width: 100%;
  background: #222;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.camera-placeholder {
  width: 100%;
  height: 320px;
  background: linear-gradient(135deg, #222 60%, #333 100%);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #bbb;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: background 0.2s;
}

.camera-placeholder:hover {
  background: linear-gradient(135deg, #333 60%, #222 100%);
  color: #eee;
}

.result-area {
  flex: 1;
  background: #f8faff;
  border-radius: 12px;
  padding: 20px;
  min-height: 240px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.result-title {
  display: flex;
  align-items: center;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #409eff;
}

.result-content {
  min-height: 120px;
}

.result-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
  font-size: 1.05rem;
}

.score {
  color: #409eff;
  font-weight: 600;
}

.action-btns {
  margin-top: 36px;
  display: flex;
  gap: 32px;
  justify-content: center;
}

.start-btn {
  background: linear-gradient(90deg, #27ae60 60%, #2ecc71 100%);
  color: #fff;
  border: none;
  border-radius: 32px;
  padding: 14px 48px;
  font-size: 1.25rem;
  cursor: pointer;
  transition: background 0.2s;
  box-shadow: 0 2px 8px rgba(39, 174, 96, 0.08);
}

.start-btn:disabled {
  background: #b2dfdb;
  cursor: not-allowed;
}

.stop-btn {
  background: linear-gradient(90deg, #e74c3c 60%, #ff6f61 100%);
  color: #fff;
  border: none;
  border-radius: 32px;
  padding: 14px 48px;
  font-size: 1.25rem;
  cursor: pointer;
  transition: background 0.2s;
  box-shadow: 0 2px 8px rgba(231, 76, 60, 0.08);
}

.stop-btn:disabled {
  background: #ffcfcf;
  cursor: not-allowed;
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.status-dot.connected {
  background: #52c41a;
  box-shadow: 0 0 8px rgba(82, 196, 26, 0.4);
}

.status-dot.disconnected {
  background: #ff4d4f;
  box-shadow: 0 0 8px rgba(255, 77, 79, 0.4);
}

.status-text {
  font-size: 14px;
  font-weight: 500;
}

.status-group .status-text {
  color: #666;
}

.status-group .connected + .status-text {
  color: #52c41a;
}

.status-group .disconnected + .status-text {
  color: #ff4d4f;
}

.device-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.device-group span {
  font-size: 14px;
  color: #666;
  white-space: nowrap;
}

.device-group select {
  padding: 4px 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.refresh-btn {
  padding: 4px 12px;
  background: #409eff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  transition: background-color 0.3s;
}

.refresh-btn:hover {
  background: #337ecc;
}
</style>
