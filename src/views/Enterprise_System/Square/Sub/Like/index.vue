<template>
    <div class="base-sub-box">
        <div class="comment-list-box">
            <LikeItem v-for="item in 12"></LikeItem>
        </div>
    </div>
</template>

<script setup>
import LikeItem from './components/LikeItem.vue';


</script>

<style lang="scss" scoped>
.base-sub-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 24px 40px;
    gap: 24px;

    .comment-list-box {
        flex: 1;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        gap: 24px;
        overflow: auto;

        &::-webkit-scrollbar {
            display: none;
        }
    }
}
</style>