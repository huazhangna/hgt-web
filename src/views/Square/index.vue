<template>
    <div class="base-gc-box">
        <div class="w">
            <div class="left">
                <div class="user-box card">
                    <div class="avatar">
                        <img src="@/assets/images/大头像@2x.png">
                    </div>
                    <div class="user-title">
                        <h3>钱小多</h3>
                        <img src="@/assets/images/企业认证icon@2x.png" class="rz-icon">
                    </div>
                    <span class="sub">成名在线教育 · HR</span>
                    <div class="btn-box">
                        <div class="btn master">招聘大师</div>
                        <div class="btn diligent">尽职认证</div>
                    </div>
                </div>
                <div class="sub-management card">
                    <div class="item">
                        <p><img src="@/assets/images/发布管理 icon@2x.png" /> 发布管理</p>
                        <img src="@/assets/images/arrow _ chevron_down@2x.png">
                    </div>
                    <div class="item">
                        <p><img src="@/assets/images/我的关注 icon@2x.png" /> 我的关注</p>
                        <div class="num">22</div>
                    </div>
                    <div class="item">
                        <p><img src="@/assets/images/客服帮助 icon@2x.png" /> 帮助与客服</p>

                    </div>
                    <div class="item">
                        <p><img src="@/assets/images/设 置 icon@2x.png" /> 我的设置</p>
                        <div class="num">1</div>
                    </div>
                </div>
                <div class="contact-box card">
                    <div class="top">
                        <h3>最近联系人</h3>
                        <div class="all">
                            全部
                            <img src="@/assets/images/icon2.png" class="more-icon">
                        </div>
                    </div>
                    <div class="chat-box">
                        <div class="item" v-for="item in 9">
                            <img src="@/assets/images/头像333@2x.png" class="chat-avatar">
                            <div class="chat-sub">
                                <div class="chat-item-top">
                                    <h3>李晓飞</h3>
                                    <span>西安鼎盛千帆</span>
                                </div>
                                <div class="chat-status online">在线</div>
                            </div>
                            <div class="num">1</div>
                        </div>
                    </div>
                </div>
                <div class="tip-box card"></div>
            </div>
            <div class="right">
                <DynamicView></DynamicView>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import DynamicView from './components/DynamicView.vue';


</script>

<style lang="scss" scoped>
.base-gc-box {
    background-color: #f1f3f8;
    height: 100%;

    .w {
        display: flex;
        height: 100%;
        align-items: start;
        padding: 32px 40px;
        padding-bottom: 0;
        gap: 32px;

        .left {
            display: flex;
            flex-direction: column;
            flex-shrink: 0;
            width: 360px;
            gap: 32px;
            height: 100%;
            flex-shrink: 0;
            overflow: auto;

            &::-webkit-scrollbar {
                display: none;
            }

            .card {
                flex-shrink: 0;
                background: #ffffff;
                border-radius: 30px;
                box-shadow: 5px 6px 15.3px 0px #eaecf5;

            }

            .user-box {
                display: flex;
                flex-direction: column;
                padding: 40px;
                height: 365px;
                background-image: url(@/assets/images/bj@2x.png);
                background-size: contain;
                background-repeat: no-repeat;

                .avatar {
                    height: 132px;
                    width: 132px;
                    border-radius: 50%;

                    img {
                        width: 100%;
                        height: 100%;
                    }
                }

                .user-title {
                    display: flex;
                    align-items: center;
                    margin-top: 16px;
                    margin-bottom: 8px;
                    gap: 8px;

                    h3 {
                        font-size: 24px;
                    }

                    .rz-icon {
                        width: 22px;
                        height: 24px;
                    }
                }

                .sub {
                    font-size: 20px;
                }

                .btn-box {
                    margin-top: 24px;
                    display: flex;
                    gap: 15px;

                    .btn {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-size: 16px;
                        gap: 2px;
                        height: 38px;
                        width: 120px;
                        background: #f7f7f7;
                        border-radius: 28px;

                        &.master {
                            color: #f39d27;
                            background-color: #fdf5e9;

                            &::before {
                                display: flex;
                                content: '';
                                width: 22px;
                                height: 22px;
                                background-image: url('@/assets/images/招聘大师 icon@2x.png');
                                background-size: 100% 100%;
                            }
                        }

                        &.diligent {
                            color: #27ae60;
                            background-color: #e9f6ef;

                            &::before {
                                display: flex;
                                content: '';
                                width: 22px;
                                height: 22px;
                                background-image: url('@/assets/images/尽职认证 icon@2x.png');
                                background-size: 100% 100%;
                            }
                        }
                    }
                }
            }

            .sub-management {
                padding: 24px;

                .item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 16px;

                    img {
                        width: 22px;
                        height: 22px;
                    }

                    p {
                        display: flex;
                        align-items: center;
                        gap: 4px;
                        font-size: 16px;
                    }

                    .num {
                        display: flex;
                        background-color: #ff5f57;
                        border-radius: 50%;
                        justify-content: center;
                        align-items: center;
                        color: #fff;
                        width: 22px;
                        height: 22px;
                        font-size: 12px;
                    }
                }
            }

            .contact-box {
                display: flex;
                flex-direction: column;
                overflow: hidden;
                height: 402px;

                .top {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 40px 24px;
                    padding-bottom: 16px;

                    h3 {
                        font-size: 24px;
                    }

                    .all {
                        display: flex;
                        align-items: center;
                        font-size: 16px;
                        color: #666666;
                        gap: 2px;

                        img.more-icon {
                            width: 20px;
                            height: 20px;
                        }
                    }
                }

                .chat-box {
                    flex: 1;
                    overflow: auto;
                    padding: 0 24px;
                    margin-bottom: 38px;
                    gap: 8px;

                    .item {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        padding: 11px 16px;
                        gap: 8px;

                        &:hover {
                            border-radius: 6px;
                            background-color: #f2f2f2;
                        }

                        img.chat-avatar {
                            border-radius: 50%;
                            height: 42px;
                            width: 42px;
                        }

                        .chat-sub {
                            flex: 1;
                            display: flex;
                            flex-direction: column;
                            gap: 2px;

                            .chat-item-top {
                                display: flex;
                                align-items: center;
                                gap: 4px;

                                h3 {
                                    font-size: 16px;
                                }

                                span {
                                    font-size: 14px;
                                    color: #666666;
                                }
                            }

                            .chat-status {
                                display: flex;
                                align-items: center;
                                gap: 2px;
                                font-size: 14px;
                                color: #9e9e9e;

                                &::before {
                                    content: '';
                                    display: flex;
                                    width: 8px;
                                    height: 8px;
                                    border-radius: 50%;
                                    background-color: #27ae60;
                                }
                            }
                        }

                        .num {
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            font-size: 12px;
                            color: #fff;
                            border-radius: 50%;
                            background-color: #FF5F57;
                            width: 22px;
                            height: 22px;
                        }
                    }
                }
            }

            .tip-box {
                height: 154px;
                background-image: url('@/assets/images/创作者守则 banner@2x.png');
                background-size: 100% 100%;
            }
        }

        .right {
            flex: 1;
            height: 100%;
            flex-shrink: 0;
            overflow: auto;

            &::-webkit-scrollbar {
                display: none;
            }
        }
    }
}
</style>