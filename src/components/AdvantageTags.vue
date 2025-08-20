<template>
    <div class="tagbox">
        <span class="tag" v-for="(item, index) in tags" :key="index">
            {{ item }}
        </span>
    </div>
</template>

<script setup>
const props = defineProps({
    tags: { type: Array, default: [] }
})
</script>

<style lang="scss" scoped>
.tagbox {
    width: 100%;
    display: flex;
    column-gap: 16px;
    flex-wrap: wrap;

    span.tag {
        display: inline-block;
        padding: 4px 8px;
        color: #666666;
        background: #f0f0f0;
        border-radius: 4px;
        font-size: 16px;
    }
}
</style>