<template>
    <div class="base-sub-box">
        <div class="type-bar-box">
            <div class="item select">全部</div>
            <div class="item">动态</div>
            <div class="item">视频</div>
            <div class="item">转发</div>
        </div>
        <div class="work-list-box">
            <WorkItem v-for="item in 6"></WorkItem>
        </div>
    </div>
</template>

<script setup>
import WorkItem from './components/WorkItem.vue';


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

    .work-list-box {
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