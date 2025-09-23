<template>
    <div class="box-card">
        <ReviewItem v-for="(item, index) in commentList" :key="index" :commentItem="item"></ReviewItem>
    </div>
</template>

<script setup>
import ReviewItem from './ReviewItem.vue';
const props = defineProps({
    commentList: { type: Array, default: [] }
})
</script>

<style lang="scss" scoped>
.box-card {
    display: flex;
    flex-direction: column;
    gap: 24px;
}
</style>