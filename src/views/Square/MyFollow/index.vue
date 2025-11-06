<template>
    <div class="base-favorite-box">
        <div class="control-box">
            <template v-if="!openSelect">
                <div class="item" @click="openSelect = true">
                    批量选择
                </div>
            </template>
            <template v-else>
                <div class="item" @click="selectAll">
                    <input class="golden" type="checkbox" />
                    全选
                </div>
                <div class="item" @click="cancelFollowFn(currentSelect)">
                    取消收藏
                </div>
                <div class="item golden" @click="openSelect = false || clearSelect()">
                    关闭批量选择
                </div>
            </template>
        </div>
        <div class="favorite-list-box">
            <FavoriteItem :show-select="openSelect" v-for="item in favoriteList" :favorite-item="item"
                @select-change="selectChange" @cancel-follow="cancelFollowFn"
                :is-select="currentSelect.includes(item.id)" />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import FavoriteItem from './components/FavoriteItem.vue';

const openSelect = ref(false) // 是否显示选中框
const currentSelect = ref([]) // 当前被选中的收藏id列表

const favoriteList = ref(Array(20).fill().map((item, index) => ({
    id: index + 1,
    text: 'xxxxxxxxx',
    imgList: []
})));

const cancelFollowFn = (id) => {
    console.log(id);
}

// 选中状态改变 {id,value}
const selectChange = (item) => {
    if (item.value) {
        currentSelect.value.filter((i) => item.id !== i)
        currentSelect.value.push(item.id)
    } else {
        currentSelect.value = currentSelect.value.filter((i) => i !== item.id)
    }
    console.log(currentSelect.value);
}

// 取消全选
const clearSelect = () => {
    currentSelect.value = []
}

// 全选操作
const selectAll = (e) => {
    if (e.target.checked) {
        currentSelect.value = favoriteList.value.map((i) => i.id)
    } else {
        clearSelect()
    }
}
</script>

<style lang="scss" scoped>
.base-favorite-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    gap: 24px;
    padding: 24px 40px;
    padding-right: 0;

    .control-box {
        flex-shrink: 0;
        display: flex;
        gap: 16px;

        .item {
            display: flex;
            align-items: center;
            font-size: 18px;
            gap: 7px;
            padding: 8px 16px;
            background: #ffffff;
            border-radius: 8px;

            &.golden {
                background-image: var(--background-lightGolden4);
            }
        }
    }

    .favorite-list-box {
        flex: 1;
        flex-shrink: 0;
        overflow: auto;
        padding-right: 40px;
        display: flex;
        flex-direction: column;
        gap: 24px;

        &::-webkit-scrollbar {
            display: none;
        }
    }
}
</style>