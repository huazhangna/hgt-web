<template>
    <el-drawer @before-close="closeFn" size="45%" class="roundedDrawer removeTitle" @open="handleDrawerOpen"  v-model="openDrawer">
        <template #default>
            <div class="base-drawer-box">
                
                <div class="left">
                    <DetailContent :detail="detail"></DetailContent>
                </div>
                <!-- <div class="right">
                    <div class="right-content-top">
                        <div class="item-box">
                            <div class="item">
                                <img src="@/assets/images/收藏 icon@2x.png">
                                收藏
                            </div>
                            <div class="item">
                                <img src="@/assets/images/不合适 icon@2x.png">
                                不合适
                            </div>
                            <div class="item">
                                <img src="@/assets/images/举报 icon@2x.png">
                                举报
                            </div>
                            <div class="item">
                                <img src="@/assets/images/转发牛人 icon@2x.png">
                                转发牛人
                            </div>
                        </div>
                        <div class="btn">
                            <span>发消息</span>
                        </div>
                    </div>
                    <div class="experience-box">
                        <h3>经历概况</h3>
                        <div class="experience-company-list">
                            <div class="company-item">
                                <div class="company-item-left">
                                    <div class="thick">西安快小手科技有限公司</div>
                                    <div>项目经理</div>
                                </div>
                                <div class="company-item-right">
                                    <div>2022-08至2025-8</div>
                                    <div>1年</div>
                                </div>
                            </div>
                            <div class="company-item">
                                <div class="company-item-left">
                                    <div class="thick">西安软通动刀科技有限公...</div>
                                    <div>项目经理</div>
                                </div>
                                <div class="company-item-right">
                                    <div>2012-09至2022-07</div>
                                    <div>9年10个月</div>
                                </div>
                            </div>
                            <div class="company-item">
                                <div class="company-item-left">
                                    <div class="thick">清华大学</div>
                                    <div class="tag">
                                        <span>产品设计</span>
                                        <span>本科</span>
                                    </div>
                                </div>
                                <div class="company-item-right">
                                    <div>2008-2012</div>
                                    <div>4年</div>
                                </div>
                            </div>
                        </div>
                        <div class="experience-work-list">
                            <div class="work-item">
                                <div class="work-item-left">
                                    <div class="thick">光明游侠</div>
                                    <div class="tag">
                                        <span>游戏ui设计</span>
                                        <span>核心人员</span>
                                    </div>
                                </div>
                                <div class="work-item-right">
                                    <div>2023-08至2024-06</div>
                                    <div>10个月</div>
                                </div>
                            </div>
                            <div class="work-item">
                                <div class="work-item-left">
                                    <div class="thick">小小湾之守护</div>
                                    <div class="tag">
                                        <span>MMO游戏</span>
                                        <span>核心人员</span>
                                    </div>
                                </div>
                                <div class="work-item-right">
                                    <div>2018-05至2019-08</div>
                                    <div>1年3个月</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> -->
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import DetailContent from './DetailContent.vue';
import { ref, inject } from 'vue';
const openDrawer = defineModel()
//const detail = ref({})
const emit = defineEmits(['details']);
const { openDetailFn } = inject("openDetailFn")
const props = defineProps({
    detail:{
        default: {}, type: Object
    }
})

// const handleDrawerOpen = async()  =>{
//  //   const res = await openDetailFn()
//     detail.value = props.detail
//   console.log("抽屉", detail)  
//   emit('detail', detail)
// }
const closeFn = (e)=>{
    console.log(e)
}
</script>

<style lang="scss" scoped>
.roundedDrawer {
    .base-drawer-box {
        display: flex;
        height: 100%;

        &:hover {
            .left {
                &::-webkit-scrollbar-thumb {
                    background-color: #c1c1c1;
                }
            }
        }

        .left {
            flex: 2;
            flex-shrink: 0;
            height: calc(100% - 24px);
            overflow: auto;
            margin-top: 24px;
            padding-left: 20px;
            box-sizing: border-box;

            &::-webkit-scrollbar-thumb {
                background-color: transparent;
            }
        }

        .right {
            flex: 1.13;
            flex-shrink: 0;
            background-color: #f7f7f7;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 32px;
            gap: 40px;

            .right-content-top {
                flex-shrink: 0;
                margin-top: 68px;
                display: flex;
                flex-direction: column;
                gap: 24px;

                .item-box {
                    display: flex;
                    padding: 0 12px;
                    justify-content: space-between;

                    .item {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        font-size: 14px;
                        gap: 5px;

                        img {
                            width: 24px;
                            height: 24px;
                        }
                    }
                }
            }

            .btn {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 376px;
                height: 49px;
                background: var(--background-golden);
                border-radius: 8px;
            }
        }

        .experience-box {
            width: 392px;
            display: flex;
            flex-direction: column;
            gap: 24px;

            h3 {
                font-size: 18px;
                color: #666666;
            }

            .experience-company-list {
                display: flex;
                flex-direction: column;
                position: relative;
                padding-left: 11px;
                gap: 32px;

                &::before {
                    position: absolute;
                    top: 0;
                    left: 0;
                    display: flex;
                    content: '';
                    width: 3px;
                    height: 100%;
                    background: #f39d27;
                    border-radius: 14px;
                }

                .company-item {
                    display: flex;
                    justify-content: space-between;
                    font-size: 16px;
                    color: #666666;
                    gap: 8px;

                    .thick {
                        color: #000;
                    }

                    .tag {
                        display: flex;
                        gap: 8px;
                    }

                    .company-item-left {
                        flex: 1;
                        flex-shrink: 0;
                        display: flex;
                        flex-direction: column;
                        align-items: start;
                        gap: 8px;

                        div {
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                        }
                    }

                    .company-item-right {
                        flex: 1;
                        flex-shrink: 0;
                        display: flex;
                        flex-direction: column;
                        align-items: end;
                        gap: 8px;
                    }
                }
            }

            .experience-work-list {
                display: flex;
                flex-direction: column;
                position: relative;
                padding-left: 11px;
                gap: 32px;
                margin-top: 12px;

                &::before {
                    position: absolute;
                    top: 0;
                    left: 0;
                    display: flex;
                    content: '';
                    width: 3px;
                    height: 100%;
                    background: #27ae60;
                    border-radius: 14px;
                }

                .work-item {
                    display: flex;
                    justify-content: space-between;
                    font-size: 16px;
                    color: #666666;
                    gap: 8px;

                    .thick {
                        color: #000;
                    }

                    .tag {
                        display: flex;
                        gap: 8px;
                    }

                    .work-item-left {
                        flex: 1;
                        flex-shrink: 0;
                        display: flex;
                        flex-direction: column;
                        align-items: start;
                        gap: 8px;

                        div {
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                        }
                    }

                    .work-item-right {
                        flex: 1;
                        flex-shrink: 0;
                        display: flex;
                        flex-direction: column;
                        align-items: end;
                        gap: 8px;
                    }
                }
            }
        }
    }
}
</style>