<template>
  <HeaderBar />

  <div class="history_index">
    <div class="content">
      <historyIntroduction />
      <div class="filter">
        <FilterCard @update:filters="onFiltersChange" />
      </div>
      <div class="history-list">
        <historyList :items="items"  />
      </div>
      <div class="paging">
        <button class="paging-btn prev" :disabled="page === 1" @click="handlePrev">
          <icon_after :size="20" :color="page === 1 ? disabledColor : activeColor" /> 上一页
        </button>
        <button v-for="p in getPageNumbers()" :key="p + '_'" class="paging-btn" :class="{ active: p === page }" @click="typeof p === 'number' && p !== page ? (page = p, fetchList()) : null" :disabled="p === '...'">
          {{ p }}
        </button>
        <button class="paging-btn next" :disabled="page === Math.ceil(total / pageSize) || total === 0" @click="handleNext">
          下一页 <icon_front :size="20" :color="page === Math.ceil(total / pageSize) || total === 0 ? disabledColor : activeColor" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import icon_after from '@/components/icon/icon_after.vue'
import icon_front from '@/components/icon/icon_front.vue'
import { defineComponent, ref, onMounted, watch } from 'vue'
import historyIntroduction from '@/components/history/historyHeader.vue'
import FilterCard from '@/components/history/FilterCard.vue'
import historyList from '@/components/history/HistoryList.vue'
import type { FilterCriteria, historyItem } from '@/util/types'
import { getHistory } from '@/util/Api/yolo'
import HeaderBar from '@/components/header_bar.vue'
defineComponent({
  name: 'HistoryIndex'
})


const items = ref<historyItem[]>([])
const filters = ref({})
const page = ref(1)
const pageSize = 5
const total = ref(0)
const loading = ref(false)
const disabledColor = '#b3c6e0'
const activeColor = '#2196f3'
const fetchList = async () => {
  loading.value = true
  const params = {
    ...filters.value,
    page: page.value,
    page_size: pageSize
  }
  const res = await getHistory(params)
  items.value = res?.results || []
  total.value = res?.count || 0
  loading.value = false
}
const onFiltersChange = (newFilters: FilterCriteria) => {
  console.log(newFilters)
  filters.value = {
    start_date: newFilters.startDate,
    end_date: newFilters.endDate,
    min_confidence: newFilters.confidence,
    search: newFilters.type
  }
  page.value = 1
  fetchList()
}
const handlePrev = () => {
  if (page.value > 1) {
    page.value--
    fetchList()
  }
}
const handleNext = () => {
  if (page.value < Math.ceil(total.value / pageSize)) {
    page.value++
    fetchList()
  }
}
const getPageNumbers = () => {
  const pages = []
  const totalPages = Math.ceil(total.value / pageSize)
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i)
  } else {
    if (page.value <= 4) {
      pages.push(1,2,3,4,5,'...',totalPages)
    } else if (page.value >= totalPages - 3) {
      pages.push(1,'...',totalPages-4,totalPages-3,totalPages-2,totalPages-1,totalPages)
    } else {
      pages.push(1,'...',page.value-1,page.value,page.value+1,'...',totalPages)
    }
  }
  return pages
}
onMounted(fetchList)
watch(filters, () => {
  page.value = 1
  fetchList()
})
</script>
<style scoped lang="scss">
@use '@/assets/styles/mixin.scss' as *;
.history_index {
  @include layout;
  padding-top: 40px;
  padding-bottom: 50px;
}
.content {
  margin: 0 auto;
  width: 1200px;
}
.paging {
  margin: 32px 0 0 0;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60px;
  border-radius: 12px;
  padding: 16px 0;
  position: relative;
  overflow: hidden;
  gap: 16px;
}
.paging-btn {
  min-width: 36px;
  height: 32px;
  padding: 0 12px;
  margin: 0 4px;
  border: 2px solid #2196f3;
  background: #fff;
  color: #2196f3;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border 0.2s;
  outline: none;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}
.paging-btn.active {
  background: #2196f3;
  color: #fff;
  border-color: #2196f3;
}
.paging-btn:not(.prev):not(.next) {
  min-width: 40px;
  padding: 0 14px;
  font-size: 16px;
}
.paging-btn.prev,
.paging-btn.next {
  padding: 0 8px;
  min-width: 30px;
  font-size: 14px;
}
.paging-btn:disabled,
.paging-btn[disabled] {
  background: #f7fafd;
  color: #b3c6e0;
  border-color: #b3c6e0;
  cursor: not-allowed;
}
.paging-btn .icon {
  font-size: 20px;
  margin: 0 4px;
  display: inline-block;
}
</style>

<style scoped>
.filter {
  margin: 32px 0 24px 0;
  display: flex;
  justify-content: center;
}
</style>
