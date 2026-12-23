<script setup>
import { computed, onMounted, ref } from 'vue'
const blank = () => ({ studentId:'', fullName:'', gender:'', dob:'', email:'', phone:'', major:'' })
const form = ref(blank()), records = ref([]), editing = ref(null), errors = ref({})
const majors = ['Information Technology','Computer Science','Business Administration','Accounting','English','Other']
function load(){ records.value=JSON.parse(localStorage.getItem('srms-students')||'[]') }
function save(){ localStorage.setItem('srms-students',JSON.stringify(records.value)) }
onMounted(load)
function submit(){
  errors.value={}
  for(const key of Object.keys(form.value)) if(!String(form.value[key]||'').trim()) errors.value[key]='This field is required.'
  if(form.value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) errors.value.email='Enter a valid email address.'
  if(records.value.some(r=>r.studentId===form.value.studentId && r.id!==editing.value)) errors.value.studentId='Student ID already exists.'
  if(Object.keys(errors.value).length) return
  if(editing.value){ const i=records.value.findIndex(r=>r.id===editing.value); records.value[i]={...form.value,id:editing.value}; }
  else records.value.unshift({...form.value,id:Date.now()})
  const wasEditing = !!editing.value; save(); cancel(); alert(wasEditing ? 'Student updated successfully.' : 'Student registered successfully.')
}
function edit(row){ editing.value=row.id; form.value={...row}; window.scrollTo({top:0,behavior:'smooth'}) }
function remove(row){ if(confirm(`Delete ${row.fullName}?`)){records.value=records.value.filter(r=>r.id!==row.id);save()} }
function cancel(){form.value=blank();editing.value=null;errors.value={}}
const inputFields=[['studentId','Student ID'],['fullName','Full Name'],['email','Email'],['phone','Phone Number']]
const search=ref('')
const filtered=computed(()=>records.value.filter(r=>[r.studentId,r.fullName,r.email,r.major].join(' ').toLowerCase().includes(search.value.toLowerCase())))
</script>
<template>
<div class="space-y-6">
  <div class="flex flex-wrap items-end justify-between gap-3"><div><p class="section-kicker">STUDENT RECORDS</p><h2 class="section-title">Student Management</h2><p class="mt-2 text-sm text-slate-500">Register, update and manage student information.</p></div><span class="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">{{ records.length }} students</span></div>
  <section class="content-card">
    <div class="mb-5 flex items-center justify-between"><div><h3 class="text-lg font-extrabold">{{ editing ? 'Edit Student' : 'Register New Student' }}</h3><p class="mt-1 text-xs text-slate-400">Fields marked with * are required.</p></div><button v-if="editing" @click="cancel" class="text-sm font-bold text-slate-500">Cancel edit</button></div>
    <form @submit.prevent="submit" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <label v-for="[key,label] in inputFields" :key="key" class="field-label">{{ label }} *<input v-model="form[key]" :type="key==='email'?'email':'text'" class="field-input" :placeholder="`Enter ${label.toLowerCase()}`"><small v-if="errors[key]" class="error-text">{{ errors[key] }}</small></label>
      <label class="field-label">Gender *<select v-model="form.gender" class="field-input"><option value="" disabled>Select gender</option><option>Male</option><option>Female</option><option>Other</option></select><small v-if="errors.gender" class="error-text">{{ errors.gender }}</small></label>
      <label class="field-label">Date of Birth *<input v-model="form.dob" type="date" class="field-input"><small v-if="errors.dob" class="error-text">{{ errors.dob }}</small></label>
      <label class="field-label">Major *<select v-model="form.major" class="field-input"><option value="" disabled>Select major</option><option v-for="m in majors" :key="m">{{m}}</option></select><small v-if="errors.major" class="error-text">{{ errors.major }}</small></label>
      <div class="flex items-end gap-2 sm:col-span-2 lg:col-span-3"><button class="primary-btn" type="submit">{{ editing?'Save Changes':'Register Student' }}</button><button type="button" @click="cancel" class="secondary-btn">Clear</button></div>
    </form>
  </section>
  <section class="content-card">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3"><h3 class="text-lg font-extrabold">Student List</h3><input v-model="search" class="field-input max-w-xs" placeholder="Search students..."></div>
    <div class="overflow-x-auto"><table class="data-table"><thead><tr><th>Student ID</th><th>Full Name</th><th>Email</th><th>Phone</th><th>Gender</th><th>Major</th><th>Actions</th></tr></thead><tbody>
      <tr v-for="row in filtered" :key="row.id"><td class="font-bold text-blue-700">{{row.studentId}}</td><td class="font-semibold">{{row.fullName}}</td><td>{{row.email}}</td><td>{{row.phone}}</td><td>{{row.gender}}</td><td>{{row.major}}</td><td><div class="flex gap-2"><button @click="edit(row)" class="action-edit">Edit</button><button @click="remove(row)" class="action-delete">Delete</button></div></td></tr>
      <tr v-if="!filtered.length"><td colspan="7" class="py-10 text-center text-slate-400">No student records found. Add your first student above.</td></tr>
    </tbody></table></div>
  </section>
</div>
</template>
