<template>
    <div class="base-sub-box">
        <div class="type-bar-box">
            <div class="item select">全部</div>
            <div class="item">回复我的</div>
            <div class="item">@我的</div>
        </div>
        <div class="comment-list-box">
            <CommentItem v-for="item in 6"></CommentItem>
        </div>
    </div>
</template>

<script setup>
import CommentItem from './components/CommentItem.vue';


</script>

<style lang="scss" scoped>
.base-sub-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 24px 40px;
    gap: 24px;

    .type-bar-box {
        flex-shrink: 0;
        display: flex;
        gap: 24px;

        .item {
            font-size: 18px;
            background-color: #fff;
            padding: 8px 16px;
            border-radius: 8px;

            &.select {
                color: #fff;
                background-image: var(--background-golden);
            }
        }
    }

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