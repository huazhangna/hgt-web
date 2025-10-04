<template>
    <div class="dynamic-box">
        <div class="left">
            <DynamicItem v-for="item in 6"></DynamicItem>
        </div>
        <div class="right">
            <div class="sub-btn-box">
                <div class="btn golden">
                    <span>发动态</span>
                </div>
                <div class="btn dark">
                    <span>在线简历</span>
                </div>
            </div>
            <div class="more-box">
                <div class="who-top">
                    <div class="item select">谁看过我</div>
                    <div class="item">对我感兴趣的</div>
                </div>
                <div class="content-box">
                    <div class="item" v-for="item in 4">
                        <div class="top">
                            <h3>高级客服经理</h3>
                            <h3 class="salary">8-12K</h3>
                        </div>
                        <div class="bottom">
                            <div class="sub">
                                <img src="@/assets/images/公司logo6@2x.png">
                                爵冠口腔
                            </div>
                            <div class="address">西安</div>
                        </div>
                    </div>
                </div>
                <div class="btn">查看详情</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import DynamicItem from './components/DynamicItem.vue';

</script>

<style lang="scss" scoped>
.dynamic-box {
    display: flex;
    justify-content: space-between;
    align-items: start;
    gap: 24px;
    padding: 24px 0;

    .left {
        flex: 2;
        flex-shrink: 0;
        overflow: hidden;
        padding: 30px 0;
        background-color: #fff;
        border-radius: 20px;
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
            gap: 24px;
            flex-shrink: 0;
            height: 731px;
            padding: 32px;
            background: #ffffff;
            border-radius: 30px;

            .who-top {
                flex-shrink: 0;
                display: flex;
                justify-content: center;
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
                gap: 23px;
                overflow: auto;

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
</style>