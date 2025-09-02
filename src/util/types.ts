export interface FilterCriteria {
  confidence: string
  startDate: string
  endDate: string
  type: string
}

export interface KnowledgeItem {
  id?: string | number
  imgUrl?: string
  category?: string
  title: string
  desc: string
  symptom?: string[]
  treatment?: string
}

export interface categoriesRes {
  id: number
  name: string
  code: string
  description: string
  created_at: string
  updated_at: string
}

export interface DiseaseQueryParams {
  category?: string
  severity?: string
  search?: string
  ordering?: string
  page?: number
  page_size?: number
}


export interface diseasesRes {
  count: number
  next: string
  previous: string|null
  results: diseasesResult[]
}

export interface diseasesResult {
  id: number
  name: string
  category_name: string
  image: null|string
  description: string
  affected_crops: string
  severity_level_display: string
  created_at: string
}

export interface diseaseInfoRes {
  id: number
  name: string
  category: number
  category_name: string
  image: null|string
  description: string
  symptoms: string
  affected_crops: string
  treatment: string
  prevention: string
  season: string
  severity_level: number
  severity_level_display: string
  is_active: boolean
  created_at: string
  updated_at: string
  created_by_username: string
}

export interface historyRes {
  count: number
  next: string
  previous: null | string
  results: historyItem[]
}

export interface historyItem {
  id: number
  image: string
  disease_name: string
  disease_category: string
  confidence: number
  recognition_time: string
}


export interface historyQueryParams {
  start_date?: string
  end_date?: string
  disease_name?: string
  min_confidence?: number
  search?: string
  ordering?: string
  page?: number
  page_size?: number
}

export interface recentRes {
  id: number
  disease_name: string
  confidence: number
  recognition_time: string
  image: string
}

// 新增类型定义
export interface CreateCategoryParams {
  name: string
  code: string
  description: string
}

export interface UpdateCategoryParams {
  name?: string
  description?: string
}

export interface CreateDiseaseParams {
  name: string
  category: number
  image?: File
  description: string
  symptoms: string
  affected_crops: string
  treatment: string
  prevention: string
  season: string
  severity_level: number
  is_active: boolean
}

export interface UpdateDiseaseParams {
  name?: string
  description?: string
  symptoms?: string
  treatment?: string
  prevention?: string
  severity_level?: number
  image?: File
}

export interface CreateHistoryParams {
  user?: number
  image: File
  disease?: number
  confidence: number
  ip_address?: string
  user_agent?: string
  is_correct?: boolean
  feedback?: string
}

export interface UpdateHistoryParams {
  is_correct?: boolean
  feedback?: string
}

export interface HistoryDetailRes {
  id: number
  user: number
  username: string
  image: string
  disease: number
  disease_name: string
  disease_category: string
  confidence: number
  recognition_time: string
  ip_address: string
  user_agent: string
  is_correct: boolean
  feedback: string
}

export interface SystemStatsRes {
  code: number
  message: string
  data: {
    total_samples: number
    accuracy_rate: number
    disease_types: number
    total_recognitions: number
    last_updated: string
  }
}

export interface SaveResultParams {
  recognition_id: string
  disease_id: number
  confidence: number
  user_feedback: string
  notes?: string
}

export interface SaveResultRes {
  code: number
  message: string
  data: {
    history_id: number
    saved_at: string
  }
}

export interface ReportErrorParams {
  recognition_id: string
  error_type: string
  description: string
  correct_disease_id?: number
  user_email?: string
}

export interface ReportErrorRes {
  code: number
  message: string
  data: {
    report_id: number
    submitted_at: string
  }
}
