<template>
    <div class="base-follow-box">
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
                <div class="item" @click="cancelFollow(currentSelect)">
                    取消收藏
                </div>
                <div class="item golden" @click="openSelect = false || clearSelect()">
                    关闭批量选择
                </div>
            </template>
        </div>
        <div class="follow-list-box">
            <FollowItem v-for="item in followList" :follow-item="item" @cancel-follow="cancelFollow" @report="reportFn"
                @send-chat="sendChatFn" :showSelect="openSelect" @select-change="selectChange"
                :isSelect="currentSelect.includes(item.id)">
            </FollowItem>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import FollowItem from './components/FollowItem.vue';

const openSelect = ref(false) // 是否显示选中框
const currentSelect = ref([]) // 当前被选中的关注id列表

const followList = ref(Array(20).fill().map((item, index) => ({
    id: index + 1,
    name: '李小龙',
    job: '丑团工程师',
    year: '10年+'
})));


// 取消收藏
const cancelFollow = (id) => {
    // 判断是否为数组
    if (Array.isArray(id)) {
        ElMessageBox.confirm('确定要取消所有选定的关注列表吗?').then(() => {
            console.log(id);
        })
    } else {
        console.log(id);
    }
}

// 发起举报
const reportFn = (id) => {
    console.log(id);
}

// 发送消息
const sendChatFn = (id) => {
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
        currentSelect.value = followList.value.map((i) => i.id)
    } else {
        clearSelect()
    }
}

</script>

<style lang="scss" scoped>
.base-follow-box {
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

    .follow-list-box {
        flex: 1;
        flex-shrink: 0;
        overflow: auto;
        padding-right: 40px;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 24px;
    }
}
</style>