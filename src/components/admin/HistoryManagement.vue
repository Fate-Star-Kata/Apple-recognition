<template>
  <div>
    <h3 style="font-size:22px;font-weight:bold;margin-bottom:18px;">识别历史管理</h3>
    <div style="margin-bottom: 16px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;">
      <input v-model="historyFilterDisease" placeholder="搜索病虫害名称" style="padding:6px 14px;width:200px;border-radius:6px;border:1px solid #e0e0e0;" />
      <span style="margin-left:8px;">最低置信度：</span>
      <input type="range" v-model.number="historyFilterConfidence" min="0" max="1" step="0.1" style="width:120px;" />
      <span style="width:40px;text-align:center;">{{ historyFilterConfidence }}</span>
      <input v-model="historyFilterDateStart" type="date" style="padding:6px 14px;width:160px;border-radius:6px;border:1px solid #e0e0e0;" />
      <span style="margin:0 4px;">至</span>
      <input v-model="historyFilterDateEnd" type="date" style="padding:6px 14px;width:160px;border-radius:6px;border:1px solid #e0e0e0;" />
    </div>
    <table class="simple-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>用户</th>
          <th>病虫害名称</th>
          <th>分类</th>
          <th>置信度</th>
          <th>识别时间</th>
          <th>是否正确</th>
          <th>反馈</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="historyItem in filteredHistory" :key="historyItem.id">
          <td>{{ historyItem.id }}</td>
          <td>{{ historyItem.username || '匿名' }}</td>
          <td>{{ historyItem.disease_name }}</td>
          <td>{{ historyItem.disease_category }}</td>
          <td>{{ historyItem.confidence > 1 ? historyItem.confidence.toFixed(1) : (historyItem.confidence * 100).toFixed(1) }}%</td>
          <td>{{ historyItem.recognition_time }}</td>
          <td>
            <template v-if="editHistoryId === historyItem.id">
              <select v-model="editHistoryCorrect">
                <option :value="true">正确</option>
                <option :value="false">错误</option>
                <option :value="null">未知</option>
              </select>
            </template>
            <template v-else>
              {{ historyItem.is_correct === true ? '正确' : historyItem.is_correct === false ? '错误' : '未知' }}
            </template>
          </td>
          <td>
            <template v-if="editHistoryId === historyItem.id">
              <input v-model="editHistoryFeedback" style="width:150px;border:2px solid #409eff;background:#eaf6ff;" />
            </template>
            <template v-else>
              {{ historyItem.feedback || '无' }}
            </template>
          </td>
          <td>
            <button v-if="editHistoryId !== historyItem.id" @click="startEditHistory(historyItem)">编辑</button>
            <button v-else @click="submitEditHistory(historyItem)">完成</button>
            <button @click="viewHistoryDetail(historyItem.id)">详情</button>
            <button @click="deleteHistoryHandler(historyItem.id)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { updateHistory, deleteHistory } from '@/util/Api/information'
import { ElMessage } from 'element-plus'

// 历史记录接口定义
interface History {
  id: number
  user: number
  username: string
  image: string
  disease: number
  disease_name: string
  disease_category: string
  confidence: number
  recognition_time: string
  ip_address?: string
  user_agent?: string
  is_correct: boolean | null
  feedback: string | null
}

// Props
interface Props {
  histories: History[]
}

const props = defineProps<Props>()
// Emits
const emit = defineEmits(['refresh-histories', 'view-history-detail'])

// 筛选相关
const historyFilterDisease = ref('')
const historyFilterConfidence = ref(0)
const historyFilterDateStart = ref('')
const historyFilterDateEnd = ref('')

// 编辑历史相关
const editHistoryId = ref<number | null>(null)
const editHistoryCorrect = ref<boolean | null>(null)
const editHistoryFeedback = ref('')

// 筛选后的历史列表
const filteredHistory = computed(() => {
  let filtered = props.histories

  if (historyFilterDisease.value) {
    filtered = filtered.filter(history =>
      history.disease_name.toLowerCase().includes(historyFilterDisease.value.toLowerCase())
    )
  }

  if (historyFilterConfidence.value > 0) {
    filtered = filtered.filter(history => {
      const conf = history.confidence > 1 ? history.confidence / 100 : history.confidence
      return conf >= historyFilterConfidence.value
    })
  }

  if (historyFilterDateStart.value) {
    filtered = filtered.filter(history => {
      const historyDate = new Date(history.recognition_time).toISOString().split('T')[0]
      return historyDate >= historyFilterDateStart.value
    })
  }

  if (historyFilterDateEnd.value) {
    filtered = filtered.filter(history => {
      const historyDate = new Date(history.recognition_time).toISOString().split('T')[0]
      return historyDate <= historyFilterDateEnd.value
    })
  }

  return filtered
})

// 开始编辑历史
const startEditHistory = (historyItem: History) => {
  editHistoryId.value = historyItem.id
  editHistoryCorrect.value = historyItem.is_correct
  editHistoryFeedback.value = historyItem.feedback || ''
}

// 提交编辑历史
const submitEditHistory = async (historyItem: History) => {
  try {
    await updateHistory(historyItem.id, {
      is_correct: editHistoryCorrect.value,
      feedback: editHistoryFeedback.value
    })
    ElMessage.success('历史记录更新成功')
    editHistoryId.value = null
    emit('refresh-histories')
  } catch (error) {
    console.error('更新历史记录失败:', error)
    ElMessage.error('更新历史记录失败')
  }
}

// 查看历史详情
const viewHistoryDetail = (historyId: number) => {
  emit('view-history-detail', historyId)
}

// 删除历史记录
const deleteHistoryHandler = async (historyId: number) => {
  if (confirm('确定要删除这条历史记录吗？')) {
    try {
      await deleteHistory(historyId)
      ElMessage.success('历史记录删除成功')
      emit('refresh-histories')
    } catch (error) {
      console.error('删除历史记录失败:', error)
      ElMessage.error('删除历史记录失败')
    }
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

.simple-table button {
  padding: 4px 12px;
  margin: 0 4px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.simple-table button:first-child {
  background: #409eff;
  color: #fff;
}

.simple-table button:first-child:hover {
  background: #337ecc;
}

.simple-table button:nth-child(2) {
  background: #909399;
  color: #fff;
}

.simple-table button:nth-child(2):hover {
  background: #82848a;
}

.simple-table button:last-child {
  background: #f56c6c;
  color: #fff;
}

.simple-table button:last-child:hover {
  background: #dd6161;
}

.simple-table select {
  padding: 4px 8px;
  border: 2px solid #409eff;
  background: #eaf6ff;
  border-radius: 4px;
  font-size: 14px;
}

.simple-table input {
  padding: 4px 8px;
  border: 2px solid #409eff;
  background: #eaf6ff;
  border-radius: 4px;
  font-size: 14px;
}
</style>
