<template>
  <el-drawer class="roundedDrawer" size="30%"  v-model="openDrawer">
    <template #title>
      <h3 style="padding: 10px 32px;border-bottom: 1px solid #666666;">意见反馈</h3>
      
  </template>
  <template #default>
    <Prompt></Prompt>
    <FeedBody></FeedBody>
  </template>
  </el-drawer>
</template>

<script setup>
import Prompt from './components/prompt.vue'
import FeedBody from './components/feedBody.vue'
const openDrawer = defineModel()
</script>

<style>

</style>