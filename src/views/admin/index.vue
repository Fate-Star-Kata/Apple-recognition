<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="admin-container">
    <div class="admin-header">
      <div class="admin-title">后台管理</div>
      <div class="header-tabs">
        <button
          :class="{ active: activeTab === 'user' }"
          @click="setActiveTab('user')"
        >
          用户管理
        </button>
        <button
          :class="{ active: activeTab === 'category' }"
          @click="setActiveTab('category')"
        >
          分类管理
        </button>
        <button
          :class="{ active: activeTab === 'disease' }"
          @click="setActiveTab('disease')"
        >
          病虫害管理
        </button>
        <!-- <button
          :class="{ active: activeTab === 'record' }"
          @click="setActiveTab('record')"
        >
          识别记录
        </button> -->
        <button
          :class="{ active: activeTab === 'history' }"
          @click="setActiveTab('history')"
        >
          历史管理
        </button>
        <button
          :class="{ active: activeTab === 'stats' }"
          @click="setActiveTab('stats')"
        >
          系统统计
        </button>
      </div>
    </div>

    <div class="tab-content">
      <UserManagement
        v-if="activeTab === 'user'"
        :users="users"
        @refresh-users="fetchUsers"
      />
      <CategoryManagement
        v-if="activeTab === 'category'"
        :categories="categoriesList"
        @refresh-categories="fetchCategories"
      />
      <DiseaseManagement
        v-if="activeTab === 'disease'"
        :diseases="diseasesList"
        :categories="categoriesList"
        @refresh-diseases="fetchDiseases"
      />
      <!-- <RecordManagement
        v-if="activeTab === 'record'"
        :records="recordsList"
        @refresh-records="fetchRecords"
      /> -->
      <HistoryManagement
        v-if="activeTab === 'history'"
        :histories="historiesList"
        @refresh-histories="getHistory"
      />
      <SystemStats
        v-if="activeTab === 'stats'"
        :stats="stats"
        :system-stats="systemStats"
        :chart-options="chartOptions"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import UserManagement from '@/components/admin/UserManagement.vue'
import CategoryManagement from '@/components/admin/CategoryManagement.vue'
import DiseaseManagement from '@/components/admin/DiseaseManagement.vue'
import HistoryManagement from '@/components/admin/HistoryManagement.vue'
import SystemStats from '@/components/admin/SystemStats.vue'
import { getUserList, getDetectionRecords } from '@/util/Api/admin'
import { categories, diseases, getSystemStats } from '@/util/Api/information'
import { getHistory } from '@/util/Api/yolo'

const activeTab = ref('user')

// Data for components
const users = ref([])
const categoriesList = ref([])
const diseasesList = ref([])
const recordsList = ref([])
const historiesList = ref([])
const systemStats = ref({})
const stats = reactive({
  userCount: 0,
  recordCount: 0,
  modelCount: 0
})
const chartOptions = reactive({
  diseaseDistribution: {
    title: { text: '' },
    series: []
  },
  recordTrend: {
    title: { text: '' },
    series: []
  },
  modelUsage: {
    title: { text: '' },
    series: []
  },
  accuracyTrend: {
    title: { text: '' },
    series: []
  }
})

const setActiveTab = (tab: string) => {
  activeTab.value = tab
}

// Fetch data functions
const fetchUsers = async () => {
  try {
    const response = await getUserList()
    users.value = response.data.results || []
    stats.userCount = response.data.count || 0
  } catch (error) {
    console.error('Failed to fetch users:', error)
  }
}

const fetchCategories = async () => {
  try {
    const response = await categories()
    categoriesList.value = response || []
  } catch (error) {
    console.error('Failed to fetch categories:', error)
  }
}

const fetchDiseases = async () => {
  try {
    const response = await diseases()
    diseasesList.value = response.results || []
  } catch (error) {
    console.error('Failed to fetch diseases:', error)
  }
}

const fetchHistory = async () => {
  try {
    const response = await getHistory()
    historiesList.value = response.results || []
    stats.recordCount = response.count || 0
  } catch (error) {
    console.error('Failed to fetch history:', error)
  }
}

const fetchRecords = async () => {
  try {
    // 获取YOLO检测记录
    const detectionResponse = await getDetectionRecords()
    const detectionRecords = detectionResponse.data?.results || []

    // 获取图像识别记录
    const recognitionResponse = await getHistory()
    const recognitionRecords = recognitionResponse.data?.results || []

    // 合并两种记录
    recordsList.value = [...detectionRecords, ...recognitionRecords]
  } catch (error) {
    console.error('Failed to fetch records:', error)
    recordsList.value = []
  }
}

const fetchSystemStats = async () => {
  try {
    const response = await getSystemStats()
    systemStats.value = response || {}
  } catch (error) {
    console.error('Failed to fetch system stats:', error)
  }
}

// Initialize data
onMounted(() => {
  fetchUsers()
  fetchCategories()
  fetchDiseases()
  fetchHistory()
  fetchRecords()
  fetchSystemStats()
})
</script>

<style scoped>
.admin-container {
  position: relative;
  min-height: 100vh;
  background: #f5f5f5;
  color: #333;
}

.admin-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}

.admin-title {
  font-size: 20px;
  font-weight: bold;
  color: #333;
}

.header-tabs {
  display: flex;
  gap: 32px;
}

.header-tabs button {
  background: none;
  border: none;
  padding: 8px 0;
  font-size: 16px;
  color: #666;
  cursor: pointer;
  position: relative;
  transition: color 0.3s ease;
}

.header-tabs button:hover {
  color: #409eff;
}

.header-tabs button.active {
  color: #409eff;
}

.header-tabs button.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: #409eff;
}

.tab-content {
  padding: 24px;
}
</style>
