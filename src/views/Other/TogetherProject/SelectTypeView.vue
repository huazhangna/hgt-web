<template>
    <div class="drawer-box">
        <img v-show="!drawerConfig.showTitle" @click="closeFn" class="close" src="@/assets/images/close_2@2x.png">
        <div class="pic" v-show="!drawerConfig.showTitle">
            <div class="logo">
                <div class="logo-item">
                    <img src="@/assets/images/和光通35 logo@2x.png" />
                    <div class="sub">
                        创业空间
                    </div>
                </div>
                <span>选择你的发布类型</span>
            </div>
        </div>
        <div class="content">
            <div class="nav-title">发布类型</div>
            <div class="btn-box">
                <div class="btn golden" @click="drawerConfig.type = 2">
                    <img src="@/assets/images/项目合作icon@2x.png">
                    <span>
                        项目合作
                    </span>
                </div>
                <div class="btn black" @click="drawerConfig.type = 1">
                    <img src="@/assets/images/创业空间 icon@2x.png">
                    <span>
                        创业空间
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref, computed, watch } from 'vue';

const openDrawer = defineModel()
const drawerConfig = defineModel('config')

// 关闭前提示
const closeFn = () => {
    ElMessageBox.confirm('还没有提交完成,是否关闭?')
        .then(() => {
            clearData()
            openDrawer.value = false
            drawerConfig.value = {
                size: '70%',
                showTitle: false,
                type: 0
            }
        })
}
</script>

<style lang="scss" scoped>
.drawer-box {
    display: flex;
    height: 100%;

    .close {
        position: absolute;
        right: 32px;
        top: 16px;
        width: 36px;
        height: 36px;
    }

    .pic {
        position: relative;
        width: 496px;
        height: 100%;

        .logo {
            position: absolute;
            display: flex;
            flex-direction: column;
            align-items: start;
            top: 84px;
            left: 56px;
            font-size: 32px;
            color: #000;
            font-weight: 800;

            img {
                width: 172px;
                height: 55px;
                background-color: #000;
            }

            .logo-item {
                display: flex;
                justify-content: center;
                align-items: start;
                gap: 8px;

                .sub {
                    display: inline-block;
                    font-size: 16px;
                    color: #fff;
                    padding: 6px 10px;
                    border-radius: 16px;
                    background-image: var(--background-golden);
                }
            }
        }

        &::before {
            content: '';
            position: absolute;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
            background-image: url('@/assets/images/发布图1.png');
            background-position: center right;
            background-size: 100% 100%;
            background-repeat: no-repeat;
        }
    }

    .content {
        flex: 1;
        height: 100%;
        display: flex;
        gap: 80px;
        flex-direction: column;
        justify-content: start;
        align-items: center;
        padding: 0 136px;
        padding-top: 116px;

        .nav-title {
            width: 449px;
            font-size: 24px;
            font-weight: 800;
        }

        .btn-box {
            display: flex;
            flex-direction: column;
            gap: 37px;

            .btn {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 449px;
                height: 98px;
                gap: 7px;
                background-color: #666666;
                border-radius: 8px;
                box-shadow: 7px 5px 11.7px 0px rgba(204, 164, 101, 0.30);

                img {
                    width: 29px;
                    height: 29px;
                }

                span {
                    font-size: 24px;
                }

                &.golden {
                    background-image: var(--background-golden);

                    span {
                        color: #fff;
                    }
                }

                &.black {
                    background: linear-gradient(283deg, #262626 57%, #404040);

                    span {
                        color: transparent;
                        font-size: 800;
                        background-clip: text;
                        -webkit-background-clip: text;
                        background-image: var(--background-golden);
                    }
                }
            }
        }
    }
}
</style>