<template>
  <div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
      <h3 style="font-size:22px;font-weight:bold;">病虫害管理</h3>
      <button @click="showAddDiseaseDialog = true" style="padding:8px 16px;background:#409eff;color:#fff;border:none;border-radius:4px;cursor:pointer;">添加病虫害</button>
    </div>
    <div style="margin-bottom: 16px;display:flex;gap:16px;align-items:center;">
      <select v-model="diseaseFilterCategory" style="padding:6px 14px;width:150px;border-radius:6px;border:1px solid #e0e0e0;">
        <option value="">全部分类</option>
        <option v-for="category in categories" :key="category.id" :value="category.name">{{ category.name }}</option>
      </select>
      <input v-model="diseaseFilter" placeholder="搜索病虫害名称" style="padding:6px 14px;width:200px;border-radius:6px;border:1px solid #e0e0e0;" />
    </div>
    <table class="simple-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>名称</th>
          <th>分类</th>
          <th>严重程度</th>
          <th>受影响作物</th>
          <th>图片</th>
          <th>创建时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="disease in filteredDiseases" :key="disease.id">
          <td>{{ disease.id }}</td>
          <td>{{ disease.name }}</td>
          <td>{{ disease.category_name }}</td>
          <td>{{ disease.severity_level_display }}</td>
          <td>{{ disease.affected_crops }}</td>
          <td>
            <template v-if="disease.image">
              <img :src="disease.image" alt="病虫害图片" style="width:40px;height:40px;object-fit:cover;border-radius:4px;cursor:pointer;" @click="previewImage(disease.image)" />
            </template>
            <template v-else>
              <span style="color:#999;font-size:12px;">无图片</span>
            </template>
          </td>
          <td>{{ formatDate(disease.created_at) }}</td>
          <td>
            <button @click="viewDiseaseDetail(disease.id)">详情</button>
            <button @click="editDiseaseHandler(disease)">编辑</button>
            <button @click="deleteDiseaseHandler(disease.id)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- 添加病虫害对话框 -->
    <div v-if="showAddDiseaseDialog">
      <div class="preview-dialog-mask" @click="showAddDiseaseDialog = false"></div>
      <div class="preview-dialog form-dialog">
        <div class="form-dialog-header">
          <h3>添加新病虫害</h3>
        </div>
        <div class="form-dialog-body">
          <div class="form-grid">
            <div class="form-field">
              <label class="required">病虫害名称</label>
              <input v-model="newDisease.name" class="form-input" placeholder="请输入病虫害名称" />
            </div>
            <div class="form-field">
              <label class="required">分类</label>
              <select v-model="newDisease.category" class="form-input">
                <option value="0">请选择分类</option>
                <option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option>
              </select>
            </div>
            <div class="form-field">
              <label>严重程度</label>
              <select v-model="newDisease.severity_level" class="form-input">
                <option value="1">轻微</option>
                <option value="2">中等</option>
                <option value="3">严重</option>
              </select>
            </div>
            <div class="form-field">
              <label>受影响作物</label>
              <input v-model="newDisease.affected_crops" class="form-input" placeholder="请输入受影响作物" />
            </div>
            <div class="form-field full-width">
              <label>描述</label>
              <textarea v-model="newDisease.description" class="form-textarea" placeholder="请输入病虫害描述"></textarea>
            </div>
            <div class="form-field full-width">
              <label>症状</label>
              <textarea v-model="newDisease.symptoms" class="form-textarea" placeholder="请输入症状描述"></textarea>
            </div>
            <div class="form-field full-width">
              <label>治疗方法</label>
              <textarea v-model="newDisease.treatment" class="form-textarea" placeholder="请输入治疗方法"></textarea>
            </div>
            <div class="form-field full-width">
              <label>预防措施</label>
              <textarea v-model="newDisease.prevention" class="form-textarea" placeholder="请输入预防措施"></textarea>
            </div>
            <div class="form-field">
              <label>发病季节</label>
              <input v-model="newDisease.season" class="form-input" placeholder="请输入发病季节" />
            </div>
            <div class="form-field">
              <label>是否启用</label>
              <select v-model="newDisease.is_active" class="form-input">
                <option :value="true">启用</option>
                <option :value="false">禁用</option>
              </select>
            </div>
          </div>
        </div>
        <div class="form-dialog-footer">
          <button @click="showAddDiseaseDialog = false" class="btn-cancel">取消</button>
          <button @click="submitAddDisease" class="btn-primary">确定</button>
        </div>
      </div>
    </div>

    <!-- 图片预览对话框 -->
    <div v-if="previewImageUrl">
      <div class="preview-dialog-mask" @click="previewImageUrl = ''"></div>
      <div class="preview-dialog image-preview">
        <img :src="previewImageUrl" alt="预览图片" style="max-width:100%;max-height:100%;object-fit:contain;" />
        <button @click="previewImageUrl = ''" class="close-btn">×</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { createDisease, deleteDisease } from '@/util/Api/information'
