<template>
    <div class="jobWant-box">
        <div class="menu-box">
            <div class="item select">
                <span>全部</span>
            </div>
            <div class="item">
                <span>项目合作</span>
            </div>
            <div class="item">
                <span>创业空间</span>
            </div>
        </div>
        <div class="creation-content">
            <CreationItem v-for="item in 6"></CreationItem>
        </div>
    </div>
</template>

<script setup>
import CreationItem from './components/CreationItem.vue';

</script>

<style lang="scss" scoped>
.jobWant-box {
    display: flex;
    flex-direction: column;
    gap: 21px;

    .menu-box {
        flex-shrink: 0;
        display: flex;
        gap: 24px;

        .item {
            padding: 8px 16px;
            background-color: #fff;
            border-radius: 8px;

            span {
                font-size: 18px;
            }

            &.select {
                background-image: var(--background-lightGolden3);

                span {
                    font-weight: 800;
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }
        }
    }

    .creation-content {
        display: flex;
        flex-direction: column;
        gap: 24px;
    }
}
</style>