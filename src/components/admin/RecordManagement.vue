<template>
  <div>
    <h3 style="font-size:22px;font-weight:bold;margin-bottom:18px;">识别记录</h3>
    <div style="margin-bottom: 16px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;">
      <select v-model="filterType" style="padding:6px 14px;width:120px;border-radius:6px;border:1px solid #e0e0e0;">
        <option value="">全部类型</option>
        <option v-for="type in recordTypeOptions" :key="type" :value="type">{{ type }}</option>
      </select>
      <select v-model="filterModel" style="padding:6px 14px;width:120px;border-radius:6px;border:1px solid #e0e0e0;">
        <option value="">全部模型</option>
        <option v-for="model in recordModelOptions" :key="model" :value="model">{{ model }}</option>
      </select>
      <span style="margin-left:8px;">置信度：</span>
      <input type="range" v-model.number="filterConfidence" min="0" max="1" step="0.1" style="width:120px;" />
      <span style="width:40px;text-align:center;">{{ filterConfidence }}</span>
      <input v-model="filterDateStart" type="date" style="padding:6px 14px;width:160px;border-radius:6px;border:1px solid #e0e0e0;" />
      <span style="margin:0 4px;">至</span>
      <input v-model="filterDateEnd" type="date" style="padding:6px 14px;width:160px;border-radius:6px;border:1px solid #e0e0e0;" />
    </div>
    <table class="simple-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>类型</th>
          <th>文件名</th>
          <th>模型</th>
          <th>置信度</th>
          <th>识别时间</th>
          <th>预览</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="record in filteredRecords" :key="record.id">
          <td>{{ record.id }}</td>
          <td>{{ record.detection_type_display || record.recognition_type || record.detection_type }}</td>
          <td>
            <span
              @click="copyFileName(record.file_path || record.file_name)"
              :title="record.file_path || record.file_name"
              class="filename-cell"
            >
              {{ truncateFileName(record.file_path || record.file_name) }}
            </span>
          </td>
          <td>{{ typeof record.model_used === 'object' ? record.model_used?.name : record.model_used }}</td>
          <td>{{
            (() => {
              const conf = record.confidence_threshold || record.confidence || record.confidence_avg;
              return conf > 1 ? conf.toFixed(1) + '%' : (conf * 100).toFixed(1) + '%';
            })()
          }}</td>
          <td>{{ record.created_at }}</td>
          <td>
            <button @click="previewFile(record.file_path || record.file_name)" class="btn btn-primary">预览</button>
          </td>
          <td>
            <button @click="viewRecordDetail(record.id)" class="btn btn-info">详情</button>
            <button @click="editRecord(record)" class="btn btn-warning">编辑</button>
            <button @click="deleteRecord(record.id)" class="btn btn-danger">删除</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- 文件预览对话框 -->
    <div v-if="previewFileUrl">
      <div class="preview-dialog-mask" @click="previewFileUrl = ''"></div>
      <div class="preview-dialog file-preview">
        <img :src="previewFileUrl" alt="预览文件" style="max-width:100%;max-height:100%;object-fit:contain;" />
        <button @click="previewFileUrl = ''" class="close-btn">×</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'

// 记录接口定义
interface Record {
  id: number
  detection_type_display?: string
  recognition_type?: string
  detection_type?: string
  file_path?: string
  file_name?: string
  model_used?: {
    name: string
  } | string
  confidence_threshold?: number
  confidence?: number
  confidence_avg?: number
  created_at: string
}

