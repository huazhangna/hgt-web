<template>
    <div class="breadcrumb-box">
        <el-breadcrumb separator="/" :separator-icon="CaretRight">
            <el-breadcrumb-item v-for="(item, index) in routerList" :key="item.path"
                :to="index < routerList.length - 1 ? item.path : undefined">
                <img v-show="index == 0" class="homeIcon" src="@/assets/images/面包屑 首页icon@2x.png" />
                {{ item.meta?.title || item.name }}
            </el-breadcrumb-item>
        </el-breadcrumb>
    </div>
</template>

<script setup>
import { CaretRight } from '@element-plus/icons-vue'
const props = defineProps({
    routerList: { type: Array, default: [] }
})
</script>

<style lang="scss" scoped>
.breadcrumb-box {
    .homeIcon {
        width: 18px;
        vertical-align: top;
        margin-right: -2px;
    }
}
</style>