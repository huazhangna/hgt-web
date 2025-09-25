<template>
    <el-drawer v-model="openDrawer" size="21%" class="roundedDrawer">
        <template #header>
            <h3 style="padding-left: 40px;">添加账号</h3>
        </template>
        <template #default>
            <div class="base-content">
                <div class="search-box">
                    <div class="search-ctx">
                        <input type="text" placeholder="输入需要添加人的电话号码" v-model="query" />
                        <img v-show="query.length" src="@/assets/images/menu _ close_big_2@2x.png" class="clear-icon"
                            @click="query = ''">
                    </div>
                    <div :class="{ btn: true, action: query.length }" @click="getSearch">搜索</div>
                </div>
                <div class="result-box">
                    <div class="item" v-for="item in selectList">
                        <div class="top">
                            <img :src="item.avatar" class="avatar">
                            <div class="info">
                                <h3>{{ item.name }}</h3>
                                <span class="phone">{{ item.phone?.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3') || '无'
                                    }}</span>
                            </div>
                        </div>
                        <div class="system">
                            <template v-if="!item.show">
                                <div class="add-btn" @click="changeShowType(item)">
                                    <img src="@/assets/images/添加 icon@2x.png" class="add-icon">
                                    添加
                                </div>
                            </template>
                            <template v-else>
                                <div class="form-box">
                                    <div class="form-item">
                                        <span>账号角色</span>
                                        <SelectBox placeholder="请输入角色" v-model="item.role" :options="optionList">
                                        </SelectBox>
                                    </div>
                                    <div class="form-item">
                                        <span>备注名称</span>
                                        <InputBox placeholder="请添加备注" v-model="item.remarks"></InputBox>
                                    </div>
                                    <div class="btn" @click="submit(item)">确定</div>
                                </div>
                            </template>
                        </div>
                    </div>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { ref } from 'vue';
import SelectBox from './SelectBox.vue';
import InputBox from './InputBox.vue';
const openDrawer = defineModel()
const userList = defineModel('list')
const query = ref('')


const optionList = ref([
    { label: 'CEO', value: 'CEO' },
    { label: 'CTO', value: 'CTO' },
    { label: '招聘HR', value: '招聘HR' }
])

const selectList = ref([])

// 改变单独状态 清空其他数据状态
const changeShowType = (item) => {
    selectList.value.forEach((i) => i.show = false)
    item.show = true
}

// 获取搜索结果
const getSearch = () => {
    if (!query.value.trim()) {
        selectList.value = []
        return
    }
    selectList.value = userList.value.filter((item) => item.phone.indexOf(query.value) !== -1)
}

const submit = (item) => {
    // 在这发起请求

    item.show = false
    openDrawer.value = false
    query.value = ''
    selectList.value = []
}
</script>

<style lang="scss" scoped>
.base-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 24px 32px;
    height: 100%;
    gap: 24px;
    background-color: #f5f6fa;

    .search-box {
        flex-shrink: 0;
        width: 356px;
        height: 54px;
        display: flex;
        align-items: center;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        overflow: hidden;

        .search-ctx {
            position: relative;
            flex: 1;
            height: 100%;

            input[type='text'] {
                box-sizing: border-box;
                font-size: 16px;
                height: 100%;
                width: 100%;
                outline: none;
                border: none;
                padding-left: 16px;
            }

            img.clear-icon {
                position: absolute;
                width: 18px;
                height: 18px;
                opacity: .4;
                right: 10px;
                top: 50%;
                transform: translateY(-50%);
            }
        }


        .btn {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 88px;
            height: 100%;
            font-size: 18px;
            border-radius: 0 8px 8px 0;
            background-color: #e0e0e0;

            &.action {
                color: #fff;
                background-image: var(--background-golden);
            }
        }
    }

    .result-box {
        flex-shrink: 0;
        flex: 1;
        margin-left: 20px;
        padding-right: 20px;
        display: flex;
        flex-direction: column;
        gap: 24px;
        width: 100%;
        overflow: auto;

        .item {
            flex-shrink: 0;
            width: 100%;
            overflow: hidden;
            background: #ffffff;
            border-radius: 20px;

            .top {
                display: flex;
                align-items: center;
                padding: 24px;
                height: 94px;
                gap: 6px;

                img.avatar {
                    height: 41px;
                    width: 41px;
                    border-radius: 50%;
                }

                .info {
                    h3 {
                        font-size: 16px;
                        color: #666666;
                    }

                    span.phone {
                        font-size: 16px;
                    }
                }
            }

            .system {
                min-height: 51px;
                display: flex;
                justify-content: center;
                align-items: center;
                border-top: 1px solid #e5e5e5;

                .add-btn {
                    display: flex;
                    gap: 2px;
                    font-size: 18px;
                    align-items: center;

                    img.add-icon {
                        width: 18px;
                        height: 18px;
                    }
                }

                .form-box {
                    padding: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 24px;

                    .form-item {
                        display: flex;
                        align-items: center;
                        gap: 8px;

                        span {
                            font-size: 16px;
                        }
                    }

                    .btn {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-size: 16px;
                        height: 46px;
                        color: #fff;
                        background: var(--background-golden);
                        border-radius: 8px;
                    }
                }
            }
        }
    }
}
</style>