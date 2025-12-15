<template>
    <div class="base-box" ref="containerRef">
        <RouterView></RouterView>

    </div>
</template>

<script setup>
import { ref, provide, onMounted, onUnmounted } from 'vue';
import { RouterView } from 'vue-router';
</script>
<style lang="scss" scoped>
.base-box {
    height: calc(100vh - 64px);
    overflow-y: auto;
    overflow-x: hidden;
}
</style>