<template>
  <UserList :config="config" />
</template>

<script setup>
import UserList from '@/components/Admin/UserList.vue'
import { recruiterConfig } from '../userListConfig.js'

const config = recruiterConfig
</script>
