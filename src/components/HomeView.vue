<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
const students = ref([])
const products = ref([])
const feedback = ref([])
function load() {
  students.value = JSON.parse(localStorage.getItem('srms-students') || '[]')
  products.value = JSON.parse(localStorage.getItem('srms-products') || '[]')
  feedback.value = JSON.parse(localStorage.getItem('srms-feedback') || '[]')
}
onMounted(load)
const cards = computed(() => [
  { label: 'Total Students', value: students.value.length, icon: '♙', color: 'blue', to: '/students' },
  { label: 'Total Products', value: products.value.length, icon: '▤', color: 'violet', to: '/products' },
  { label: 'Feedback Received', value: feedback.value.length, icon: '☆', color: 'amber', to: '/feedback' },
])
</script>
<template>
  <div class="space-y-7">
    <section class="hero-panel">
      <div class="relative z-10 max-w-2xl">
        <p class="text-xs font-bold uppercase tracking-[.2em] text-blue-200">Welcome to StudentHub</p>
        <h2 class="mt-4 text-3xl font-black leading-tight text-white md:text-4xl">Manage your students.<br><span class="text-blue-200">Simplify your workflow.</span></h2>
        <p class="mt-4 max-w-xl text-sm leading-6 text-blue-100">A simple place to manage student registrations, profile information, products and feedback.</p>
        <RouterLink to="/students" class="mt-7 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-900 shadow-lg hover:bg-blue-50">Manage Students <span class="ml-3">→</span></RouterLink>
      </div>
      <div class="hero-orb">SH</div>
    </section>
    <section>
      <div class="mb-4 flex items-end justify-between"><div><p class="section-kicker">AT A GLANCE</p><h2 class="section-title">System overview</h2></div><span class="text-xs text-slate-400">Live local records</span></div>
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <RouterLink v-for="card in cards" :key="card.label" :to="card.to" class="stat-card">
          <div class="flex items-center justify-between"><span class="text-sm font-semibold text-slate-500">{{ card.label }}</span><span class="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-xl text-blue-700">{{ card.icon }}</span></div>
          <p class="mt-5 text-3xl font-black text-slate-900">{{ card.value }}</p><p class="mt-1 text-xs font-semibold text-blue-600">View records →</p>
        </RouterLink>
      </div>
    </section>
    <section class="grid gap-4 lg:grid-cols-2">
      <div class="content-card"><p class="section-kicker">GET STARTED</p><h3 class="mt-2 text-lg font-extrabold">Student registration</h3><p class="mt-2 text-sm leading-6 text-slate-500">Add student details, view the records list, update information or remove a record.</p><RouterLink to="/students" class="mt-5 inline-flex rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700">Open Student Management</RouterLink></div>
      <div class="content-card"><p class="section-kicker">KEEP IN TOUCH</p><h3 class="mt-2 text-lg font-extrabold">Contact & feedback</h3><p class="mt-2 text-sm leading-6 text-slate-500">Send a message to the system team or share your experience with a service rating.</p><div class="mt-5 flex gap-3"><RouterLink to="/contact" class="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700">Contact</RouterLink><RouterLink to="/feedback" class="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700">Feedback</RouterLink></div></div>
    </section>
  </div>
</template>
