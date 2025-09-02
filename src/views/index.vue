<template>
  <HeaderBar />
  <div class="home_index">
    <div class="main-header">
      <SystemIntroduction />
    </div>
    <div class="chart-and-cards">
      <div class="left-chart">
        <RecordCard title="历史病害数量对比" icon="bar-chart">
          <div class="disease-bar-chart">
            <v-chart :option="barChartOption" autoresize style="height: 320px; width: 100%" />
          </div>
        </RecordCard>
      </div>
      <div class="right-cards">
        <RecordCard style="margin: 0; width: fit-content" title="知识库查询" icon="search">
          <div class="knowledge-link">
            <router-link to="/knowledge">进入知识库</router-link>
          </div>
        </RecordCard>
        <RecordCard style="margin: 0; width: fit-content" title="识别历史" icon="list">
          <div class="history-link">
            <router-link to="/history">查看识别历史</router-link>
          </div>
        </RecordCard>
        <RecordCard style="margin: 0; width: fit-content" title="用户中心" icon="user">
          <div class="user-link">
            <router-link to="/user">进入用户中心</router-link>
          </div>
        </RecordCard>
      </div>
    </div>
    <RecordCard title="上传图片进行病虫害识别" icon="upload">
      <div class="upload">
        <ReceiveFiles model="image" @file-selected="handleFileSelected" />
      </div>
    </RecordCard>
    <RecordCard title="最近识别记录" icon="history">
      <div class="record">
        <HistoryCard
          v-for="item in historyList"
          :key="item.id"
          :img="item.image"
          :imgDescribe="item.disease_name"
          :disease="item.disease_name"
          :confidence="item.confidence.toString()"
          :time="item.recognition_time"
        />
      </div>
    </RecordCard>

    <!-- 左右布局部分 -->

    <IndexFooter />
  </div>
</template>

<script setup lang="ts">
import { defineComponent, onMounted, ref } from 'vue'
import { recent, history } from '@/util/Api/information'
import type { recentRes, historyRes, historyItem } from '@/util/types'
import SystemIntroduction from '@/components/index/SystemIntroduction.vue'
import ReceiveFiles from '@/components/generic/ReceiveFiles.vue'
import RecordCard from '@/components/generic/RecordCard.vue'
import HistoryCard from '@/components/generic/HistoryCard.vue'
import IndexFooter from '@/components/index/Footer.vue'
import HeaderBar from '@/components/header_bar.vue'

import router from '@/router'
import { use } from 'echarts/core'
import VChart from 'vue-echarts'
import { BarChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, GridComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
use([BarChart, TitleComponent, TooltipComponent, GridComponent, CanvasRenderer])

defineComponent({ name: 'HomeIndex' })
const historyList = ref<recentRes[]>([])
const barChartOption = ref({})
const handleFileSelected = (file: File) => {
  console.log(file)
  router.push({ path: '/detect' })
}
onMounted(async () => {
  const res = await recent({ limit: 3 })
  historyList.value = res.data
  // 获取全部历史数据，统计各病害数量
  const historyRes: historyRes = await history({ page_size: 1000 })
  const diseaseCount: Record<string, number> = {}
  historyRes.results.forEach((item: historyItem) => {
    diseaseCount[item.disease_name] = (diseaseCount[item.disease_name] || 0) + 1
  })
  const diseaseNames = Object.keys(diseaseCount)
  const counts = Object.values(diseaseCount)
  barChartOption.value = {
    title: { text: '历史病害数量对比', left: 'center' },
    tooltip: {},
    grid: { left: 40, right: 20, bottom: 40, top: 60 },
    xAxis: { type: 'category', data: diseaseNames, axisLabel: { rotate: 30 } },
    yAxis: { type: 'value' },
    series: [{ type: 'bar', data: counts, itemStyle: { color: '#4e8cff' } }],
  }
})
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixin.scss' as *;

.home_index {
  @include layout;
  padding-top: 40px;

  .main-header {
    margin-bottom: 32px;
  }

  .upload {
    height: fit-content;
  }

  .record {
    display: flex;
    gap: 32px;
    justify-content: center;
    align-items: stretch;
    margin-top: 32px;
  }

  /* 新增左右布局 */
  .chart-and-cards {
    width: 1000px;
    margin: auto;
    display: flex;
    gap: 32px;
    margin-top: 32px;
    align-items: baseline;

    .left-chart {
      width: 48%;
    }

    .right-cards {
      width: 48%;
      display: flex;
      flex-direction: row;
      gap: 24px;
      flex-wrap: wrap;
      justify-content: flex-end
    }
  }

  .disease-bar-chart {
    background: #f8fbff;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(78, 140, 255, 0.08);
    padding: 24px 16px 8px 16px;
  }

  .knowledge-link,
  .history-link,
  .user-link {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 60px;
    font-size: 18px;
    font-weight: 500;

    a {
      color: #4e8cff;
      text-decoration: none;
      transition: color 0.2s;
      &:hover {
        color: #0056b3;
      }
    }
  }
}
</style>
