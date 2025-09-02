import { createAxiosInstance } from '@/util/useAxios'

const instance = createAxiosInstance()

// 用户管理
export const getUserList = async (params = {}) => {
  const res = await instance.get('/api/hzadmin/admin/user/users/', { params })
  // 兼容 a.json 响应结构
  console.log('用户aaaa信息', res.data)
  if (res.data.code == 401) {
    throw new Error('无权限')
  }

  return { data: { results: res.data?.data?.users || [], count: res.data?.data?.total || 0 } }
}

export const addUser = async (data) => {
  return instance.post('/api/hzadmin/admin/user/users/addUser/', data)
}

export const editUser = async (userId, data) => {
  return instance.put(`/api/hzadmin/admin/user/users/editUser/${userId}/`, data)
}

export const deleteUser = async (userId) => {
  return instance.post('/api/hzadmin/admin/user/users/delete/', { user_id: userId })
}

// YOLO检测历史管理
export const getYoloDetectionHistories = async (params = {}) => {
  return instance.get('/api/yolo/admin/detection-histories/', { params })
}

// YOLO模型管理
export const getYoloModels = async () => {
  return instance.get('/api/yolo/client/models/')
}

// 图像识别历史管理
export const getRecognitionHistories = async (params = {}) => {
  return instance.get('/api/image-recognition/admin/recognition-histories/', { params })
}

// 图像识别模型管理
export const getRecognitionModels = async () => {
  return instance.get('/api/yolo/client/models/')
}

// 识别记录管理
export const getDetectionRecords = async (params = {}) => {
  // 视频检测历史
  return instance.get('/api/yolo/admin/detection-histories/', { params })
}

export const getDetectionRecordDetail = async (id) => {
  // 获取单条识别记录详情
  return instance.get(`/api/yolo/admin/detection-histories/${id}/`)
}
