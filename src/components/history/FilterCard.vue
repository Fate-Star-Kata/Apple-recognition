<template>
  <div class="filter-card">
    <div class="filter-header">
      <icon-filter :size="24" color="#5E5C5C" style="margin-right: 8px" />
      <span class="filter-title">筛选条件</span>
    </div>
    <div class="filter-body">
      <div class="filter-item">
        <label>开始日期</label>
        <input type="date" v-model.lazy="filters.startDate" />
      </div>
      <div class="filter-item">
        <label>结束日期</label>
        <input type="date" v-model.lazy="filters.endDate" />
      </div>
      <div class="filter-item">
        <label>病虫害类型</label>
        <div class="tags-input" ref="tagsInputRef" @click="focusInput" @focusin="showPreset = true" @focusout="onBlur">
          <span v-if="filters.type" class="tag">
            {{ filters.type }}
            <span class="tag-close" @click.stop="removeTag()">&times;</span>
          </span>
          <input
            ref="inputRef"
            v-model.lazy.trim="tagInput"
            @keydown.enter.prevent="addTag"
            @keydown.delete="deleteLastTag"
            @blur="addTag"
            class="tags-input-inner"
            placeholder="输入并回车添加类型"
            style="min-width: 80px; border: none; outline: none; background: transparent"
            @focus="showPreset = true"
          />
        </div>
        <transition name="fade">
          <div v-if="showPreset" class="preset-types-float" @mousedown.stop>
            <span
              v-for="preset in presetTypes"
              :key="preset"
              class="preset-type-tag"
              :class="{ selected: filters.type === preset }"
              @mousedown.prevent="selectPresetType(preset)"
            >
              {{ preset }}
            </span>
          </div>
        </transition>
      </div>
      <div class="filter-item">
        <label>最低置信度</label>
        <select v-model="filters.confidence">
          <option value="0">全部</option>
          <option value="80">80%</option>
          <option value="90">90%</option>
          <option value="95">95%</option>
        </select>
      </div>
      <div class="filter-btn">
        <button class="reset-btn" @click="resetFilters">
          <icon-go-back :size="16" color="#fff" style="margin-right: 8px;display: flex;" />
          重置筛选
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, nextTick,toRaw } from 'vue'
import IconFilter from '../icon/icon_filter.vue'
import IconGoBack from '../icon/icon_goBack.vue'

interface FilterCriteria {
  confidence: string
  startDate: string
  endDate: string
  type: string
}

const emit = defineEmits<{
  (e: 'update:filters', value: FilterCriteria): void
}>()

const filters = reactive<FilterCriteria>({
  startDate: '',
  endDate: '',
  type: '',
  confidence: '0',
})
const tagInput = ref('')
const inputRef = ref<HTMLInputElement | null>(null)
const tagsInputRef = ref<HTMLDivElement | null>(null)
const showPreset = ref(false)

const presetTypes = [
  '稻飞虱',
  '稻纵卷叶螟',
  '稻瘟病',
  '稻曲病',
  '稻纹枯病',
  '稻叶瘟',
  '稻稻热病',
  '稻白叶枯病',
  '稻螟虫',
  '稻蓟马',
]

watch(
  filters,
  () => {
    emit('update:filters', { ...toRaw(filters) })
  },
  { deep: true },
)

function scrollTagsToEnd() {
  nextTick(() => {
    if (tagsInputRef.value) {
      tagsInputRef.value.scrollLeft = tagsInputRef.value.scrollWidth
    }
  })
}

function addTag() {
  const val = tagInput.value.trim()
  if (val && filters.type !== val) {
    filters.type = val
    scrollTagsToEnd()
  }
  tagInput.value = ''
}

function selectPresetType(preset: string) {
  if (filters.type !== preset) {
    filters.type = preset
    scrollTagsToEnd()
  }
  showPreset.value = false
}

function removeTag() {
  filters.type = ''
}

function deleteLastTag(e: KeyboardEvent) {
  if (!tagInput.value && filters.type && e.key === 'Delete') {
    filters.type = ''
  }
}

