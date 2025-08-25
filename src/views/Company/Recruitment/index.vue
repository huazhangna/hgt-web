<template>
    <div class="content-box">
        <div class="top">
            <FilterCtx :tags-list="tagsList" @changeType="chuangeJobType" @submit="submitFn"
                v-model:select="selectQuery"></FilterCtx>
        </div>
        <div class="bottom">
            <div class="left">
                <!-- 登录/非登录模拟展示 -->
                <template v-if="userStore.userInfo">
                    <JobTagItem v-for="(item, index) in 6" :key="index" :select="select_index === index"
                        @click="select_index = index"></JobTagItem>
                </template>
                <template v-else>
                    <JobTagItem v-for="(item, index) in 3" :key="index" :select="select_index === index"
                        @click="select_index = index"></JobTagItem>
                    <TouristLogin></TouristLogin>
                    <div class="blurBox">
                        <JobTagItem v-for="(item, index) in 3" :key="index" @click="select_index = index">
                        </JobTagItem>
                    </div>
                </template>
            </div>
            <div class="right"></div>
            <JobDetail></JobDetail>
        </div>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import FilterCtx from './compontents/FilterCtx.vue'
import JobTagItem from '@/components/JobTagItem.vue'
import JobDetail from '@/components/JobDetail.vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// 实现企业id获取
const route = useRoute()
const companyId = computed(() => {
    if (route.params.id) {
        return route.params.id
    }
    const pathParts = route.path.split('/')
    const companyIndex = pathParts.indexOf('company')
    if (companyIndex !== -1 && companyIndex + 1 < pathParts.length) {
        return pathParts[companyIndex + 1]
    }
    return null
})
console.log(companyId.value);

// 模拟请求得到的 tags类型
const _tagsList = ref([
    { name: '技术', total: 10 },
    { name: '客服/运营', total: 8 },
    { name: '产品', total: 1 },
    { name: '设计', total: 1 },
    { name: '公关/广告', total: 13 },
    { name: '直播/影视/传媒', total: 10 },
    { name: '销售', total: 5 },
    { name: '金融', total: 4 }
])

// 计算 全部 数量
const tagsList = computed(() => {
    const all = _tagsList.value.reduce((a, b) => a + b.total, 0)
    return [{ name: '全部', total: all }, ..._tagsList.value]
})

// 请求参数 - 待定
const jobType = ref('')
const select_index = ref(0)
const selectQuery = ref({
    city: '',
    type: '',
    salary: '',
    exp: '',
    keyword: ''
})

// 切换职位类型 - 会再次发请求渲染界面
const chuangeJobType = (item) => {
    jobType.value = item.name
    console.log(item);

    // 重置筛选条件
    Object.keys(selectQuery.value).forEach((item) => {
        selectQuery.value[item] = ''
    })
}
// 发起搜索请求
const submitFn = () => {
    console.log(jobType.value);
    console.log(selectQuery.value);
}
</script>

<style lang="scss" scoped>
.content-box {
    .bottom {
        display: flex;
        flex-direction: row;
        align-items: start;

        width: 100%;
        gap: 24px;

        .left {
            flex: 1;

            .blurBox {
                background: rgba(255, 255, 255, 0.50);
                border-radius: 30px;
                filter: blur(11.4px);
            }
        }

        .right {
            flex: 2;
        }
    }
}
</style>