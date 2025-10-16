<template>
    <div class="box-card">
        <div class="fiterList-box">
            <div class="typeTitle">
                职位类型
            </div>
            <div class="fiterList">
                <div v-for="(item, index) in tagsList" class="item" :class="{ select: slectIndex == index }"
                    @click="changeFn(item, index)">
                    <span>{{ item.name }}({{ item.total }})</span>
                </div>
            </div>
        </div>
        <div class="selectList">
            <SelectBar v-model="selectLabel.city" :select-list="cityList"></SelectBar>
            <SelectBar v-model="selectLabel.type" :select-list="typeList"></SelectBar>
            <!-- <SelectBar v-model="selectLabel.salary" :select-list="salaryList"></SelectBar>
            <SelectBar v-model="selectLabel.exp" :select-list="expList"></SelectBar>
            <div class="filterBox">
                <span>筛选</span>
                <img class="filterIcon" src="@/assets/images/筛选 icon@2x.png" alt="">
            </div>
            <div class="searchBox">
                <div class="search-content">
                    <input v-model="selectLabel.keyword" type="text" placeholder="搜索技能、项目...">
                </div>
                <div class="btn" @click="$emit('submit')">
                    <span>搜索</span>
                </div>
            </div> -->
            <div class="clearBtn uselink" @click="clearFn">
                <span>清空</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import SelectBar from '@/components/SelectBar.vue';
import { ref } from 'vue';

const props = defineProps({
    tagsList: { type: Array, default: [] },
})
const selectLabel = defineModel('select')
const emit = defineEmits(['changeType', 'submit'])


const slectIndex = ref(0)
const changeFn = (item, index) => {
    if (index == slectIndex.value) return
    slectIndex.value = index
    emit('changeType', item)
}
const clearFn = () => {
    Object.keys(selectLabel.value).forEach((item) => {
        selectLabel.value[item] = ''
    })
    console.log(selectLabel.value);
}

const cityList = ref([
    { label: '地址', value: '', disabled: true },
    { label: '不限', value: '' },
    { label: '西安', value: '西安' }
])
const typeList = ref([
    { label: '职位类型', value: '', disabled: true },
    { label: '不限', value: '' },
    { label: '技术员', value: '技术员' }
])

const salaryList = ref([
    { label: '薪水期望', value: '', disabled: true },
    { label: '不限', value: '' },
    { label: '1K-2K', value: '1K-3K' },
    { label: '1K-2K', value: '4K-6K' },
    { label: '1K-2K', value: '6K-9K' },
    { label: '1K-2K', value: '10K以上' }
])

const expList = ref([
    { label: '工作经验', value: '', disabled: true },
    { label: '不限', value: '' },
    { label: '1年', value: '1年' },
    { label: '2年', value: '2年' },
    { label: '3-4年', value: '3-4年' },
    { label: '5年以上', value: '5年以上' }
])
</script>

<style lang="scss" scoped>
.box-card {
    .fiterList-box {
        display: flex;
        justify-content: start;
        align-items: start;

        .typeTitle {
            display: flex;
            justify-content: start;
            align-items: center;
            width: 100px;
            height: 41px;
            font-size: 18px;
            font-weight: 800;
        }

        .fiterList {
            flex: 1;
            display: flex;
            flex-wrap: wrap;
            gap: 24px;

            .item {
                user-select: none;
                padding: 8px 16px;
                background-color: #fafafa;
                border-radius: 8px;

                span {
                    font-size: 18px;
                    color: #000000;
                }

                &.select {
                    background-image: var(--background-lightGolden);

                    span {
                        background: var(--background-golden);
                        font-size: 18px;
                        font-weight: 800;
                        -webkit-background-clip: text;
                        background-clip: text;
                        color: transparent;
                    }
                }
            }
        }
    }

    .selectList {
        display: flex;
        justify-content: start;
        width: 100%;
        margin-top: 32px;
        gap: 24px;

        .filterBox {
            display: flex;
            padding: 8px;
            background-color: #f4f4f4;
            border-radius: 8px;
            gap: 3.3px;

            span {
                color: #666666;
                font-size: 18px;
            }

            img.filterIcon {
                width: 18px;
            }
        }

        .searchBox {
            display: flex;
            height: 41px;
            width: 386px;
            border-radius: 8px;
            overflow: hidden;
            align-items: center;
            background: #f4f4f4;

            .search-content {
                flex: 1;
                height: 100%;

                input[type="text"] {
                    box-sizing: border-box;
                    height: 100%;
                    border: none;
                    outline: none;
                    background-color: transparent;
                    padding: 9px 24px;
                }
            }

            .btn {
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 18px;
                color: #000;
                width: 144px;
                height: 100%;
                background-color: #e7e7e7;
            }
        }

        .clearBtn {
            display: flex;
            margin-left: auto;
            margin-right: 30px;
            padding: 8px;
            background: #f4f4f4;
            border-radius: 8px;

            span {
                color: #000;
                font-size: 18px;
            }
        }
    }
}
</style>