function focusInput() {
  nextTick(() => inputRef.value?.focus())
  showPreset.value = true
}

function onBlur() {
  setTimeout(() => {
    showPreset.value = false
  }, 120)
}

function resetFilters() {
  filters.startDate = ''
  filters.endDate = ''
  filters.type = ''
  tagInput.value = ''
  filters.confidence = '0'
}
</script>

<style scoped lang="scss">
.filter-card {
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 6px 24px 0 rgba(0, 0, 0, 0.08), 0 1.5px 6px 0 rgba(0, 0, 0, 0.03);
  padding: 32px 40px 28px 40px;
  width: 100%;
  display: flex;
  flex-direction: column;
  border: 1.5px solid #f2f4f8;
  transition: box-shadow 0.2s;
  &:hover {
    box-shadow: 0 12px 32px 0 rgba(0, 0, 0, 0.13), 0 3px 12px 0 rgba(0, 0, 0, 0.06);
  }
}
.filter-header {
  display: flex;
  align-items: center;
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 28px;
  letter-spacing: 1px;
}
.filter-title {
  color: #23272e;
}
.filter-body {
  display: flex;
  align-items: flex-end;
  gap: 40px;
}
.filter-item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 170px;
}
label {
  font-size: 15px;
  color: #4b4b4b;
  font-weight: 500;
  margin-bottom: 2px;
}
input[type='date'], select {
  padding: 8px 14px;
  border: 1.5px solid #e5e7eb;
  border-radius: 10px;
  font-size: 15px;
  outline: none;
  background: #f8fafc;
  transition: border 0.2s, box-shadow 0.2s;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.03);
}
input[type='date']:focus, select:focus {
  border: 1.5px solid #22c55e;
  background: #fff;
}
.tags-input {
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  min-height: 40px;
  border: 1.5px solid #e5e7eb;
  border-radius: 6px;
  padding: 4px 8px;
  background: #fff;
  transition: border-color 0.2s;
  box-sizing: border-box;
  overflow-y: hidden;
  overflow-x: auto;
  max-width: 320px;
  white-space: nowrap;
}
.tags-input-inner {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 4px;
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
  width: 100%;
}
.tags-input input {
  border: none;
  outline: none;
  min-width: 60px;
  flex: 1 0 60px;
  font-size: 14px;
  background: transparent;
  margin-left: 4px;
  white-space: nowrap;
}
.tag {
  display: inline-flex;
  align-items: center;
  background: #f3f6fa;
  color: #333;
  border-radius: 4px;
  padding: 2px 8px;
  margin-right: 4px;
  font-size: 13px;
  white-space: nowrap;
}
.tag-close {
  margin-left: 4px;
  cursor: pointer;
  font-size: 14px;
  color: #b0b0b0;
  transition: color 0.2s;
}
.tag-close:hover {
  color: #ff4d4f;
}
.preset-types-float {
  position: absolute;
  left: 0;
  top: 100%;
  z-index: 10;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  padding: 8px 12px;
  margin-top: 4px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 180px;
  white-space: normal;
}
.preset-type-tag {
  background: #f3f6fa;
  color: #333;
  border-radius: 4px;
  padding: 2px 10px;
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  margin-bottom: 4px;
  white-space: nowrap;
}
.preset-type-tag:hover {
  background: #e6f7ff;
  color: #1890ff;
}
.filter-btn {
  display: flex;
  align-items: center;
  margin-left: auto;
}
.reset-btn {
  background: linear-gradient(90deg, #22c55e 0%, #16a34a 100%);
  color: #fff;
  border: none;
  border-radius: 24px;
  padding: 10px;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: background 0.2s, box-shadow 0.2s, transform 0.1s;
  box-shadow: 0 2px 8px 0 rgba(34, 197, 94, 0.08);
  letter-spacing: 1px;
}
.reset-btn:hover {
  background: linear-gradient(90deg, #16a34a 0%, #22c55e 100%);
  transform: translateY(-2px) scale(1.04);
  box-shadow: 0 6px 18px 0 rgba(34, 197, 94, 0.16);
}
.reset-btn svg {
  margin-right: 8px;
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.18s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
