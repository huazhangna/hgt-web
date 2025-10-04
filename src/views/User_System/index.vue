<template>
    <div class="top-nav-box">
        <div class="w">
            <breadcrumb></breadcrumb>
            <div class="user-info-box">
                <div class="user-info-content">
                    <div class="avatar-box">
                        <img src="@/assets/images/大头像.png" class="avatar">
                    </div>
                    <div class="right">
                        <div class="content">
                            <div class="top">
                                <h3>赵飞翔</h3>
                                <span class="rz">
                                    <img src="@/assets/images/企业认证 icon@2x.png" class="icon">
                                    已认证
                                </span>
                            </div>
                            <div class="sub">
                                15年+工作经验 | 本科
                            </div>
                        </div>
                        <div class="btn">
                            <div class="custom-select">
                                <select>
                                    <option value="离职-随时到岗" selected>离职-随时到岗</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="router-user-menu">
                <RouterLink to="/home/my/dynamic">动态</RouterLink>
                <RouterLink to="/home/my/hunting">我的求职</RouterLink>
                <RouterLink to="/home/my/creation">共创项目</RouterLink>
                <RouterLink to="/home/my/collection">我的收藏</RouterLink>
                <RouterLink to="/home/my/follow">我的关注</RouterLink>
            </div>
        </div>
    </div>
    <div class="content-router-box">
        <div class="w">
            <RouterView></RouterView>
        </div>
    </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router';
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

        .user-info-content {
            display: flex;
            align-items: start;
            gap: 8px;

            .avatar-box {
                display: flex;
                align-items: start;
                width: 97px;

                img.avatar {
                    width: 100%;
                    height: 100%;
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
    background-color: #f1f3f8;
}
</style>
