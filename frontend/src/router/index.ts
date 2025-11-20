import { createRouter, createWebHistory } from 'vue-router'
import ProjectList from '../views/ProjectList.vue'
import ReportList from '../views/ReportList.vue'
import ReportEditor from '../views/ReportEditor.vue'
import ReportViewer from '../views/ReportViewer.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: ProjectList
    },
    {
      path: '/project/:id',
      name: 'project-reports',
      component: ReportList
    },
    {
      path: '/report/:id/edit',
      name: 'report-edit',
      component: ReportEditor
    },
    {
      path: '/report/:id/view',
      name: 'report-view',
      component: ReportViewer
    }
  ]
})

export default router
