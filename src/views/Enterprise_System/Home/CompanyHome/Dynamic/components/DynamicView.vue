<template>
    <div class="box-card">
        <DynamicItem v-for="(item, index) in dynamicList" :key="index" :dynamic="item"></DynamicItem>
    </div>
</template>

<script setup>
import DynamicItem from './DynamicItem.vue';

const props = defineProps({
    dynamicList: { type: Array, default: [] }
})

</script>

<style lang="scss" scoped>
.box-card {
    padding-right: 0;
    display: flex;
    flex-direction: column;
    gap: 24px;
}
</style>