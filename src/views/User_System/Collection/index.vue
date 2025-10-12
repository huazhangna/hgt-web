<template>
    <div class="jobWant-box">
        <div class="top-nav">
            <div class="menu-box">
                <div class="item select">
                    <span>全部</span>
                </div>
                <div class="item">
                    <span>职位</span>
                </div>
                <div class="item">
                    <span>共创项目</span>
                </div>
                <div class="item">
                    <span>经验广场</span>
                </div>
            </div>
            <div class="batch-btn">批量选择</div>
        </div>
        <div class="collection-content">
            <CollectionItem v-for="item in 6"></CollectionItem>
        </div>
    </div>
</template>

<script setup>
import CollectionItem from './components/CollectionItem.vue';


</script>

<style lang="scss" scoped>
.jobWant-box {
    display: flex;
    flex-direction: column;
    gap: 21px;

    .top-nav {
        display: flex;
        justify-content: space-between;
        align-items: center;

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

        .batch-btn {
            padding: 8px 16px;
            background-color: #fff;
            border-radius: 8px;
            font-size: 18px;
        }
    }

    .collection-content {
        display: flex;
        flex-direction: column;
        gap: 24px;
    }
}
</style>