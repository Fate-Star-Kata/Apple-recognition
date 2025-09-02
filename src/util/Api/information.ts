import { createAxiosInstance } from '@/util/useAxios'
import type {
  categoriesRes,
  DiseaseQueryParams,
  diseasesRes,
  diseaseInfoRes,
  historyRes,
  historyQueryParams,
  CreateCategoryParams,
  UpdateCategoryParams,
  CreateDiseaseParams,
  UpdateDiseaseParams,
  CreateHistoryParams,
  UpdateHistoryParams,
  HistoryDetailRes,
  SystemStatsRes,
  SaveResultParams,
  SaveResultRes,
  ReportErrorParams,
  ReportErrorRes
} from '@/util/types'

const instance = createAxiosInstance()
const url = '/api/information/'

export const categories = async (search?: string): Promise<categoriesRes[]> => {
  const res = await instance.get<categoriesRes[]>(url + 'categories/', {
    params: {
      search,
    },
  })
  return res.data
}

export const diseases = async (params: DiseaseQueryParams = {}): Promise<diseasesRes> => {
  const res = await instance.get(url + 'diseases/', {
    params,
  })
  return res.data
}

export const diseaseInfo = async (id: number): Promise<diseaseInfoRes> => {
  const res = await instance.get<diseaseInfoRes>(url + `diseases/${id}/`)
  return res.data
}

export interface HistoryQuery {
  start_date?: string
  end_date?: string
  disease_name?: string
  min_confidence?: number
  search?: string
  ordering?: string
  page?: number
  page_size?: number
}
export const history = async (params: historyQueryParams = {}): Promise<historyRes> => {
  const res = await instance.get<historyRes>(url + 'history/', { params })
  return res.data
}

export const recognize = async (data: FormData) => {
  const res = await instance.post(url + 'recognize/', data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return res.data
}

export const detectImage = async (data: FormData) => {
  const res = await instance.post(url + 'detect/', data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return res.data
}


export const recent = async (params: { limit?: number }) => {
  const res = await instance.get(url + 'recent/', {
    params,
  })
  return res.data
}

// 病虫害分类相关接口
export const createCategory = async (data: CreateCategoryParams): Promise<categoriesRes> => {
  const res = await instance.post<categoriesRes>(url + 'categories/', data)
  return res.data
}

export const getCategoryDetail = async (categoryId: number): Promise<categoriesRes> => {
  const res = await instance.get<categoriesRes>(url + `categories/${categoryId}/`)
  return res.data
}

export const updateCategory = async (categoryId: number, data: UpdateCategoryParams): Promise<categoriesRes> => {
  const res = await instance.patch<categoriesRes>(url + `categories/${categoryId}/`, data)
  return res.data
}

export const deleteCategory = async (categoryId: number) => {
  const res = await instance.delete(url + `categories/${categoryId}/`)
  return res.data
}

// 病虫害信息相关接口
export const createDisease = async (data: CreateDiseaseParams) => {
  const formData = new FormData()
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined) {
      formData.append(key, value as string | Blob)
    }
  })
  
  const res = await instance.post(url + 'diseases/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return res.data
}

export const updateDisease = async (diseaseId: number, data: UpdateDiseaseParams) => {
  const formData = new FormData()
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined) {
      formData.append(key, value as string | Blob)
    }
  })
  
  const res = await instance.patch(url + `diseases/${diseaseId}/`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return res.data
}

export const deleteDisease = async (diseaseId: number) => {
  const res = await instance.delete(url + `diseases/${diseaseId}/`)
  return res.data
}

// 识别历史相关接口
export const createHistory = async (data: CreateHistoryParams) => {
  const formData = new FormData()
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined) {
      formData.append(key, value as string | Blob)
    }
  })
  
  const res = await instance.post(url + 'history/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return res.data
}

export const getHistoryDetail = async (historyId: number): Promise<HistoryDetailRes> => {
  const res = await instance.get<HistoryDetailRes>(url + `history/${historyId}/`)
  return res.data
}

export const updateHistory = async (historyId: number, data: UpdateHistoryParams): Promise<HistoryDetailRes> => {
  const res = await instance.patch<HistoryDetailRes>(url + `history/${historyId}/`, data)
  return res.data
}

export const deleteHistory = async (historyId: number) => {
  const res = await instance.delete(url + `history/${historyId}/`)
  return res.data
}

// 系统统计信息
export const getSystemStats = async (): Promise<SystemStatsRes> => {
  const res = await instance.get<SystemStatsRes>(url + 'system-stats/')
  return res.data
}

// 保存识别结果
export const saveResult = async (data: SaveResultParams): Promise<SaveResultRes> => {
  const res = await instance.post<SaveResultRes>(url + 'save-result/', data)
  return res.data
}

// 错误报告
export const reportError = async (data: ReportErrorParams): Promise<ReportErrorRes> => {
  const res = await instance.post<ReportErrorRes>(url + 'report-error/', data)
  return res.data
}

// 为admin页面提供的别名函数
export const getCategoryList = categories
export const getDiseaseList = diseases
export const getHistoryList = history
