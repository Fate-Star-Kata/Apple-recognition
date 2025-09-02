<template>
  <HeaderBar />

  <div class="detect_index">
    <div class="sidebar">
      <div class="sidebar-title">
        <span class="sidebar-title-icon"> <icon-microscope /> </span>
        检测模块
      </div>
      <ul class="sidebar-menu">
        <li
          v-for="(item, idx) in menuList"
          :key="item.label"
          :class="['sidebar-menu-item', activeIndex === idx ? 'active' : '']"
          @click="setActive(idx); goTo(item.path)"
        >
          <span class="sidebar-menu-icon"><component :is="item.icon" :size="20" /></span>
          {{ item.label }}
        </li>
      </ul>
    </div>
    <div class="detect-content">
      <RouterView />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, defineComponent, onMounted } from 'vue'
  import { RouterView, useRouter } from 'vue-router'

  import iconMicroscope from '@/components/icon/icon_microscope.vue'
  import iconPicture from '@/components/icon/icon_picture.vue'
  import iconPictureRecording from '@/components/icon/icon_pictureRecording.vue'
  import iconVideo from '@/components/icon/icon_video.vue'
  import HeaderBar from '@/components/header_bar.vue'

  defineComponent({
    name: 'DetectIndex',
  })

  const router = useRouter()
  const activeIndex = ref(0)
  const menuList = [
    { label: '图片识别', icon: iconPicture, path: '/imageDetection', default: true },
    { label: '视频识别', icon: iconVideo, path: '/videoDetection' },
    { label: '实时检测', icon: iconPictureRecording, path: '/realTimeDetection' }
  ]

  function setActive(idx: number) {
    activeIndex.value = idx
  }

  function goTo(path: string) {
    router.push('/detect' + path)
  }

  onMounted(() => {
    // 检查是否是首次进入并且当前路径不是某个子路由
    const currentPath = router.currentRoute.value.path
    const defaultItem = menuList.find(item => item.default)

    if (defaultItem && currentPath === '/detect') {
      // 自动跳转到默认子路由
      router.replace('/detect' + defaultItem.path)
      activeIndex.value = menuList.indexOf(defaultItem)
    } else {
      // 如果刷新在某个子路由上，设置对应的高亮
      const idx = menuList.findIndex(item => item.path === currentPath)
      if (idx >= 0) activeIndex.value = idx
    }
  })
  </script>


<style scoped lang="scss">
@use '@/assets/styles/mixin.scss' as *;
.detect_index {
  @include layout;
  display: flex;
  height: 100vh;
  background: #f5f7fa;
}
.sidebar {
  width: 240px;
  height: 100vh;
  background: linear-gradient(135deg, #eaf6fb 0%, #dbe6f3 100%);
  color: #333;
  display: flex;
  flex-direction: column;
  padding-top: 24px;
}
.sidebar-title {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  padding-left: 24px;
}
.sidebar-title-icon {
  margin-right: 10px;
  font-size: 22px;
  color: #4fc3f7;
}
.sidebar-menu {
  list-style: none;
  padding: 0;
  margin: 0;
}
.sidebar-menu-item {
  display: flex;
  align-items: center;
  font-size: 18px;
  padding: 16px 24px;
  cursor: pointer;
  transition: background 0.2s;
  border-radius: 4px 0 0 4px;
  margin-bottom: 8px;
}
.sidebar-menu-item.active {
  background: #2196f3;
  color: #fff;
}
.sidebar-menu-icon {
  margin-right: 12px;
  font-size: 20px;
}
.detect-content {
  flex: 1;
  background: #fff;
  padding: 40px 32px;
  min-height: 100vh;
}
</style>
