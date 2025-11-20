<template>
  <div class="container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Projects</h2>
      <button class="btn btn-primary" @click="createProject">
        <i class="bi bi-plus-lg"></i> New Project
      </button>
    </div>
    <div class="row">
      <div class="col-md-4 mb-3" v-for="project in projects" :key="project.id">
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">{{ project.name }}</h5>
            <p class="card-text">{{ project.description }}</p>
            <router-link :to="`/project/${project.id}`" class="btn btn-outline-primary">
              Open Project
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface Project {
  id: number;
  name: string;
  description: string;
}

const projects = ref<Project[]>([]);

const fetchProjects = async () => {
  try {
    const res = await fetch('http://localhost:7001/api/projects');
    projects.value = await res.json();
  } catch (e) {
    console.error(e);
  }
};

const createProject = async () => {
  const name = prompt('Project Name:');
  if (!name) return;
  const description = prompt('Description:');
  
  await fetch('http://localhost:7001/api/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, description })
  });
  fetchProjects();
};

onMounted(fetchProjects);
</script>
