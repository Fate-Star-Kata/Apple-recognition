<template>
  <HeaderBar />

  <div class="knowledge_index">
    <div class="content">
      <knowledgeHeader />
      <KnowledgeFilter :Filters="toRaw(Filter)" @update:search="handleSearch" />
      <KnowledgeList :items="Items" @cardClick="handleCardClick" />
    <!-- 弹窗组件调用 -->
    <KnowledgeModal :show="showModal" :item="currentItem" @close="closeModal" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, defineComponent, onMounted,toRaw } from 'vue'
import type { diseasesResult, categoriesRes, diseaseInfoRes } from '@/util/types'
import { categories ,diseases,diseaseInfo} from '@/util/Api/information'
import knowledgeHeader from '@/components/knowledge/knowledgeHeader.vue'
import KnowledgeFilter from '@/components/knowledge/KnowledgeFilter.vue'
import KnowledgeList from '@/components/knowledge/KnowledgeList.vue'
import KnowledgeModal from '@/components/knowledge/KnowledgeModal.vue'
import HeaderBar from '@/components/header_bar.vue'
defineComponent({
  name: 'KnowledgeIndex',
  components: { knowledgeHeader, KnowledgeFilter, KnowledgeList }
})
const Items = ref<diseasesResult[]>([])
const Filter = ref<categoriesRes[]>([])
const showModal = ref(false)
const selectedId = ref<number | null>(null)
const currentItem = ref<diseaseInfoRes>(null)
const handleCardClick = async (id: number) => {
  selectedId.value = id
  showModal.value = true
  currentItem.value = await diseaseInfo(id)
}
const closeModal = () => {
  showModal.value = false
  selectedId.value = null
}
const handleSearch = async (searchVal: string) => {
  Items.value = (await diseases({ search: searchVal })).results
}
onMounted(async () => {
  Filter.value = await categories()
  Items.value = (await diseases()).results
})
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixin.scss' as *;
.knowledge_index {
  @include layout;
  padding-top: 40px;
  padding-bottom: 50px;
  color: #333;
  .content {
    margin: 0 auto;
    width: 1200px;
  }
}
</style>
