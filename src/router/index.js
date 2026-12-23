import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../components/HomeView.vue'
import LoginView from '../components/LoginView.vue'
import RegisterView from '../components/RegisterView.vue'
import StudentsView from '../components/StudentsView.vue'
import ProductsView from '../components/ProductsView.vue'
import ProfileView from '../components/ProfileView.vue'
import ContactView from '../components/ContactView.vue'
import FeedbackView from '../components/FeedbackView.vue'

const routes = [
  { path: '/', component: HomeView, meta: { title: 'Dashboard' } },
  { path: '/login', component: LoginView, meta: { auth: true, title: 'Login' } },
  { path: '/register', component: RegisterView, meta: { auth: true, title: 'Registration' } },
  { path: '/students', component: StudentsView, meta: { title: 'Student Management' } },
  { path: '/products', component: ProductsView, meta: { title: 'Product Management' } },
  { path: '/profile', component: ProfileView, meta: { title: 'User Profile' } },
  { path: '/contact', component: ContactView, meta: { title: 'Contact Us' } },
  { path: '/feedback', component: FeedbackView, meta: { title: 'Feedback' } },
]
const router = createRouter({ history: createWebHashHistory(import.meta.env.BASE_URL), routes })
export default router
