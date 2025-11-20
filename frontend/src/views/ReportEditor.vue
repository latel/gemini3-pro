<template>
  <div class="d-flex flex-column vh-100">
    <nav class="navbar navbar-light bg-light border-bottom px-3">
      <span class="navbar-brand mb-0 h1">Report Editor: {{ report?.name }}</span>
      <div>
        <button class="btn btn-outline-secondary me-2" @click="$router.back()">Back</button>
        <button class="btn btn-primary" @click="saveReport">Save</button>
      </div>
    </nav>
    <div class="d-flex flex-grow-1 overflow-hidden">
      <!-- Component Palette -->
      <div class="border-end bg-light p-3" style="width: 250px; overflow-y: auto;">
        <h5>Components</h5>
        <draggable 
          :list="availableComponents" 
          :group="{ name: 'components', pull: 'clone', put: false }" 
          :clone="cloneComponent"
          item-key="type"
        >
          <template #item="{ element }">
            <div class="card mb-2 cursor-move">
              <div class="card-body p-2">
                <i :class="element.icon"></i> {{ element.label }}
              </div>
            </div>
          </template>
        </draggable>
      </div>

      <!-- Canvas -->
      <div class="flex-grow-1 bg-secondary bg-opacity-10 p-4 overflow-y-auto">
        <div class="bg-white shadow-sm min-vh-100 p-4" style="max-width: 1200px; margin: 0 auto;">
          <draggable 
            v-model="reportConfig.components" 
            group="components" 
            item-key="id"
            class="row"
          >
            <template #item="{ element }">
              <div 
                class="col-12 mb-3 position-relative component-wrapper" 
                :class="{ 'border border-primary': selectedComponent?.id === element.id }"
                @click="selectComponent(element)"
              >
                <div class="component-content p-2 border border-dashed">
                  <!-- Dynamic Component Rendering -->
                  <component :is="getComponentType(element.type)" :config="element.props" />
                  
                  <div class="position-absolute top-0 end-0 p-1">
                    <button class="btn btn-sm btn-danger" @click.stop="removeComponent(element.id)">
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </template>
          </draggable>
          <div v-if="reportConfig.components.length === 0" class="text-center text-muted py-5">
            Drag components here
          </div>
        </div>
      </div>

      <!-- Property Panel -->
      <div class="border-start bg-light p-3" style="width: 300px; overflow-y: auto;">
        <h5>Properties</h5>
        <div v-if="selectedComponent">
          <div class="mb-3">
            <label class="form-label">Component ID</label>
            <input type="text" class="form-control" :value="selectedComponent.id" disabled>
          </div>
          
          <!-- Simple Property Editor based on Schema -->
          <div v-for="(schema, key) in getComponentSchema(selectedComponent.type)" :key="key" class="mb-3">
            <label class="form-label">{{ schema.title || key }}</label>
            
            <input v-if="schema.type === 'string'" type="text" class="form-control" v-model="selectedComponent.props[key]">
            <input v-else-if="schema.type === 'number'" type="number" class="form-control" v-model.number="selectedComponent.props[key]">
            <select v-else-if="schema.type === 'select'" class="form-select" v-model="selectedComponent.props[key]">
              <option v-for="opt in schema.options" :key="opt" :value="opt">{{ opt }}</option>
            </select>
            <textarea v-else-if="schema.type === 'json'" class="form-control" rows="5" :value="JSON.stringify(selectedComponent.props[key], null, 2)" @input="updateJsonProp(key, $event)"></textarea>
          </div>

        </div>
        <div v-else class="text-muted">
          Select a component to edit properties
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import draggable from 'vuedraggable';
import ChartComponent from '../components/ChartComponent.vue';
import TextComponent from '../components/TextComponent.vue';

const route = useRoute();
const reportId = route.params.id;
const report = ref<any>(null);
const reportConfig = ref({ components: [] as any[] });
const selectedComponent = ref<any>(null);

const availableComponents = [
  { type: 'text', label: 'Text Block', icon: 'bi bi-type' },
  { type: 'chart', label: 'Chart', icon: 'bi bi-graph-up' },
];

const componentSchemas: any = {
  text: {
    content: { type: 'string', title: 'Content' },
    fontSize: { type: 'number', title: 'Font Size' },
    align: { type: 'select', title: 'Alignment', options: ['left', 'center', 'right'] }
  },
  chart: {
    title: { type: 'string', title: 'Chart Title' },
    type: { type: 'select', title: 'Chart Type', options: ['bar', 'line', 'pie'] },
    data: { type: 'json', title: 'Chart Data (JSON)' }
  }
};

const cloneComponent = (origin: any) => {
  return {
    id: Date.now().toString(),
    type: origin.type,
    props: getDefaultProps(origin.type)
  };
};

const getDefaultProps = (type: string) => {
  if (type === 'text') return { content: 'Hello World', fontSize: 16, align: 'left' };
  if (type === 'chart') return { 
    title: 'My Chart', 
    type: 'bar', 
    data: { categories: ['A', 'B', 'C'], values: [10, 20, 30] } 
  };
  return {};
};

const getComponentType = (type: string) => {
  if (type === 'chart') return ChartComponent;
  if (type === 'text') return TextComponent;
  return 'div';
};

const getComponentSchema = (type: string) => {
  return componentSchemas[type] || {};
};

const selectComponent = (component: any) => {
  selectedComponent.value = component;
};

const removeComponent = (id: string) => {
  reportConfig.value.components = reportConfig.value.components.filter((c: any) => c.id !== id);
  if (selectedComponent.value?.id === id) {
    selectedComponent.value = null;
  }
};

const updateJsonProp = (key: string, event: any) => {
  try {
    selectedComponent.value.props[key] = JSON.parse(event.target.value);
  } catch (e) {
    // ignore invalid json
  }
};

const fetchReport = async () => {
  try {
    const res = await fetch(`http://localhost:7001/api/reports/${reportId}`);
    report.value = await res.json();
    if (report.value.config) {
      reportConfig.value = report.value.config;
    }
  } catch (e) {
    console.error(e);
  }
};

const saveReport = async () => {
  await fetch(`http://localhost:7001/api/reports/${reportId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...report.value, config: reportConfig.value })
  });
  alert('Saved!');
};

onMounted(fetchReport);
</script>

<style scoped>
.cursor-move {
  cursor: move;
}
.component-wrapper:hover .component-content {
  border-color: #0d6efd !important;
}
</style>
