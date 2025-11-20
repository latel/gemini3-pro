<template>
  <div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>{{ report?.name }}</h2>
      <button class="btn btn-outline-secondary" @click="$router.back()">Back</button>
    </div>
    
    <div class="bg-white shadow-sm p-4 min-vh-100">
      <div v-if="report?.config?.components" class="row">
        <div v-for="element in report.config.components" :key="element.id" class="col-12 mb-3">
          <component :is="getComponentType(element.type)" :config="element.props" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import ChartComponent from '../components/ChartComponent.vue';
import TextComponent from '../components/TextComponent.vue';

const route = useRoute();
const reportId = route.params.id;
const report = ref<any>(null);

const getComponentType = (type: string) => {
  if (type === 'chart') return ChartComponent;
  if (type === 'text') return TextComponent;
  return 'div';
};

const fetchReport = async () => {
  try {
    const res = await fetch(`http://localhost:7001/api/reports/${reportId}`);
    report.value = await res.json();
  } catch (e) {
    console.error(e);
  }
};

onMounted(fetchReport);
</script>
