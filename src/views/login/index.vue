<template>
  <HeaderBar />

  <div class="login-bg">
    <div class="login-card">
      <div class="login_title">智能病虫害识别系统</div>
      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-item">
          <input v-model="form.username" type="text" placeholder="用户名" class="login-input" />
        </div>
        <div class="form-item">
          <input v-model="form.password" type="password" placeholder="密码" class="login-input" />
        </div>
        <div class="form-item captcha-item">
          <input v-model="form.captcha" type="text" placeholder="验证码" class="login-input" style="width: 60%" />
          <img :src="captchaUrl" @click="refreshCaptcha" style="height: 40px;cursor:pointer;margin-left:8px;vertical-align:bottom;" title="点击刷新验证码" />
        </div>
        <div class="form-item">
          <button type="submit" class="login-btn">登录</button>
        </div>
        <div class="form-item">
          <div class="login-link">
            <router-link to="/register">没有账号？去注册</router-link>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, defineComponent } from 'vue'
import { useUserStore } from '@/stores/user'
import { login, getCaptCha ,getUserInfo} from '@/util/Api/user'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import HeaderBar from '@/components/header_bar.vue'

defineComponent({
  name: 'LoginIndex',
})

const form = ref({ username: '', password: '', captcha: '' })
const userStore = useUserStore()
const router = useRouter()
const captchaUrl = ref('')
const captchaId = ref('')

async function refreshCaptcha() {
  try {
    const res = await getCaptCha()
    if (res.code === 200) {
      captchaUrl.value = import.meta.env.VITE_API_BASE_URL + res.data.captcha_url
      captchaId.value = res.data.captcha_id
    } else {
      ElMessage.error(res.msg || '获取验证码失败')
    }
  } catch (e) {
    console.log(e)
    ElMessage.error('验证码接口异常')
  }
}

refreshCaptcha()

async function handleLogin() {
  if (!form.value.username || !form.value.password || !form.value.captcha) {
    ElMessage.error('请输入用户名、密码和验证码')
    return
  }
  try {
    await login({ username: form.value.username, password: form.value.password, captcha_id: captchaId.value, captcha_text: form.value.captcha })
    // 登录接口只做基础校验，获取个人信息即视为登录成功
    try {
      const userInfoRes = await getUserInfo()
      if (userInfoRes.code == 200) {
        userStore.setUser({
          id: userInfoRes.data.id,
          username: userInfoRes.data.username,
          first_name: userInfoRes.data.first_name,
          last_name: userInfoRes.data.last_name,
          email: userInfoRes.data.email,
          is_active: userInfoRes.data.is_active,
          is_staff: userInfoRes.data.is_staff,
          is_superuser: userInfoRes.data.is_superuser,
          date_joined: userInfoRes.data.date_joined,
          last_login: userInfoRes.data.last_login,
          login_info: userInfoRes.data.login_info,
          user_info: userInfoRes.data.user_info
        })
        console.log(userStore.user)
        ElMessage.success('登录成功')
        router.push('/')
      } else {
        ElMessage.error('获取个人信息失败，登录未完成')
        refreshCaptcha()
      }
    } catch (e) {
      console.log('获取用户详细信息失败:', e)
      ElMessage.error('获取个人信息异常，登录未完成')
      refreshCaptcha()
    }
  } catch (e) {
    console.log(e)
    ElMessage.error('登录接口异常')
    refreshCaptcha()
  }
}
</script>
<style scoped lang="scss">
.login-bg {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
  display: flex;
  justify-content: center;
  align-items: center;
}
.login-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.12);
  padding: 48px 40px 32px 40px;
  min-width: 340px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.login_title {
  font-size: 2rem;
  font-weight: bold;
  color: #3b82f6;
  margin-bottom: 32px;
  letter-spacing: 2px;
}
.login-form {
  width: 100%;
}
.form-item {
  margin-bottom: 24px;
}
.login-input {
  width: 100%;
  height: 52px;
  font-size: 1rem;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background: #f6f8fa;
  box-shadow: 0 2px 8px rgba(59,130,246,0.08);
  padding: 0 16px;
  color: #374151;
  outline: none;
  transition: box-shadow 0.2s, background 0.2s;
}
.login-input:focus {
  box-shadow: 0 4px 16px rgba(59,130,246,0.18);
  background: #fff;
}
.login-btn {
  width: 100%;
  height: 44px;
  font-size: 1rem;
  border-radius: 8px;
  background: #3b82f6;
  color: #fff;
  border: none;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(59,130,246,0.08);
  transition: background 0.2s;
}
.login-btn:hover {
  background: #2563eb;
}
.to-register {
  display: block;
  text-align: right;
  color: #3b82f6;
  text-decoration: underline;
  font-size: 0.95rem;
  margin-top: -12px;
  cursor: pointer;
}
.login-link {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 24px;
  font-size: 16px;
}
.login-link a {
  color: #409eff;
  text-decoration: none;
  transition: color 0.2s;
}
.login-link a:hover {
  color: #66b1ff;
}
</style>
