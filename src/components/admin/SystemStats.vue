<template>
  <div>
    <h3 style="font-size:22px;font-weight:bold;margin-bottom:18px;">系统统计</h3>
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-label">用户总数</div>
        <div class="stat-value">{{ stats.userCount }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">识别记录数</div>
        <div class="stat-value">{{ stats.recordCount }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">模型数量</div>
        <div class="stat-value">{{ stats.modelCount }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">样本总数</div>
        <div class="stat-value">{{ systemStats.total_samples || 0 }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">准确率</div>
        <div class="stat-value">{{ systemStats.accuracy_rate ? (systemStats.accuracy_rate * 100).toFixed(1) + '%' : '0%' }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">病虫害类型</div>
        <div class="stat-value">{{ systemStats.disease_types || 0 }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">总识别次数</div>
        <div class="stat-value">{{ systemStats.total_recognitions || 0 }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">最后更新</div>
        <div class="stat-value" style="font-size:14px;">{{ systemStats.last_updated || '未知' }}</div>
      </div>
    </div>

    <!-- 数据图表 -->
    <div class="charts-section">
      <h4 style="font-size:20px;font-weight:bold;margin:32px 0 20px 0;">数据可视化</h4>
      <div class="charts-grid">
        <div class="chart-container">
          <VChart :option="finalChartOptions.diseaseDistribution" style="height: 400px;" />
        </div>
        <div class="chart-container">
          <VChart :option="finalChartOptions.recordTrend" style="height: 400px;" />
        </div>
        <div class="chart-container">
          <VChart :option="finalChartOptions.modelUsage" style="height: 400px;" />
        </div>
        <div class="chart-container">
          <VChart :option="finalChartOptions.accuracyTrend" style="height: 400px;" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'

// 系统统计数据接口
interface SystemStats {
  total_samples?: number
  accuracy_rate?: number
  disease_types?: number
  total_recognitions?: number
  last_updated?: string
}

// 图表配置接口
interface ChartOption {
  title?: {
    text: string
    left?: string
  }
  tooltip?: {
    trigger: string
    axisPointer?: {
      type: string
    }
  }
  legend?: {
    data?: string[]
    orient?: string
    left?: string
  }
  grid?: {
    left: string
    right: string
    bottom: string
    containLabel: boolean
  }
  xAxis?: {
    type: string
    boundaryGap?: boolean | number[]
    data?: string[]
  }
  yAxis?: {
    type: string
    min?: number
    max?: number
  }
  series: {
    name?: string
    type: string
    radius?: string
    stack?: string
    data: (number | { value: number; name: string })[]
    emphasis?: {
      itemStyle: {
        shadowBlur: number
        shadowOffsetX: number
        shadowColor: string
      }
    }
  }[]
  [key: string]: unknown
}

// Props
interface Props {
  stats: {
    userCount: number
    recordCount: number
    modelCount: number
  }
  systemStats: SystemStats
  chartOptions: {
    diseaseDistribution: ChartOption
    recordTrend: ChartOption
    modelUsage: ChartOption
    accuracyTrend: ChartOption
  }
}

const props = defineProps<Props>()

// 默认图表配置
const defaultChartOptions = {
  diseaseDistribution: {
    title: {
      text: '病虫害分布',
      left: 'center'
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: '病虫害类型',
        type: 'pie',
        radius: '50%',
        data: [
          { value: 1048, name: '叶斑病' },
          { value: 735, name: '蚜虫' },
          { value: 580, name: '白粉病' },
          { value: 484, name: '锈病' },
          { value: 300, name: '其他' }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  },
  recordTrend: {
    title: {
      text: '识别记录趋势',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['识别次数']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '识别次数',
        type: 'line',
        stack: 'Total',
        data: [120, 132, 101, 134, 90, 230, 210]
      }
    ]
  },
  modelUsage: {
    title: {
      text: '模型使用情况',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      boundaryGap: [0, 0.01]
    },
    yAxis: {
      type: 'category',
      data: ['YOLO v8', 'ResNet', 'VGG16', 'MobileNet']
    },
    series: [
      {
        name: '使用次数',
        type: 'bar',
        data: [18203, 23489, 29034, 104970]
      }
    ]
  },
  accuracyTrend: {
    title: {
      text: '准确率趋势',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['准确率']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月']
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100
    },
    series: [
      {
        name: '准确率',
        type: 'line',
        data: [85, 87, 89, 91, 88, 92, 94]
      }
    ]
  }
}

// 计算最终的图表配置
const finalChartOptions = computed(() => {
  return {
    diseaseDistribution: Object.keys(props.chartOptions.diseaseDistribution).length > 0 
      ? props.chartOptions.diseaseDistribution 
      : defaultChartOptions.diseaseDistribution,
    recordTrend: Object.keys(props.chartOptions.recordTrend).length > 0 
      ? props.chartOptions.recordTrend 
      : defaultChartOptions.recordTrend,
    modelUsage: Object.keys(props.chartOptions.modelUsage).length > 0 
      ? props.chartOptions.modelUsage 
      : defaultChartOptions.modelUsage,
    accuracyTrend: Object.keys(props.chartOptions.accuracyTrend).length > 0 
      ? props.chartOptions.accuracyTrend 
      : defaultChartOptions.accuracyTrend
  }
})
</script>

<style scoped lang="scss">
.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

.stat-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  padding: 24px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.stat-card:nth-child(2) {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-card:nth-child(3) {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-card:nth-child(4) {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.stat-card:nth-child(5) {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.stat-card:nth-child(6) {
  background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
  color: #333;
}

.stat-card:nth-child(7) {
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  color: #333;
}

.stat-card:nth-child(8) {
  background: linear-gradient(135deg, #ff8a80 0%, #ea4c89 100%);
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 8px;
  font-weight: 500;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  line-height: 1.2;
}

.charts-section {
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 24px;
  margin-top: 20px;
}

.chart-container {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.chart-container:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.12);
}

@media (max-width: 768px) {
  .stats-cards {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 16px;
  }

  .stat-card {
    padding: 16px;
  }

  .stat-value {
    font-size: 24px;
  }

  .charts-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .chart-container {
    padding: 16px;
  }
}
</style>
