<template>
    <div class="base-box">
        <div class="left">
            <div class="top-statistics-box">
                <div class="item detail">
                    <img src="@/assets/images/头像7@2x.png" class="pic">
                    <h3>
                        钱小多
                        <img src="@/assets/images/企业认证icon@2x.png" class="rz">
                    </h3>
                    <span class="sub">成名在线教育 · HR</span>
                    <img src="@/assets/images/更多_icon@2x.png" class="more">
                </div>
                <div class="item">
                    <img src="@/assets/images/待处理消息 icon@2x.png" class="menu-icon">
                    <div class="menu-box">
                        <div class="menu-text">待处理消息</div>
                        <div class="num">40</div>
                    </div>
                    <img src="@/assets/images/更多_icon@2x.png" class="more">
                </div>
                <div class="item">
                    <img src="@/assets/images/收到新简历 icon@2x.png" class="menu-icon">
                    <div class="menu-box">
                        <div class="menu-text">收到新简历</div>
                        <div class="num">8</div>
                    </div>
                    <img src="@/assets/images/更多_icon@2x.png" class="more">
                </div>
                <div class="item">
                    <img src="@/assets/images/在招职位 icon@2x.png" class="menu-icon">
                    <div class="menu-box">
                        <div class="menu-text">在招职位</div>
                        <div class="num">12</div>
                    </div>
                    <img src="@/assets/images/更多_icon@2x.png" class="more">
                </div>
                <div class="item">
                    <img src="@/assets/images/待面试 icon@2x.png" class="menu-icon">
                    <div class="menu-box">
                        <div class="menu-text">待面试</div>
                        <div class="num">3</div>
                    </div>
                    <img src="@/assets/images/更多_icon@2x.png" class="more">
                </div>
            </div>
            <div class="dynamic-bar">
                <div class="dynamic-content">
                    <h3>最新动态</h3>
                    <span>王二妮 申请了[大客户经理]岗位，请及时查看和沟通</span>
                    <span class="time">11:30</span>
                </div>
                <span class="get-more">查看详情</span>
            </div>
            <DynamicView></DynamicView>
        </div>
        <div class="right">
            <div class="fast-entrance-box">
                <div class="nav-bar">
                    <h3>快捷入口</h3>
                    <img src="@/assets/images/更多_icon@2x.png" class="more">
                </div>
                <div class="fast-menu-box">
                    <div class="item" @click="$router.push({ path: '/compsystem/home/info/1' })">
                        <img src="@/assets/images/公司主页 icon@2x.png" class="menu-icon">
                        <span>公司主页</span>
                    </div>
                    <div class="item">
                        <img src="@/assets/images/发布职位 icon@2x.png" class="menu-icon">
                        <span>发布职位</span>
                    </div>
                    <div class="item">
                        <img src="@/assets/images/管理职位 icon@2x.png" class="menu-icon">
                        <span>管理职位</span>
                    </div>
                    <div class="item">
                        <img src="@/assets/images/发布项目 icon@2x.png" class="menu-icon">
                        <span>发布项目</span>
                    </div>
                    <div class="item">
                        <img src="@/assets/images/管理账号 icon@2x.png" class="menu-icon">
                        <span>管理账号</span>
                    </div>
                </div>
            </div>
            <div class="calendar-box">
                <div class="nav-bar">
                    <h3>面试日历</h3>
                    <img src="@/assets/images/更多_icon@2x.png" class="more">
                </div>
                <CalendarCtx :highlighted-dates="highlightedDates"></CalendarCtx>
            </div>
        </div>
    </div>
</template>

<script setup>
import CalendarCtx from './components/CalendarCtx.vue';
import DynamicView from './components/DynamicView.vue';
import { ref } from 'vue';

const highlightedDates = ref([
    '2025-09-15',
    '2025-09-20',
    '2025-09-25'
])

</script>

<style lang="scss" scoped>
.nav-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;

    h3 {
        font-size: 22px;
    }

    img.more {
        width: 18px;
        height: 18px;
    }
}

.base-box {
    display: flex;
    justify-content: space-between;
    gap: 24px;
    padding: 32px 40px;
    height: 100%;

    .left {
        display: flex;
        flex-direction: column;
        gap: 24px;
        width: 67%;

        .top-statistics-box {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            flex-shrink: 0;
            gap: 24px;

            .item {
                position: relative;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                height: 220px;
                padding: 32px;
                padding-right: 24px;
                background-color: #fff;
                border-radius: 12px;
                box-shadow: 5px 6px 15.3px 0px #eaecf5;

                img.menu-icon {
                    width: 50px;
                    height: 50px;
                }

                .menu-box {
                    display: flex;
                    justify-content: space-between;
                    align-items: end;

                    .num {
                        font-weight: 800;
                        font-size: 24px;
                    }
                }

                &.detail {
                    grid-column: span 1;
                    width: 260px;
                    justify-self: start;
                }

                img.pic {
                    width: 76px;
                    height: 76px;
                    border-radius: 20px;
                }

                h3 {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    font-size: 22px;
                    margin-top: 16px;
                    margin-bottom: 7px;

                    img.rz {
                        flex-shrink: 0;
                        width: 22px;
                    }
                }

                span.sub {
                    font-weight: 18px;
                    color: #666666;
                }

                .more {
                    position: absolute;
                    top: 24px;
                    right: 24px;
                    width: 20px;
                }
            }
        }

        .dynamic-bar {
            display: flex;
            flex-shrink: 0;
            justify-content: space-between;
            box-shadow: 5px 6px 15.3px 0px #eaecf5;
            align-items: center;
            background: #ffffff;
            border-radius: 12px;
            padding: 0 32px;
            height: 73px;

            span {
                font-size: 18px;

                &.time {
                    color: #666666;
                }
            }

            .dynamic-content {
                display: flex;
                align-items: center;
                gap: 16px;

                h3 {
                    font-family: '微软雅黑';
                    font-size: 20px;
                    font-style: italic;
                }
            }
        }
    }

    .right {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 24px;

        .fast-entrance-box {
            flex-shrink: 0;
            padding: 24px;
            background: #ffffff;
            border-radius: 12px;
            height: 220px;
            box-shadow: 5px 6px 15.3px 0px #eaecf5;

            .fast-menu-box {
                display: flex;
                margin-top: 44px;
                justify-content: space-between;

                .item {

                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 14px;

                    img.menu-icon {
                        height: 50px;
                        width: 50px;
                    }

                    span {
                        font-size: 14px;
                    }
                }
            }
        }

        .calendar-box {
            padding: 24px;
            background: #ffffff;
            border-radius: 12px;
            height: 620px;
            box-shadow: 5px 6px 15.3px 0px #eaecf5;
        }
    }
}
</style>