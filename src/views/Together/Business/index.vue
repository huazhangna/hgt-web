<template>
    <div class="base-box">
        <div class="select-nav">
            <div :class="{ item: true, select: true }"><span>全部项目</span></div>
            <div :class="{ item: true, select: false }"><span>品牌设计</span></div>
            <div :class="{ item: true, select: false }"><span>工商财税</span></div>
            <div :class="{ item: true, select: false }"><span>生活服务</span></div>
            <div :class="{ item: true, select: false }"><span>代运营</span></div>
            <div :class="{ item: true, select: false }"><span>直播</span></div>
            <div :class="{ item: true, select: false }"><span>金融</span></div>
        </div>
        <div class="content">
            <div class="left">
                <BusinessItem :select="true"></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
                <BusinessItem></BusinessItem>
            </div>
            <div class="right">
                <BusinessDetail></BusinessDetail>
            </div>
        </div>
    </div>
</template>

<script setup>
import BusinessDetail from './components/BusinessDetail.vue';
import BusinessItem from './components/BusinessItem.vue';


</script>

<style lang="scss" scoped>
.base-box {
    padding: 24px 0;

    .select-nav {
        display: flex;
        gap: 24px;
        margin-bottom: 24px;

        .item {
            padding: 8px 16px;
            background: #ffffff;
            border-radius: 8px;

            span {
                font-size: 18px;
            }

            &.select {
                background-image: var(--background-lightGolden2);

                span {
                    color: transparent;
                    background-image: var(--background-golden);
                    background-clip: text;
                    -webkit-background-clip: text;
                }
            }
        }
    }

    .content {
        display: flex;
        width: 100%;
        gap: 24px;

        .left {
            width: 460px;
            padding: 0 1px;
        }

        .right {
            flex: 2;
        }
    }
}
</style>