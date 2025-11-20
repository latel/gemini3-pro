<template>
  <div class="chart-container" ref="chartRef" style="height: 300px; width: 100%;"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, onUnmounted } from 'vue';
import * as echarts from 'echarts';

const props = defineProps<{
  config: {
    title: string;
    type: string;
    data: { categories: string[], values: number[] };
  }
}>();

const chartRef = ref<HTMLElement | null>(null);
let chartInstance: echarts.ECharts | null = null;

const renderChart = () => {
  if (!chartRef.value) return;
  
  if (!chartInstance) {
    chartInstance = echarts.init(chartRef.value);
  }

  const option = {
    title: { text: props.config.title },
    tooltip: {},
    xAxis: {
      data: props.config.data?.categories || []
    },
    yAxis: {},
    series: [
      {
        name: 'Sales',
        type: props.config.type || 'bar',
        data: props.config.data?.values || []
      }
    ]
  };

  chartInstance.setOption(option);
};

watch(() => props.config, () => {
  renderChart();
}, { deep: true });

onMounted(() => {
  renderChart();
  window.addEventListener('resize', () => chartInstance?.resize());
});

onUnmounted(() => {
  chartInstance?.dispose();
});
</script>
