<template>
  <div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
      <h3 style="font-size:22px;font-weight:bold;">分类管理</h3>
      <button @click="showAddCategoryDialog = true" style="padding:8px 16px;background:#409eff;color:#fff;border:none;border-radius:4px;cursor:pointer;">添加分类</button>
    </div>
    <table class="simple-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>分类名称</th>
          <th>分类代码</th>
          <th>描述</th>
          <th>创建时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="category in categories" :key="category.id">
          <td>{{ category.id }}</td>
          <td>
            <template v-if="editCategoryId === category.id">
              <input v-model="editCategoryName" style="width:120px;border:2px solid #409eff;background:#eaf6ff;" />
            </template>
            <template v-else>
              {{ category.name }}
            </template>
          </td>
          <td>{{ category.code }}</td>
          <td>
            <template v-if="editCategoryId === category.id">
              <input v-model="editCategoryDesc" style="width:200px;border:2px solid #409eff;background:#eaf6ff;" />
            </template>
            <template v-else>
              {{ category.description }}
            </template>
          </td>
          <td>{{ category.created_at }}</td>
          <td>
            <button v-if="editCategoryId !== category.id" @click="startEditCategory(category)">编辑</button>
            <button v-else @click="submitEditCategory(category)">完成</button>
            <button @click="deleteCategoryHandler(category.id)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- 添加分类对话框 -->
    <div v-if="showAddCategoryDialog">
      <div class="preview-dialog-mask" @click="showAddCategoryDialog = false"></div>
      <div class="preview-dialog form-dialog">
        <div class="form-dialog-header">
          <h3>添加新分类</h3>
        </div>
        <div class="form-dialog-body">
          <div class="form-grid">
            <div class="form-field">
              <label class="required">分类名称</label>
              <input v-model="newCategory.name" class="form-input" placeholder="请输入分类名称" />
            </div>
            <div class="form-field">
              <label>分类代码</label>
              <input v-model="newCategory.code" class="form-input" placeholder="请输入分类代码" />
            </div>
            <div class="form-field full-width">
              <label>描述</label>
              <textarea v-model="newCategory.description" class="form-textarea" placeholder="请输入分类描述"></textarea>
            </div>
          </div>
        </div>
        <div class="form-dialog-footer">
          <button @click="showAddCategoryDialog = false" class="btn-cancel">取消</button>
          <button @click="submitAddCategory" class="btn-primary">确定</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import {  createCategory, updateCategory, deleteCategory } from '@/util/Api/information'
import { ElMessage } from 'element-plus'

// 分类接口定义
interface Category {
  id: number
  name: string
  code: string
  description: string
  created_at: string
}

// 新分类接口定义
interface NewCategory {
  name: string
  code: string
  description: string
}

// Props
interface Props {
  categories: Category[]
}

defineProps<Props>()

// Emits
const emit = defineEmits(['refresh-categories'])

// 编辑分类相关
const editCategoryId = ref<number | null>(null)
const editCategoryName = ref('')
const editCategoryDesc = ref('')

// 添加分类相关
const showAddCategoryDialog = ref(false)
const newCategory = reactive<NewCategory>({
  name: '',
  code: '',
  description: ''
})

// 开始编辑分类
const startEditCategory = (category: Category) => {
  editCategoryId.value = category.id
  editCategoryName.value = category.name
  editCategoryDesc.value = category.description
}

// 提交编辑分类
const submitEditCategory = async (category: Category) => {
  try {
    await updateCategory(category.id, {
      name: editCategoryName.value,
      description: editCategoryDesc.value
    })
    ElMessage.success('分类更新成功')
    editCategoryId.value = null
    emit('refresh-categories')
  } catch (error) {
    console.error('更新分类失败:', error)
    ElMessage.error('更新分类失败')
  }
}

// 删除分类
const deleteCategoryHandler = async (categoryId: number) => {
  if (confirm('确定要删除这个分类吗？')) {
    try {
      await deleteCategory(categoryId)
      ElMessage.success('分类删除成功')
      emit('refresh-categories')
    } catch (error) {
      console.error('删除分类失败:', error)
      ElMessage.error('删除分类失败')
    }
  }
}

// 提交添加分类
const submitAddCategory = async () => {
  if (!newCategory.name.trim()) {
    ElMessage.warning('请输入分类名称')
    return
  }

  try {
    await createCategory(newCategory)
    ElMessage.success('分类添加成功')
    showAddCategoryDialog.value = false
    // 重置表单
    newCategory.name = ''
    newCategory.code = ''
    newCategory.description = ''
    emit('refresh-categories')
  } catch (error) {
    console.error('添加分类失败:', error)
    ElMessage.error('添加分类失败')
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
  width: 500px;
  padding: 0;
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
