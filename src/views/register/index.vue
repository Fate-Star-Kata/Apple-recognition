<template>
  <HeaderBar />

  <div class="login-bg">
    <div class="login-card">
      <div class="login_title">智能病虫害识别系统 - 注册</div>
      <form class="login-form" @submit.prevent="handleRegister">
        <div class="form-item">
          <input v-model="form.username" type="text" placeholder="用户名" class="login-input" />
        </div>
        <div class="form-item">
          <input v-model="form.email" type="email" placeholder="邮箱" class="login-input" />
        </div>
        <div class="form-item">
          <input v-model="form.password" type="password" placeholder="密码" class="login-input" />
        </div>
        <div class="form-item">
          <input v-model="form.confirm" type="password" placeholder="确认密码" class="login-input" />
        </div>
        <div class="form-item captcha-item">
          <input v-model="form.captcha" type="text" placeholder="验证码" class="login-input" style="width: 60%" />
          <img :src="captchaUrl" @click="refreshCaptcha" style="height: 40px;cursor:pointer;margin-left:8px;vertical-align:bottom;" title="点击刷新验证码" />
        </div>
        <div class="form-item">
          <button type="submit" class="login-btn">注册</button>
        </div>
        <div class="register-link">
          <router-link to="/login">已有账号？去登录</router-link>
        </div>
      </form>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, defineComponent } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { register, login, getCaptCha } from '@/util/Api/user'
import { useRouter } from 'vue-router'
import HeaderBar from '@/components/header_bar.vue'

defineComponent({
  name: 'RegisterIndex',
})

const form = ref({ username: '', email: '', password: '', confirm: '', captcha: '' })
const userStore = useUserStore()
const router = useRouter()
const captchaUrl = ref('')
const captchaId = ref('')

async function refreshCaptcha() {
  try {
    const res = await getCaptCha()
    if (res.code === 200) {
      // 拼接完整后端地址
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

async function handleRegister() {
  if (!form.value.username || !form.value.email || !form.value.password || !form.value.confirm || !form.value.captcha) {
    ElMessage.error('请填写完整信息')
    return
  }
  if (form.value.password !== form.value.confirm) {
    ElMessage.error('两次输入的密码不一致')
    return
  }
  try {
    const res = await register({
      username: form.value.username,
      email: form.value.email,
      password: form.value.password,
      password_confirm: form.value.confirm,
      captcha_id: captchaId.value,
      captcha_text: form.value.captcha
    })
    if (res.code === 200) {
      // 注册成功后自动登录
      const loginRes = await login({
        username: form.value.username,
        password: form.value.password,
        captcha_id: captchaId.value,
        captcha_text: form.value.captcha
      })
       if (loginRes.code === 200) {
         userStore.user.id = loginRes.data.user.id
         userStore.user.username = loginRes.data.user.username
         userStore.user.email = loginRes.data.user.email
         userStore.user.is_staff = loginRes.data.user.is_staff
         ElMessage.success('注册并登录成功')
         router.push('/')
       } else {
         ElMessage.error('注册成功，但自动登录失败，请手动登录')
         router.push('/login')
       }
    } else {
      ElMessage.error(res.message || '注册失败')
      refreshCaptcha()
    }
  } catch (e) {
    console.log(e)
    ElMessage.error('注册接口异常')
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
.register-link {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 24px;
  font-size: 16px;
}
.register-link a {
  color: #409eff;
  text-decoration: none;
  transition: color 0.2s;
}
.register-link a:hover {
  color: #66b1ff;
}
</style>
