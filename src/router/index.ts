// Composables
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/default/Default.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/Home.vue'),
      },
      {
        path: 'quizzes',
        name: 'QuizList',
        component: () => import('@/views/QuizList.vue'),
      },
      {
        path: 'quizzes/new',
        name: 'QuizForm',
        component: () => import('@/views/QuizForm.vue'),
      },
      {
        path: 'quizzes/:id',
        name: 'QuizDetail',
        component: () => import('@/views/QuizDetail.vue'),
        props: true,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router
