<template>
    <div class="dynamic-box">
        <DynamicItem v-for="(item, index) in 6" :key="index"></DynamicItem>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import DynamicItem from './components/DynamicItem.vue';

</script>

<style lang="scss" scoped>
.dynamic-box {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: start;
    padding: 24px 0;
    background-color: #fff;
    border-radius: 20px;
}
</style>