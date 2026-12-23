<script setup>
import { computed, onMounted, ref } from 'vue'
const blank=()=>({name:'',price:'',category:'',quantity:'',description:''})
const form=ref(blank()), records=ref([]), editing=ref(null), errors=ref({}), search=ref('')
function load(){records.value=JSON.parse(localStorage.getItem('srms-products')||'[]')}
function save(){localStorage.setItem('srms-products',JSON.stringify(records.value))}
onMounted(load)
function submit(){errors.value={};for(const k of Object.keys(form.value))if(!String(form.value[k]??'').trim())errors.value[k]='This field is required.';if(form.value.price!==''&&Number(form.value.price)<0)errors.value.price='Price cannot be negative.';if(form.value.quantity!==''&&Number(form.value.quantity)<0)errors.value.quantity='Quantity cannot be negative.';if(Object.keys(errors.value).length)return
if(editing.value){const i=records.value.findIndex(x=>x.id===editing.value);records.value[i]={...form.value,id:editing.value}}else records.value.unshift({...form.value,id:Date.now()});save();const wasEditing=!!editing.value;cancel();alert(wasEditing?'Product updated successfully.':'Product added successfully.')}
function edit(x){editing.value=x.id;form.value={...x};window.scrollTo({top:0,behavior:'smooth'})}
function remove(x){if(confirm(`Delete ${x.name}?`)){records.value=records.value.filter(r=>r.id!==x.id);save()}}
function cancel(){form.value=blank();editing.value=null;errors.value={}}
const filtered=computed(()=>records.value.filter(x=>(x.name+' '+x.category).toLowerCase().includes(search.value.toLowerCase())))
</script>
<template><div class="space-y-6">
<div><p class="section-kicker">INVENTORY</p><h2 class="section-title">Product Management</h2><p class="mt-2 text-sm text-slate-500">Manage product details, pricing and stock quantity.</p></div>
<section class="content-card"><div class="mb-5 flex justify-between"><h3 class="text-lg font-extrabold">{{editing?'Edit Product':'Add New Product'}}</h3><button v-if="editing" @click="cancel" class="text-sm font-bold text-slate-500">Cancel</button></div>
<form @submit.prevent="submit" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
<label class="field-label">Product Name *<input v-model="form.name" class="field-input" placeholder="Product name"><small v-if="errors.name" class="error-text">{{errors.name}}</small></label>
<label class="field-label">Price *<input v-model="form.price" type="number" min="0" step="0.01" class="field-input" placeholder="0.00"><small v-if="errors.price" class="error-text">{{errors.price}}</small></label>
<label class="field-label">Category *<select v-model="form.category" class="field-input"><option value="" disabled>Select category</option><option>Stationery</option><option>Books</option><option>Electronics</option><option>Uniform</option><option>Other</option></select><small v-if="errors.category" class="error-text">{{errors.category}}</small></label>
<label class="field-label">Quantity *<input v-model="form.quantity" type="number" min="0" class="field-input" placeholder="0"><small v-if="errors.quantity" class="error-text">{{errors.quantity}}</small></label>
<label class="field-label sm:col-span-2">Description *<textarea v-model="form.description" rows="2" class="field-input" placeholder="Product description"></textarea><small v-if="errors.description" class="error-text">{{errors.description}}</small></label>
<div class="flex items-end gap-2"><button class="primary-btn">{{editing?'Save Changes':'Add Product'}}</button><button type="button" @click="cancel" class="secondary-btn">Clear</button></div>
</form></section>
<section class="content-card"><div class="mb-4 flex flex-wrap items-center justify-between gap-3"><h3 class="text-lg font-extrabold">Product List</h3><input v-model="search" class="field-input max-w-xs" placeholder="Search products..."></div><div class="overflow-x-auto"><table class="data-table"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Quantity</th><th>Description</th><th>Actions</th></tr></thead><tbody><tr v-for="x in filtered" :key="x.id"><td class="font-bold">{{x.name}}</td><td>{{x.category}}</td><td>${{Number(x.price).toFixed(2)}}</td><td>{{x.quantity}}</td><td class="max-w-xs truncate">{{x.description}}</td><td><div class="flex gap-2"><button @click="edit(x)" class="action-edit">Edit</button><button @click="remove(x)" class="action-delete">Delete</button></div></td></tr><tr v-if="!filtered.length"><td colspan="6" class="py-10 text-center text-slate-400">No products found. Add your first product above.</td></tr></tbody></table></div></section>
</div></template>
