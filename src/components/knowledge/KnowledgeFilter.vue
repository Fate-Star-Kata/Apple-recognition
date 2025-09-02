<template>
  <div class="filter">
    <div class="search-bar">
      <input class="search-input" v-model="search" placeholder="搜索病虫害名称、症状或防治方法..." />
      <button class="search-btn" @click="handleSearch">
        <span class="icon-search">🔍</span> 搜索
      </button>
    </div>
    <!-- <div class="category-bar">
      <button
        v-for="(item, idx) in Filters"
        :key="item.id"
        class="category-btn"
        :class="{ active: idx === activeIndex }"
        @click="handleCategoryClick(idx)"
      >
        {{ item.name }}
      </button>
    </div> -->
  </div>
</template>
<script setup lang="ts">
import { categoriesRes } from '@/util/types'
import { ref, defineProps, watch } from 'vue'
const emit = defineEmits(['update:search'])
const props = defineProps({
  Filters: { type: Array<categoriesRes>, default: () => [] }
})
const activeIndex = ref(-1)
const search = ref('')
const handleSearch = () => {
  emit('update:search', search.value)
}
watch(search, (val) => {
  emit('update:search', val)
})
watch(() => props.Filters, () => {
  activeIndex.value = -1
  search.value = ''
})
</script>
<style scoped lang="scss">
.filter {
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 2px 8px 0 rgba(36, 180, 120, 0.06);
  padding: 32px 36px 24px 36px;
  margin: 32px 0 24px 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.search-bar {
  width: 100%;
  display: flex;
  align-items: center;
  margin-bottom: 24px;
}
.search-input {
  flex: 1;
  height: 56px;
  border: 2px solid #e3f6ef;
  border-radius: 32px;
  padding: 0 28px;
  font-size: 18px;
  outline: none;
  background: #fafbfc;
  transition: border 0.2s;
}
.search-input:focus {
  border-color: #27c2e6;
}
.search-btn {
  margin-left: 24px;
  height: 56px;
  min-width: 120px;
  border-radius: 32px;
  background: linear-gradient(90deg, #34d97b 0%, #27c2e6 100%);
  color: #fff;
  font-size: 20px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}
.search-btn .icon-search {
  font-size: 20px;
  margin-right: 8px;
}
.category-bar {
  display: flex;
  gap: 18px;
  margin-top: 0;
}
.category-btn {
  min-width: 92px;
  height: 48px;
  padding: 0 24px;
  border: 2px solid #27c2e6;
  border-radius: 24px;
  background: #fff;
  color: #27c2e6;
  font-size: 18px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border 0.2s;
}
.category-btn.active,
.category-btn:hover {
  background: linear-gradient(90deg, #34d97b 0%, #27c2e6 100%);
  color: #fff;
  border-color: #27c2e6;
}
</style>
