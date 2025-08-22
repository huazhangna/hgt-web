<template>
    <div class="breadcrumb-box">
        <el-breadcrumb separator="/" :separator-icon="CaretRight">
            <el-breadcrumb-item v-for="(item, index) in _routeList" :key="item.path"
                :to="index < _routeList.length - 1 ? item.path : undefined">
                <img v-show="index == 0" class="homeIcon" src="@/assets/images/面包屑 首页icon@2x.png" />
                {{ item.meta?.title || item.name }}
            </el-breadcrumb-item>
        </el-breadcrumb>
    </div>
</template>

<script setup>
import { CaretRight } from '@element-plus/icons-vue'
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

const props = defineProps({
    routerList: { type: Array, default: [] }
})

const route = useRoute()
// 面包屑自动生成导航
const breadcrumbList = ref([])
const generateBreadcrumb = () => {
    let matched = route.matched.filter(item => item.meta && item.meta.title)
    // 二次校验替换
    matched = matched.map((item) => {
        if (item.meta.title == '职位列表') {
            item.meta.title = '西安招聘·客服经理招聘'
            item.path += '?keyword=西安招聘·客服经理招聘'
        }
        if (item.meta.title == '职位详情') {
            item.meta.title = '教育客服经理'
        }
        return item
    })
    const home = { path: '/', meta: { title: '首页' } }
    breadcrumbList.value = [home, ...matched]
}
watch(() => route.path, generateBreadcrumb, { immediate: true })

const _routeList = computed(() => {
    return props.routerList.length ? props.routerList : breadcrumbList.value
})
</script>

<style lang="scss" scoped>
.breadcrumb-box {
    display: flex;
    align-items: center;
    height: 40px;

    .homeIcon {
        width: 18px;
        vertical-align: top;
        margin-right: -2px;
    }
}
</style>