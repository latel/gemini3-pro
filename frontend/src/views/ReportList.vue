<template>
  <div class="container mt-4">
    <nav aria-label="breadcrumb">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><router-link to="/">Projects</router-link></li>
        <li class="breadcrumb-item active" aria-current="page">Reports</li>
      </ol>
    </nav>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Reports</h2>
      <button class="btn btn-primary" @click="createReport">
        <i class="bi bi-plus-lg"></i> New Report
      </button>
    </div>
    <div class="list-group">
      <div v-for="report in reports" :key="report.id" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
        <div>
          <h5 class="mb-1">{{ report.name }}</h5>
          <small>Last updated: {{ new Date(report.updated_at).toLocaleString() }}</small>
        </div>
        <div class="btn-group">
          <router-link :to="`/report/${report.id}/view`" class="btn btn-sm btn-outline-secondary">View</router-link>
          <router-link :to="`/report/${report.id}/edit`" class="btn btn-sm btn-outline-primary">Edit</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

interface Report {
  id: number;
  name: string;
  updated_at: string;
}

const route = useRoute();
const projectId = route.params.id;
const reports = ref<Report[]>([]);

const fetchReports = async () => {
  try {
    const res = await fetch(`http://localhost:7001/api/reports?projectId=${projectId}`);
    reports.value = await res.json();
  } catch (e) {
    console.error(e);
  }
};

const createReport = async () => {
  const name = prompt('Report Name:');
  if (!name) return;
  
  await fetch('http://localhost:7001/api/reports', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      name, 
      project_id: Number(projectId),
      config: { components: [] } // Initial empty config
    })
  });
  fetchReports();
};

onMounted(fetchReports);
</script>