import { ElMessage } from 'element-plus'

// 定义接口
interface Category {
  id: number
  name: string
}

interface Disease {
  id: number
  name: string
  category_name: string
  severity_level_display: string
  affected_crops: string
  image?: string
  created_at: string
}

interface NewDisease {
  name: string
  category: number
  severity_level: number
  affected_crops: string
  description: string
  symptoms: string
  treatment: string
  prevention: string
  season: string
  is_active: boolean
}

// Props
interface Props {
  diseases: Disease[]
  categories: Category[]
}

const props = defineProps<Props>()

// Emits
const emit = defineEmits(['refresh-diseases', 'view-disease-detail', 'edit-disease'])

// 筛选相关
const diseaseFilterCategory = ref('')
const diseaseFilter = ref('')

// 添加病虫害相关
const showAddDiseaseDialog = ref(false)
const newDisease: NewDisease = reactive({
  name: '',
  category: 0,
  severity_level: 1,
  affected_crops: '',
  description: '',
  symptoms: '',
  treatment: '',
  prevention: '',
  season: '',
  is_active: true
})

// 图片预览
const previewImageUrl = ref('')

// 筛选后的病虫害列表
const filteredDiseases = computed(() => {
  let filtered = props.diseases

  if (diseaseFilterCategory.value) {
    filtered = filtered.filter(disease => disease.category_name === diseaseFilterCategory.value)
  }

  if (diseaseFilter.value) {
    filtered = filtered.filter(disease =>
      disease.name.toLowerCase().includes(diseaseFilter.value.toLowerCase())
    )
  }

  return filtered
})

// 格式化日期
const formatDate = (dateString: string) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN')
}

// 预览图片
const previewImage = (imageUrl: string) => {
  previewImageUrl.value = imageUrl
}

// 查看病虫害详情
const viewDiseaseDetail = (diseaseId: number) => {
  emit('view-disease-detail', diseaseId)
}

// 编辑病虫害
const editDiseaseHandler = (disease: Disease) => {
  emit('edit-disease', disease)
}

// 删除病虫害
const deleteDiseaseHandler = async (diseaseId: number) => {
  if (confirm('确定要删除这个病虫害吗？')) {
    try {
      await deleteDisease(diseaseId)
      ElMessage.success('病虫害删除成功')
      emit('refresh-diseases')
    } catch (error) {
      console.error('删除病虫害失败:', error)
      ElMessage.error('删除病虫害失败')
    }
  }
}

// 提交添加病虫害
const submitAddDisease = async () => {
  if (!newDisease.name.trim()) {
    ElMessage.warning('请输入病虫害名称')
    return
  }

  if (!newDisease.category || newDisease.category === 0) {
    ElMessage.warning('请选择分类')
    return
  }

  try {
    await createDisease(newDisease)
    ElMessage.success('病虫害添加成功')
    showAddDiseaseDialog.value = false
    // 重置表单
    Object.assign(newDisease, {
      name: '',
      category: 0,
      severity_level: 1,
      affected_crops: '',
      description: '',
      symptoms: '',
      treatment: '',
      prevention: '',
      season: '',
      is_active: true
    })
    emit('refresh-diseases')
  } catch (error) {
    console.error('添加病虫害失败:', error)
    ElMessage.error('添加病虫害失败')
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
  background: #67c23a;
  color: #fff;
}

.simple-table button:nth-child(2):hover {
  background: #5daf34;
}

.simple-table button:last-child {
  background: #f56c6c;
  color: #fff;
}

.simple-table button:last-child:hover {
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

.form-dialog {
  width: 600px;
  padding: 0;
}

.image-preview {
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

.form-dialog-header {
  padding: 20px 24px;
  border-bottom: 1px solid #e0e0e0;
  background: #f8f9fa;
}

.form-dialog-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.form-dialog-body {
  padding: 24px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-field {
  display: flex;
  flex-direction: column;
}

.form-field.full-width {
  grid-column: 1 / -1;
}

.form-field label {
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.form-field label.required::after {
  content: ' *';
  color: #f56c6c;
}

.form-input, .form-textarea {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.form-input:focus, .form-textarea:focus {
  outline: none;
  border-color: #409eff;
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

.form-dialog-footer {
  padding: 16px 24px;
  border-top: 1px solid #e0e0e0;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn-cancel {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: #fff;
  color: #666;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-cancel:hover {
  background: #f5f5f5;
}

.btn-primary {
  padding: 8px 16px;
  border: none;
  background: #409eff;
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-primary:hover {
  background: #337ecc;
}
</style>
