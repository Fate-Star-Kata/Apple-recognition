import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const user = ref({
    id: 0,
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    is_active: false,
    is_staff: false,
    is_superuser: false,
    date_joined: '',
    last_login: '',
    login_info: {
      user_id: 0,
      username: '',
      login_time: '',
      ip: '',
    },
    user_info: {
      id: 0,
      avatar: '',
      phone: '',
      wechat: '',
      qq: '',
      weibo: '',
      personal_site: '',
      bio: '',
    },
  })
  function $reset() {
    user.value = {
      id: 0,
      username: '',
      first_name: '',
      last_name: '',
      email: '',
      is_active: false,
      is_staff: false,
      is_superuser: false,
      date_joined: '',
      last_login: '',
      login_info: {
        user_id: 0,
        username: '',
        login_time: '',
        ip: '',
      },
      user_info: {
        id: 0,
        avatar: '',
        phone: '',
        wechat: '',
        qq: '',
        weibo: '',
        personal_site: '',
        bio: '',
      },
    }
  }
  function setUser(newUser) {
    user.value = { ...user.value, ...newUser }
  }
  return { user, $reset, setUser }
})
