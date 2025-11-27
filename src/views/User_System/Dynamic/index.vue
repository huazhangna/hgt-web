<template>
    <div class="dynamic-box">
        <DynamicItem v-for="item in dynamicList" :key="item.id" :data="item"></DynamicItem>
        <div v-if="loading" class="loading">加载中...</div>
        <div v-if="!loading && dynamicList.length === 0" class="empty">暂无动态</div>
        <div v-if="!loading && hasMore" class="load-more" @click="loadMore">加载更多</div>
        <div v-if="!loading && !hasMore && dynamicList.length > 0" class="no-more">没有更多了</div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, inject } from 'vue';
import DynamicItem from './components/DynamicItem.vue';
import { getMyDynamicList } from '@/apis/square';

const dynamicList = ref([]);
const loading = ref(false);
const page = ref(1);
const size = ref(10);
const total = ref(0);

const hasMore = computed(() => dynamicList.value.length < total.value);

const fetchDynamicList = async (isLoadMore = false) => {
    loading.value = true;
    try {
        const res = await getMyDynamicList(page.value, size.value);
        const items = res.items || [];
        if (isLoadMore) {
            dynamicList.value = [...dynamicList.value, ...items];
        } else {
            dynamicList.value = items;
        }
        total.value = res.total || 0;
    } catch (error) {
        console.error('获取动态列表失败:', error);
    } finally {
        loading.value = false;
    }
};

const loadMore = () => {
    if (loading.value || !hasMore.value) return;
    page.value++;
    fetchDynamicList(true);
};

// 刷新列表（发布成功后调用）
const refresh = () => {
    page.value = 1;
    fetchDynamicList();
};

// 注入父组件的刷新方法引用
const refreshDynamic = inject('refreshDynamic', null);
if (refreshDynamic) {
    refreshDynamic.value = refresh;
}

onMounted(() => {
    fetchDynamicList();
});
</script>

<style lang="scss" scoped>
.dynamic-box {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 12px;
    background-color: #f5f5f5;

    .loading,
    .empty,
    .no-more {
        width: 100%;
        text-align: center;
        padding: 40px 0;
        color: #999;
        font-size: 14px;
        background-color: #fff;
    }

    .load-more {
        width: 100%;
        text-align: center;
        padding: 20px 0;
        color: #1890ff;
        font-size: 14px;
        cursor: pointer;
        background-color: #fff;

        &:hover {
            color: #40a9ff;
        }
    }
}
</style>