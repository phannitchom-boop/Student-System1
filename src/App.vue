<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink, RouterView } from 'vue-router'
const route = useRoute()
const router = useRouter()
const isAuth = computed(() => route.meta.auth)
const links = [
  { to: '/', label: 'Dashboard', icon: '▦' },
  { to: '/students', label: 'Students', icon: '♙' },
  { to: '/products', label: 'Products', icon: '▤' },
  { to: '/profile', label: 'User Profile', icon: '◉' },
  { to: '/contact', label: 'Contact', icon: '✉' },
  { to: '/feedback', label: 'Feedback', icon: '☆' },
]
function logout() {
  localStorage.removeItem('srms-user')
  router.push('/login')
}
</script>

<template>
  <div v-if="isAuth" class="min-h-screen bg-slate-50">
    <RouterView />
  </div>
  <div v-else class="min-h-screen bg-slate-50 lg:flex">
    <aside class="sidebar">
      <RouterLink to="/" class="flex items-center gap-3 px-6 py-7">
        <span class="brand-icon">S</span>
        <span class="text-lg font-extrabold tracking-tight">STUDENT<span class="text-blue-400">HUB</span></span>
      </RouterLink>
      <p class="px-6 pb-3 text-[10px] font-bold uppercase tracking-[.2em] text-slate-500">Workspace</p>
      <nav class="space-y-1 px-3">
        <RouterLink v-for="item in links" :key="item.to" :to="item.to" class="side-link">
          <span class="w-6 text-center text-lg">{{ item.icon }}</span>{{ item.label }}
        </RouterLink>
      </nav>
      <div class="absolute bottom-6 left-5 right-5 rounded-2xl border border-slate-700 bg-slate-800/70 p-4">
        <p class="text-sm font-bold text-white">StudentHub</p>
        <p class="mt-1 text-xs text-slate-400">Registration Management System</p>
        <button @click="logout" class="mt-4 w-full rounded-xl bg-slate-700 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-slate-600">Sign out</button>
      </div>
    </aside>
    <main class="min-w-0 flex-1">
      <header class="topbar">
        <div>
          <p class="text-xs font-semibold uppercase tracking-widest text-slate-400">Student Management</p>
          <h1 class="mt-1 text-xl font-extrabold text-slate-800">{{ route.meta.title || 'Dashboard' }}</h1>
        </div>
        <div class="flex items-center gap-3">
          <div class="hidden text-right sm:block"><p class="text-sm font-bold text-slate-700">Administrator</p><p class="text-xs text-slate-400">System manager</p></div>
          <div class="grid h-10 w-10 place-items-center rounded-full bg-blue-100 font-bold text-blue-700">A</div>
        </div>
      </header>
      <div class="mx-auto max-w-7xl p-5 md:p-8"><RouterView /></div>
    </main>
  </div>
</template>
