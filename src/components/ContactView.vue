<script setup>
import { onMounted, ref } from 'vue'
const blank=()=>({name:'',email:'',subject:'',message:''})
const form=ref(blank()),status=ref(''),records=ref([]),editing=ref(null)
function load(){records.value=JSON.parse(localStorage.getItem('srms-contact')||'[]')}
function save(){localStorage.setItem('srms-contact',JSON.stringify(records.value))}
onMounted(load)
function submit(){
  status.value=''
  if(Object.values(form.value).some(v=>!v.trim())){status.value='Please complete all fields.';return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)){status.value='Please enter a valid email.';return}
  const wasEditing=!!editing.value
  if(wasEditing){const i=records.value.findIndex(x=>x.id===editing.value);records.value[i]={...form.value,id:editing.value}}
  else records.value.unshift({...form.value,id:Date.now()})
  save();form.value=blank();editing.value=null;status.value=wasEditing?'Message updated successfully.':'Your message has been submitted successfully.'
}
function edit(x){editing.value=x.id;form.value={name:x.name,email:x.email,subject:x.subject,message:x.message};window.scrollTo({top:0,behavior:'smooth'})}
function cancel(){form.value=blank();editing.value=null;status.value=''}
function remove(x){if(confirm('Delete this message?')){records.value=records.value.filter(r=>r.id!==x.id);save()}}
</script>
<template><div class="max-w-4xl space-y-6">
<div><p class="section-kicker">WE ARE HERE TO HELP</p><h2 class="section-title">Contact Us</h2><p class="mt-2 text-sm text-slate-500">Send a message to the StudentHub team.</p></div>
<section class="content-card"><h3 class="mb-5 text-lg font-extrabold">{{editing?'Edit Message':'Send a Message'}}</h3><form @submit.prevent="submit" class="grid gap-4 sm:grid-cols-2">
<label class="field-label">Name *<input v-model="form.name" required class="field-input" placeholder="Your name"></label>
<label class="field-label">Email *<input v-model="form.email" type="email" required class="field-input" placeholder="you@example.com"></label>
<label class="field-label sm:col-span-2">Subject *<input v-model="form.subject" required class="field-input" placeholder="How can we help?"></label>
<label class="field-label sm:col-span-2">Message *<textarea v-model="form.message" rows="5" required class="field-input" placeholder="Write your message..."></textarea></label>
<p v-if="status" class="text-sm font-semibold text-blue-700 sm:col-span-2">{{status}}</p>
<div class="flex gap-2 sm:col-span-2"><button class="primary-btn">{{editing?'Save Changes':'Send Message'}}</button><button v-if="editing" type="button" @click="cancel" class="secondary-btn">Cancel</button></div>
</form></section>
<section class="content-card"><h3 class="mb-4 text-lg font-extrabold">Submitted Messages</h3><div v-if="!records.length" class="py-8 text-center text-sm text-slate-400">No messages submitted yet.</div>
<div v-for="x in records" :key="x.id" class="flex flex-wrap items-start justify-between gap-4 border-t border-slate-100 py-4"><div><p class="font-bold text-slate-800">{{x.subject}}</p><p class="mt-1 text-xs text-slate-500">{{x.name}} · {{x.email}}</p><p class="mt-2 text-sm text-slate-600">{{x.message}}</p></div><div class="flex gap-2"><button @click="edit(x)" class="action-edit">Edit</button><button @click="remove(x)" class="action-delete">Delete</button></div></div></section>
</div></template>
