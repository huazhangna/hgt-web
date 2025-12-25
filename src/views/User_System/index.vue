<template>
    <div>
        <!-- 如果路由 meta 中 hideLayout 为 true，则不显示导航，直接显示内容 -->
        <RouterView v-if="shouldHideLayout"></RouterView>
        <template v-else>
            <div class="top-nav-box">
                <div class="w">
                    <breadcrumb></breadcrumb>
                    <div class="user-info-box" v-if="form != undefined">
                        <div class="user-info-content">
                            <div class="avatar-box">
                                <img :src="form.avatar" class="avatar">
                            </div>
                            <div class="right">
                                <div class="content">
                                    <div class="top">
                                        <h3>{{form.nickName}}</h3>
                                        <span class="rz">
                                            <img src="@/assets/images/企业认证 icon@2x.png" class="icon">
                                            已认证
                                        </span>
                                    </div>
                                    <div class="sub">
                                        <!-- <span v-if="form.workYears =='LT_1_YEAR'" class="tag">1年以下</span>
                                        <span v-if="form.workYears =='ONE_TO_THREE'" class="tag">1~3年</span>
                                        <span v-if="form.workYears =='THREE_TO_FIVE'" class="tag">3~5年</span>
                                        <span v-if="form.workYears =='FIVE_TO_EIGHT'" class="tag">5~8年</span>
                                        <span v-if="form.workYears =='EIGHT_TO_TEN'" class="tag">8~10年</span>
                                        <span v-if="form.workYears =='GT_TEN'" class="tag">10年以上</span> -->
                                        <span>{{ form.education }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                  <!--  <div class="router-user-menu">
                        <RouterLink to="/home/my/dynamic">动态</RouterLink>
                        <RouterLink to="/home/my/hunting">我的求职</RouterLink>
                        <RouterLink to="/home/my/creation">共创项目</RouterLink>
                         <RouterLink to="/home/my/collection">我的收藏</RouterLink> 
                        <RouterLink to="/home/my/follow">我的关注</RouterLink>
                    </div>-->
                </div>
            </div>
            <div class="content-router-box">
                <div class="w">            
                    <div class="left">
                     
                        <RouterView></RouterView>
                    </div>
                    <div class="right">
                        <div class="sub-btn-box">
                            <!-- <div class="btn golden" @click="openPublishDialog">
                                <span>发动态</span>
                            </div> -->
                            <div class="btn dark" @click="$router.push('/user')">
                                <span>在线简历</span>
                            </div>
                        </div>
                        <div class="more-box">
                            <div class="who-top">
                                <div class="item select">提供<span style="color:#DFBD81;">免费咨询服务</span><br>帮您了解岗位详情</div>                            
                            </div>
                            <p>人工帮您一对一核实   省去海投的试错成本</p>
                            <div class="content-box">
                               <img src="@/assets/images/企业微信二维码.png" />
                               <p>请扫码添加我的企业微信</p>
                            </div>
                        </div>
                        <div class="more-box">
                            <div class="who-top">
                                <div class="item select">不确定自己是否<span style="color:#DFBD81;">符合企业要求</span>？<br>想了解招聘急缓程度？</div>                            
                            </div>
                            <p>人工帮您一对一核实   省去海投的试错成本</p>
                            <div class="content-box">
                               <img src="@/assets/images/企业微信二维码.png" />
                               <p>请扫码添加我的企业微信</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </template>
        
        <!-- 发布动态弹窗 -->
        <PublishDialog v-model="showPublishDialog" @success="onPublishSuccess" />
    </div>
</template>

<script setup>
import { ref, onMounted, provide, computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router';
import { getCenterInfo } from '@/apis/user';
import { useUserStore } from '@/stores/user';
import PublishDialog from './Dynamic/components/PublishDialog.vue';

const route = useRoute()

// 判断是否应该隐藏布局（根据路由 meta）
const shouldHideLayout = computed(() => {
    return route.meta?.hideLayout === true
})

const form = ref({})
const showPublishDialog = ref(false);
const userStore = useUserStore()

// 检查是否有多个角色可以切换

// 提供刷新方法给子组件
const refreshDynamic = ref(null);
provide('refreshDynamic', refreshDynamic);

onMounted(() => {
    getCenterInfos()
})

//获取信息
const getCenterInfos = async() => {
    const res = await getCenterInfo()
    form.value = res.data
    console.log("个人", res)
}

const openPublishDialog = () => {
    showPublishDialog.value = true;
};

const onPublishSuccess = () => {
    // 刷新动态列表
    if (refreshDynamic.value) {
        refreshDynamic.value();
    }
};
</script>

<style lang="scss" scoped>
.top-nav-box {
    padding-top: 8px;
    height: 406px;

    .user-info-box {
        display: flex;
        align-items: center;
        justify-content: start;
        height: 298px;

        .role-switch-wrapper {
            margin-top: 12px;
            padding: 8px 12px;
            background-color: #f5f7fa;
            border-radius: 4px;
        }

        .user-info-content {
            display: flex;
            align-items: start;
            gap: 8px;

            .avatar-box {
                display: flex;
                align-items: start;
                width: 97px;

                img.avatar {
                    width: 97px;
                    height: 97px;
                    border-radius: 50%;
                    overflow: hidden;
                }
            }

            .right {
                display: flex;
                flex-direction: column;
                gap: 9px;
                padding-top: 10px;

                .content {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;

                    .top {
                        display: flex;
                        align-items: center;
                        gap: 8px;

                        h3 {
                            font-size: 28px;
                        }

                        span {
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            gap: 4px;
                            font-size: 14px;
                            padding: 2px 10px;
                            border-radius: 8px;
                            background-color: #bebdbd;

                            img.icon {
                                width: 14px;
                                height: 16px;
                                
                            }

                            &.rz {
                                color: #5d8ef0;
                                background-color: #dfe8fc;

                               
                            }
                        }
                    }

                    .sub {
                        font-size: 16px;
                        color: #666666;
                    }
                }

                .btn {
                    .custom-select {
                        position: relative;
                        display: inline-block;

                        select {
                            text-align: center;
                            color: #666666;
                            font-size: 14px;
                            width: 170px;
                            height: 40px;
                            background: #ffffff;
                            border: 1px solid #e0e0e0;
                            outline: none;
                            border-radius: 4px;
                            padding: 0 30px 0 15px;
                            appearance: none;
                            -webkit-appearance: none;
                            -moz-appearance: none;
                            cursor: pointer;

                            &::-ms-expand {
                                display: none;
                            }
                        }

                        &::after {
                            content: '';
                            position: absolute;
                            top: 50%;
                            right: 20px;
                            transform: translateY(-50%);
                            width: 0;
                            height: 0;
                            border-left: 5px solid transparent;
                            border-right: 5px solid transparent;
                            border-top: 6px solid #666666;
                            pointer-events: none;
                        }
                    }
                }
            }
        }
    }

    .router-user-menu {
        display: flex;
        gap: 40px;
        height: 60px;

        a {
            position: relative;
            display: flex;
            align-items: center;
            font-size: 20px;
            height: 100%;
            color: #000;

            &.router-link-exact-active {
                color: transparent;
                font-weight: 800;
                background-clip: text;
                background-image: var(--background-golden);

                &::after {
                    position: absolute;
                    content: '';
                    bottom: 0;
                    left: 0;
                    width: 100%;
                    height: 2px;
                    border-radius: 62px;
                    background-image: var(--background-golden);
                }
            }
        }
    }
}

.content-router-box {
    padding-top: 24px;
    background-color: #f1f3f8;

    .w {
        display: flex;
        align-items: start;
        gap: 23px;

        .left {
            flex: 2;
            flex-shrink: 0;
            overflow: hidden;

            h3{
                margin-bottom: 24px;
            }
        }

        .right {
            position: sticky;
            top: 24px;
            display: flex;
            flex-direction: column;
            gap: 24px;
            flex: 1;
            flex-shrink: 0;

            .sub-btn-box {
                flex-shrink: 0;
                display: flex;
                gap: 23px;

                .btn {
                    flex: 1;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 74px;
                    font-size: 22px;
                    background-color: #ccc;
                    border-radius: 16px;
                    box-shadow: 3px 4px 11.7px 0px rgba(204, 164, 101, 0.30);

                    &.golden {
                        background-image: var(--background-golden);

                        span {
                            color: #fff;
                        }
                    }

                    &.dark {
                        background: linear-gradient(289deg, #262626 57%, #404040);

                        span {
                            color: transparent;
                            background-clip: text;
                            -webkit-background-clip: text;
                            background-image: var(--background-golden);
                        }
                    }
                }
            }

            .more-box {
                display: flex;
                flex-direction: column;
                gap: 8px;
                flex-shrink: 0;
                height: 524px;
                padding: 48px 32px;
                background-image: linear-gradient(139deg,#ffffff, #faf8f4);
                border-radius: 30px;

                p{
                    color: #666666;
                    font-size: 16px;
                }

                .who-top {
                    flex-shrink: 0;
                    display: flex;
                    /*justify-content: center;*/
                    font-size: 24px;
                    gap: 48px;
                    color: #666666;

                    .item {
                        &.select {
                            font-weight: 800;
                            color: #000;
                        }
                    }
                }

                .content-box {
                    flex-shrink: 0;
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    margin-top: 60px;
                    align-items: center;
                    gap: 12px;
                    overflow: auto;
                     
                    img{
                        width: 170px;
                        height: 170px;
                    }
                    p{
                        font-size: 16px;
                        color:#000
                    }
                    .item {
                        flex-shrink: 0;
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        padding: 24px;
                        gap: 16px;
                        height: 114px;
                        border-radius: 20px;
                        transition: all .3s;

                        &:hover {
                            background: #fafafa;
                        }

                        .top {
                            display: flex;
                            align-items: center;
                            justify-content: space-between;

                            h3 {
                                font-size: 20px;

                                &.salary {
                                    color: #FF5F57;

                                }
                            }
                        }

                        .bottom {
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            font-size: 16px;

                            .sub {
                                display: flex;
                                align-items: center;
                                gap: 5px;

                                img {
                                    height: 20px;
                                    width: 20px;
                                }
                            }
                        }
                    }
                }

                .btn {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 49px;
                    background: #fafafa;
                    border-radius: 4px;
                }
            }
        }
    }
}
</style>
