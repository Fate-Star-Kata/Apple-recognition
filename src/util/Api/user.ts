import { createAxiosInstance } from '@/util/useAxios'

const instance = createAxiosInstance()
const url = '/api/hzadmin/auth/'

export interface LoginParams {
  username: string
  password: string
  captcha_id: string
  captcha_text: string
}
export interface LoginRes {
  code: number
  message: string
  data: {
    user: {
      id: number
      username: string
      email: string
      is_staff: boolean
    }
  }
}
export const login = async (params: LoginParams): Promise<LoginRes> => {
  const res = await instance.post<LoginRes>(url + 'login/', params)
  return res.data
}

export interface RegisterParams {
  username: string
  email: string
  password: string
  captcha_id: string
  captcha_text: string
  password_confirm: string
}
export interface RegisterRes {
  code: number
  message: string
  data: {
    user_id: number
    username: string
  }
}
export const register = async (params: RegisterParams): Promise<RegisterRes> => {
  const res = await instance.post<RegisterRes>(url + 'register/', params)
  return res.data
}

export interface LogoutRes {
  code: number
  message: string
  data: null
}
export const logout = async (): Promise<LogoutRes> => {
  const res = await instance.get<LogoutRes>(url + 'logout/')
  console.log('登出', res.data)
  return res.data
}

export interface UserInfoRes {
  code: number
  msg: string | null
  data: {
    id: number
    username: string
    first_name: string
    last_name: string
    email: string
    is_active: boolean
    is_staff: boolean
    is_superuser: boolean
    date_joined: string
    last_login: string
    login_info: {
      user_id: number
      username: string
      login_time: string
      ip: string
    }
    user_info: {
      id: number
      avatar: string | null
      phone: string | null
      wechat: string | null
      qq: string | null
      weibo: string | null
      personal_site: string | null
      bio: string | null
    }
  }
}
export const getUserInfo = async (): Promise<UserInfoRes> => {
  const res = await instance.get<UserInfoRes>(url + 'userinfo/')
  return res.data
}

export interface CaptchaResponse {
  code: number
  msg: string
  data: {
    captcha_id: string
    captcha_url: string
  }
}
export const getCaptCha = async (): Promise<CaptchaResponse> => {
  const res = await instance.get<CaptchaResponse>(url + 'captcha/')
  return res.data
}
