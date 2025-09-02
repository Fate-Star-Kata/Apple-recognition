import { createAxiosInstance } from '@/util/useAxios'

const instance = createAxiosInstance()
const url = '/api/yolo/client/'

export const detectImage = async (data: FormData) => {
  const res = await instance.post(url + 'detect-image/', data)
  return res.data
}
export const detectVideo = async (data: FormData) => {
  const res = await instance.post(url + 'detect-video/', data)
  console.log('detect-video',res)
  return res.data
}

export const getHistory = async (data?) => {
  const res = await instance.get(url + 'history/', data)
  console.log('getYoloHistory', res)
  return res.data
}
