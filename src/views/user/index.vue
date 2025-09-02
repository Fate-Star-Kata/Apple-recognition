<template>
  <div class="user-container">
    <div class="user-header">
      <img
        v-if="user?.user_info?.avatar"
        :src="user.user_info.avatar"
        alt="头像"
        class="avatar"
      />
      <div class="user-basic">
        <div class="username">{{ user?.username || '未登录' }}</div>
        <div class="role">{{ user?.is_staff ? '管理员' : '普通用户' }}</div>
      </div>
    </div>

    <div class="user-section">
      <div class="section-block">
        <h3>基本信息</h3>
        <div><strong>姓名：</strong>{{ user?.username || '' }} {{ user?.last_name || '' }}</div>
        <div><strong>邮箱：</strong>{{ user?.email || '未填写' }}</div>
        <div><strong>注册时间：</strong>{{ user?.date_joined || '未知' }}</div>
        <div><strong>最后登录：</strong>{{ user?.last_login || '未知' }}</div>
        <div><strong>状态：</strong>{{ user?.is_active ? '启用' : '禁用' }}</div>
      </div>

      <div class="section-block">
        <h3>联系方式</h3>
        <div><strong>手机号：</strong>{{ user?.user_info?.phone || '未填写' }}</div>
        <div><strong>微信：</strong>{{ user?.user_info?.wechat || '未填写' }}</div>
        <div><strong>QQ：</strong>{{ user?.user_info?.qq || '未填写' }}</div>
        <div><strong>微博：</strong>{{ user?.user_info?.weibo || '未填写' }}</div>
        <div><strong>个人网站：</strong>{{ user?.user_info?.personal_site || '未填写' }}</div>
      </div>

      <div class="section-block">
        <h3>个人简介</h3>
        <div>{{ user?.user_info?.bio || '暂无简介' }}</div>
      </div>

      <div class="section-block">
        <h3>最近登录信息</h3>
        <div><strong>登录时间：</strong>{{ user?.login_info?.login_time || '未知' }}</div>
        <div><strong>IP：</strong>{{ user?.login_info?.ip || '未知' }}</div>
      </div>
    </div>

    <div class="user-actions">
      <button @click="refreshUser">刷新信息</button>
      <button class="logout-btn" @click="logoutUser">退出登录</button>
    </div>

    <div v-if="!user?.id">
      <p>未获取到用户信息，请登录后重试。</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted,defineComponent } from 'vue'
import { getUserInfo } from '@/util/Api/user'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

defineComponent({
  name: 'UserInfo',
})

const userStore = useUserStore()
const router = useRouter()

// 数据兜底
const user = computed(() => ({
  user_info: {},
  login_info: {},
  ...userStore.user
}))

const refreshUser = async () => {
  const res = await getUserInfo()
  if (res.code === 200 && res.data) {
    userStore.user = res.data
  }
}

// 退出登录
const logoutUser = () => {
  userStore.$reset()
  router.replace('/login')
}

onMounted(() => {
  console.log('当前用户信息:', user.value)
  if (!user.value.id) {
    router.replace('/login')
  }
})
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixin' as *;

.user-container {
  @include layout;
  background: #fff;
  padding: 32px;
  color: #333;
}
.user-header {
  display: flex;
  align-items: center;
  margin-bottom: 24px;
}
.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin-right: 24px;
  object-fit: cover;
  background: #f2f2f2;
}
.user-basic {
  display: flex;
  flex-direction: column;
}
.username {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 4px;
}
.role {
  font-size: 14px;
  color: #888;
}
.user-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
  margin-bottom: 24px;
}
.section-block {
  background: #f8f8f8;
  border-radius: 6px;
  padding: 16px 18px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
  margin-bottom: 0;
}
.section-block h3 {
  font-size: 16px;
  margin-bottom: 10px;
  color: #409eff;
}
.section-block > div {
  margin-bottom: 8px;
  font-size: 15px;
}
.user-actions {
  text-align: right;
}
button {
  padding: 8px 24px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  margin-left: 8px;
}
button:hover {
  background: #66b1ff;
}
.logout-btn {
  background: #f56c6c;
}
.logout-btn:hover {
  background: #f78989;
}
</style>
