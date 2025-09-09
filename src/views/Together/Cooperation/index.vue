<template>
    <div class="base-box">
        <div class="select-nav">
            <div :class="{ item: true, select: true }"><span>推荐</span></div>
            <div :class="{ item: true, select: false }"><span>技术合作</span></div>
            <div :class="{ item: true, select: false }"><span>直播合作</span></div>
            <div :class="{ item: true, select: false }"><span>金融合作</span></div>
            <div :class="{ item: true, select: false }"><span>创业合作</span></div>
            <div :class="{ item: true, select: false }"><span>周边合作</span></div>
            <div :class="{ item: true, select: false }"><span>其他合作</span></div>
        </div>
        <div class="content">
            <div class="left">
                <ProjectItem :select="true"></ProjectItem>
                <ProjectItem></ProjectItem>
                <ProjectItem></ProjectItem>
                <ProjectItem></ProjectItem>
                <ProjectItem></ProjectItem>
                <ProjectItem></ProjectItem>
                <ProjectItem></ProjectItem>
                <ProjectItem></ProjectItem>
            </div>
            <div class="right">
                <ProjectDetail></ProjectDetail>
            </div>
        </div>
    </div>
</template>

<script setup>
import ProjectDetail from './components/ProjectDetail.vue';
import ProjectItem from './components/ProjectItem.vue';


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
            flex: 1;
            padding: 0 1px;
        }

        .right {
            flex: 2;
        }
    }
}
</style>