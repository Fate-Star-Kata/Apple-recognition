<template>
  <div class="header_bar">
    <div class="header_left">
      <img class="logo" src="@/assets/images/logo/logo.png" alt="logo" />
      <span class="title">智能病虫害识别系统</span>
    </div>
    <div class="header_right">
      <template v-for="(item, idx) in navLinks" :key="item.path">
        <div v-if="item?.children" class="nav-item nav-dropdown" @mouseenter="showDropdown(idx)" @mouseleave="hideDropdown(idx)" :key="item.path">
          <RouterLink :to="item.path" :class="{ active: item.match(route.path) }">{{ item.label }}</RouterLink>
          <div v-if="hoverStates[idx]" class="dropdown-menu">
            <div v-for="child in item?.children" :key="child.label" class="dropdown-item" @click="child.action">{{ child.label }}</div>
          </div>
        </div>
        <RouterLink v-else :key="item?.path" :to="item.path" :class="{ active: item.match(route.path) }">{{ item.label }}</RouterLink>
      </template>
    </div>
  </div>
</template>
<script setup lang="ts">
import { defineComponent, computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

interface NavItem {
  path: string
  label: string
  match: (path: string) => boolean
  children?: {
    label: string
    action: () => void
  }[]
}

const hoverStates = ref([false, false, false, false, false])

const navLinks = computed((): NavItem[] => [
  { path: '/', label: '首页', match: (path:string) => path === '/' },
  { path: '/history', label: '识别历史', match: (path:string) => path.startsWith('/history') },
  { path: '/knowledge', label: '病虫害知识库', match: (path:string) => path.startsWith('/knowledge') },
  { path: '/detect/imageDetection', label: '智能检测', match: (path:string) => path.startsWith('/detect') },
  {
    path:'/user',
    label: '个人中心',
    match: (path:string) => path.startsWith('/user'),
  }
])

const showDropdown = (idx:number) => {
  hoverStates.value[idx] = true
}
const hideDropdown = (idx:number) => {
  hoverStates.value[idx] = false
}

const route = useRoute()

defineComponent({
  name: 'HeaderBar',
})
</script>
<style scoped lang="scss">
.header_bar {
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5vw;
  height: 64px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  min-width: 320px;
  width: 100%;
  box-sizing: border-box;
}
.header_left {
  display: flex;
  align-items: center;
}
.logo {
  width: 40px;
  height: 40px;
  margin-right: 12px;
}
.title {
  font-size: 22px;
  font-weight: bold;
  color: #333;
}
.header_right {
  display: flex;
  gap: 4vw;
}
.header_right a {
  font-size: 16px;
  color: #333;
  text-decoration: none;
  transition: color 0.2s;
}
.header_right a:hover {
  color: #409eff;
}
.header_right a.active {
  color: #409eff;
  font-weight: bold;
  border-bottom: 2px solid #409eff;
}
.nav-item {
  position: relative;
}
.nav-dropdown .dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 120px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  border-radius: 4px;
  z-index: 10;
  padding: 8px 0;
}
.dropdown-item {
  padding: 8px 18px;
  font-size: 15px;
  color: #333;
  cursor: pointer;
  transition: background 0.2s;
}
.dropdown-item:hover {
  background: #f2f6fc;
  color: #409eff;
}
@media (max-width: 600px) {
  .header_bar {
    flex-direction: column;
    height: auto;
    padding: 0 2vw;
  }
  .header_left {
    margin-bottom: 8px;
  }
  .header_right {
    gap: 12px;
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>