// Props
interface Props {
  records: Record[]
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits(['view-record-detail', 'edit-record', 'delete-record', 'preview-file'])

// 筛选相关
const filterType = ref('')
const filterModel = ref('')
const filterConfidence = ref(0)
const filterDateStart = ref('')
const filterDateEnd = ref('')

// 文件预览
const previewFileUrl = ref('')

// 记录类型选项
const recordTypeOptions = computed((): string[] => {
  const types = new Set<string>()
  props.records.forEach(record => {
    const type = record.detection_type_display || record.recognition_type || record.detection_type
    if (type) types.add(type)
  })
  return Array.from(types)
})

// 记录模型选项
const recordModelOptions = computed((): string[] => {
  const models = new Set<string>()
  props.records.forEach(record => {
    const model = typeof record.model_used === 'object' ? record.model_used?.name : record.model_used
    if (model) models.add(model)
  })
  return Array.from(models)
})

// 筛选后的记录列表
const filteredRecords = computed(() => {
  let filtered = props.records
  
  if (filterType.value) {
    filtered = filtered.filter(record => {
      const type = record.detection_type_display || record.recognition_type || record.detection_type
      return type === filterType.value
    })
  }
  
  if (filterModel.value) {
    filtered = filtered.filter(record => {
      const model = typeof record.model_used === 'object' ? record.model_used?.name : record.model_used
      return model === filterModel.value
    })
  }
  
  if (filterConfidence.value > 0) {
    filtered = filtered.filter(record => {
      const conf = record.confidence_threshold || record.confidence || record.confidence_avg
      const normalizedConf = conf > 1 ? conf / 100 : conf
      return normalizedConf >= filterConfidence.value
    })
  }
  
  if (filterDateStart.value) {
    filtered = filtered.filter(record => {
      const recordDate = new Date(record.created_at).toISOString().split('T')[0]
      return recordDate >= filterDateStart.value
    })
  }
  
  if (filterDateEnd.value) {
    filtered = filtered.filter(record => {
      const recordDate = new Date(record.created_at).toISOString().split('T')[0]
      return recordDate <= filterDateEnd.value
    })
  }
  
  return filtered
})

// 截断文件名
const truncateFileName = (fileName: string) => {
  if (!fileName) return ''
  const maxLength = 30
  if (fileName.length <= maxLength) return fileName
  return fileName.substring(0, maxLength) + '...'
}

// 复制文件名
const copyFileName = async (fileName: string) => {
  try {
    await navigator.clipboard.writeText(fileName)
    ElMessage.success('文件名已复制到剪贴板')
  } catch (error) {
    console.error('复制失败:', error)
    ElMessage.error('复制失败')
  }
}

// 预览文件
const previewFile = (filePath: string) => {
  if (filePath) {
    previewFileUrl.value = filePath
    emit('preview-file', filePath)
  }
}

// 查看记录详情
const viewRecordDetail = (recordId: number) => {
  emit('view-record-detail', recordId)
}

// 编辑记录
const editRecord = (record: Record) => {
  emit('edit-record', record)
}

// 删除记录
const deleteRecord = (recordId: number) => {
  if (confirm('确定要删除这条记录吗？')) {
    emit('delete-record', recordId)
  }
}
</script>

<style scoped lang="scss">
.simple-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin-bottom: 24px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  border-radius: 8px;
  overflow: hidden;
}

.simple-table th, .simple-table td {
  border-bottom: 1px solid #e0e0e0;
  padding: 12px 16px;
  text-align: left;
  font-size: 15px;
}

.simple-table th {
  background: #f8f9fa;
  font-weight: 600;
  color: #333;
}

.simple-table tr:hover {
  background: #f5f5f5;
}

.filename-cell {
  cursor: pointer;
  color: #409eff;
  text-decoration: underline;
  transition: color 0.2s;
}

.filename-cell:hover {
  color: #337ecc;
}

.btn {
  padding: 4px 12px;
  margin: 0 4px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.btn-primary {
  background: #409eff;
  color: #fff;
}

.btn-primary:hover {
  background: #337ecc;
}

.btn-info {
  background: #909399;
  color: #fff;
}

.btn-info:hover {
  background: #82848a;
}

.btn-warning {
  background: #e6a23c;
  color: #fff;
}

.btn-warning:hover {
  background: #cf9236;
}

.btn-danger {
  background: #f56c6c;
  color: #fff;
}

.btn-danger:hover {
  background: #dd6161;
}

/* 对话框样式 */
.preview-dialog-mask {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  z-index: 1000;
}

.preview-dialog {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  z-index: 1001;
  max-width: 90vw;
  max-height: 90vh;
  overflow: auto;
}

.file-preview {
  padding: 20px;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 30px;
  height: 30px;
  border: none;
  background: rgba(0,0,0,0.5);
  color: #fff;
  border-radius: 50%;
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>