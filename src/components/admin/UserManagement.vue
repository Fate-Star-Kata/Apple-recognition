<template>
  <div>
    <h3 style="font-size:22px;font-weight:bold;margin-bottom:18px;">用户管理</h3>
    <table class="simple-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>用户名</th>
          <th>邮箱</th>
          <th>权限</th>
          <th>状态</th>
          <th>注册时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.username }}</td>
          <td>
            <template v-if="editUserId === user.id">
              <input v-model="editUserEmail" style="width:180px;border:2px solid #409eff;background:#eaf6ff;box-shadow:0 0 4px #409eff;" ref="editEmailInput" />
            </template>
            <template v-else>
              {{ user.email }}
            </template>
          </td>
          <td>{{ user.is_staff ? '管理员' : '普通用户' }}</td>
          <td>
            <template v-if="editUserId === user.id">
              <select v-model="editUserActive">
                <option :value="true">启用</option>
                <option :value="false">禁用</option>
              </select>
            </template>
            <template v-else>
              {{ user.is_active ? '启用' : '禁用' }}
            </template>
          </td>
          <td>{{ user.date_joined }}</td>
          <td>
            <template v-if="!user.is_staff">
              <button v-if="editUserId !== user.id" @click="startEditUser(user)">编辑</button>
              <button v-else @click="submitEditUser(user)">完成</button>
              <button @click="deleteUserHandler(user.id)">删除</button>
            </template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { editUser, deleteUser } from '@/util/Api/admin'
import { ElMessage } from 'element-plus'

// 用户接口定义
interface User {
  id: number
  username: string
  email: string
  is_staff: boolean
  is_active: boolean
  date_joined: string
}

// Props
interface Props {
  users: User[]
}

defineProps<Props>()

// Emits
const emit = defineEmits(['refresh-users'])

// 编辑用户相关
const editUserId = ref<number | null>(null)
const editUserEmail = ref('')
const editUserActive = ref(true)
const editEmailInput = ref<HTMLInputElement | null>(null)

// 开始编辑用户
const startEditUser = (user: User) => {
  editUserId.value = user.id
  editUserEmail.value = user.email
  editUserActive.value = user.is_active
}

// 提交编辑用户
const submitEditUser = async (user: User) => {
  try {
    await editUser(user.id, {
      email: editUserEmail.value,
      is_active: editUserActive.value
    })
    ElMessage.success('用户信息更新成功')
    editUserId.value = null
    emit('refresh-users')
  } catch (error) {
    console.error('更新用户失败:', error)
    ElMessage.error('更新用户失败')
  }
}

// 删除用户
const deleteUserHandler = async (userId: number) => {
  if (confirm('确定要删除这个用户吗？')) {
    try {
      await deleteUser(userId)
      ElMessage.success('用户删除成功')
      emit('refresh-users')
    } catch (error) {
      console.error('删除用户失败:', error)
      ElMessage.error('删除用户失败')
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

.simple-table button:last-child {
  background: #f56c6c;
  color: #fff;
}

.simple-table button:last-child:hover {
  background: #dd6161;
}
</style>
