<template>
  <UserList :config="config" />
</template>

<script setup>
import UserList from '@/components/Admin/UserList.vue'
import { jobseekerConfig } from '../userListConfig.js'

const config = jobseekerConfig
</script>

