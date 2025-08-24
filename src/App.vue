<template>
  <div class="base-content">
    <RouterView></RouterView>
  </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.base-content {
  box-sizing: border-box;
  width: 100vw;
  height: 100vh;
  overflow: auto;

  .base-router {
    width: 100%;
    height: 100%;
  }
}

.base-content::-webkit-scrollbar {
  display: none;
}
</style>