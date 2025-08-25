<template>
    <div class="box-card">
        <ReviewItem></ReviewItem>
        <ReviewItem></ReviewItem>
    </div>
</template>

<script setup>
import ReviewItem from './ReviewItem.vue';


</script>

<style lang="scss" scoped>
.box-card {
    display: flex;
    flex-direction: column;
    gap: 24px;
}
</style>