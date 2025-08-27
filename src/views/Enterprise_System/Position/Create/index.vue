<template>
  <div class="box-card">
    <div class="title">
      <h3>发布职位信息</h3>
    </div>
    <EditItem class="box"></EditItem>
  </div>
</template>

<script setup>
import EditItem from './components/EditItem.vue';


</script>

<style lang="scss" scoped>
.box-card {
  margin: 32px 40px;

  .title {
    border-bottom: 1px solid #6666;

    h3 {
      font-size: 20px;
      padding: 24px 32px;
    }
  }

  .box {
    width: 1100px;
  }
}
</style>