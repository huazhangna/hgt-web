<template>
    <div class="bothelp-box">
        <div class="bothelp-content">
            <div class="ignore-bot">
            </div>
            <div class="bot-info">
                <h3>AI智能人-畅畅</h3>
                <span>专业为您解决问题</span>
            </div>
            <div class="bothelp-content-menu">
                <div class="menu-tap">
                    <div class="item" @click="type = 1" :class="{ select: type == 1 }">
                        猜你想问
                    </div>
                    <!-- <div class="item" @click="type = 2" :class="{ select: type == 2 }">
                        常见问题
                    </div> -->
                </div>
                <template v-if="type == 1">
                    <div class="menu-list">
                        <div class="item" v-for="(item, index) in helpList" :key="index" @click="handleHelpItemClick(item)" style="cursor: pointer;">
                            <span class="tip">{{ index + 1 }}</span>
                            {{ item }}
                        </div>
                    </div>
                </template>
                <template v-if="type == 2">
                    <div class="menu-sub">
                        <el-menu :default-active="activeIndex" class="problem-menu" @select="handleSelect">
                            <el-sub-menu v-for="(problem, index) in problemList" :key="index" :index="index.toString()"
                                class="problem-item">
                                <template #title>
                                    <div class="problem-header">
                                        <img :src="problem.icon" :alt="problem.title" class="problem-icon" />
                                        <span class="problem-title">{{ problem.title }}</span>
                                    </div>
                                </template>

                                <el-menu-item-group class="problem-children">
                                    <el-menu-item v-for="(child, childIndex) in problem.children" :key="childIndex"
                                        :index="`${index}-${childIndex}`" class="child-item">
                                        {{ child }}
                                    </el-menu-item>
                                </el-menu-item-group>
                            </el-sub-menu>
                        </el-menu>
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import IMG_job from '@/assets/images/职位问题icon@2x.png'
import IMG_rz from '@/assets/images/认证问题 icon@2x.png'
import IMG_gt from '@/assets/images/沟通问题 icon@2x.png'
import IMG_zh from '@/assets/images/账号问题 icon@2x.png'
import IMG_gn from '@/assets/images/功能问题 icon@2x.png'
import IMG_gs from '@/assets/images/公司问题  icon@2x.png'
import IMG_gr from '@/assets/images/个人设置  icon@2x.png'

const type = ref(1)
const activeIndex = ref('')
const emit = defineEmits(['question-selected'])

const helpList = ref([
    '如何完成企业认证以开启招聘权限？',
    '“经纪人对接模式”提升招聘效率？',
    '点击“预约人才”的后续操作流程？',
    '如何优化公司主页以吸引人才？',
    '如何发布全职或兼职的工作机会？',
    ' 如何联系我的专属招聘顾问？',
    '平台对求职者背景如何进行初审？ ',
    '无法直接查看求职者的联系方式？',
    '和光通平台的合法合规性资质查询？' 

])

const problemList = ref([
    {
        title: '职位问题',
        icon: IMG_job,
        children: [
            '怎么发布职位？',
            '怎么关闭职位？',
            '怎么管理职位？',
            '怎么投诉职位？',
            '怎么发布多个岗位？'
        ]
    },
    {
        title: '认证问题',
        icon: IMG_rz,
        children: [
            '企业认证需要哪些材料？',
            '个人实名认证流程',
            '认证审核需要多长时间？',
            '认证失败的原因有哪些？',
            '如何修改认证信息？'
        ]
    },
    {
        title: '客服问题',
        icon: IMG_gt,
        children: [
         '   微信扫码登录？',
            '如何完善简历？',
           ' 服务真的免费吗？',
           ' 如何申请职位？',
            '如何查看进度？',
            '投递后对接流程？',
            '岗位招 35+ 吗？'
        ]
    },
    {
        title: '账号问题',
        icon: IMG_zh,
        children: [
            '如何注册账号？',
            '忘记密码怎么办？',
            '如何修改手机号？',
            '账号安全设置',
            '账号被封禁怎么办？'
        ]
    },
    {
        title: '功能问题',
        icon: IMG_gn,
        children: [
            '如何使用搜索功能？',
            '简历筛选功能说明',
            '数据统计查看方法',
            '通知设置管理',
            '高级功能使用指南'
        ]
    },
    // {
    //     title: '公司问题',
    //     icon: IMG_gs,
    //     children: [
    //         '如何创建公司主页？',
    //         '公司信息修改流程',
    //         '公司认证步骤',
    //         '多管理员设置',
    //         '公司账号权限管理'
    //     ]
    // },
    {
        title: '个人设置',
        icon: IMG_gr,
        children: [
            '个人资料修改',
            '隐私设置',
            '通知偏好设置',
            '账号绑定管理',
            '使用偏好设置'
        ]
    }
])

const handleSelect = (item, index) => {
    console.log('选中菜单:', item, index)
}

const handleHelpItemClick = (item) => {
    emit('question-selected', item)
}
</script>

<style lang="scss" scoped>
.bothelp-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 14px 32px;


    .bothelp-content {
        flex-shrink: 0;
        position: relative;
        flex: 1;
        display: flex;
        align-items: end;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, #b58542, #e2cca1 100%);
        border-radius: 30px;
        overflow: auto;
    &::-webkit-scrollbar{
        display: none;
    }

        @keyframes bot {
            0% {
                background-position: 0 0;
            }

            100% {
                background-position: -14700px 0;
            }
        }

        .ignore-bot {
            position: absolute;
            transform: scale(.7);
            z-index: 0;
            top: -24px;
            left: -24px;
            width: 178px;
            height: 150px;
            background-image: url('@/assets/images/bot.png');
            animation: bot 5s steps(35) infinite;
        }

        @media (max-width:1000px) {
            .ignore-bot {
                transform: scale(.68);
            }
        }

        .bot-info {
            position: absolute;
            flex-direction: column;
            display: flex;
            gap: 10px;
            top: 51px;
            right: 40px;
            color: #fff;

            h3 {
                font-size: 20px;
            }

            span {
                font-size: 14px;
            }
        }

        .bothelp-content-menu {
            z-index: 1;
            overflow: auto;
            width: 100%;
            height: 85%;
            padding: 24px;
            min-height: 400px;
            background: #ffffff;
            border-radius: 40px 40px 30px 30px;

            &::-webkit-scrollbar {
                display: none;
            }

            .menu-tap {
                display: flex;
                gap: 24px;

                .item {
                    position: relative;
                    font-size: 18px;

                    &.select {
                        font-weight: 800;

                        &::after {
                            position: absolute;
                            bottom: -6px;
                            left: 0;
                            content: '';
                            width: 70%;
                            height: 3px;
                            border-radius: 17px;
                            background-image: var(--background-golden);
                        }
                    }
                }
            }

            .menu-list {
                display: flex;
                flex-direction: column;
                gap: 8px;
                padding: 24px 0;

                .item {
                    display: flex;
                    align-items: center;
                    border-radius: 6px;
                    height: 38px;
                    font-size: 16px;
                    gap: 2px;

                    &:hover {
                        background-image: var(--background-lightGolden3);
                    }

                    span.tip {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-size: 12px;
                        width: 18px;
                        height: 18px;
                        color: #fff;
                        background-image: var(--background-golden);
                        border-radius: 6px;
                    }
                }
            }

            .menu-sub {
                height: 100%;
                padding: 24px 0;

                .problem-menu {
                    border: none;

                    .problem-item {
                        margin-bottom: 8px;
                        border-radius: 8px;
                        transition: all 0.3s ease;

                        .problem-header {
                            display: flex;
                            align-items: center;
                            gap: 8px;

                            .problem-icon {
                                width: 24px;
                                height: 24px;
                                object-fit: contain;
                            }

                            .problem-title {
                                font-size: 16px;
                                font-weight: 600;
                                color: #333;
                            }
                        }

                        .problem-children {
                            .child-item {
                                padding: 8px 16px;
                                margin: 4px 0;
                                border-radius: 6px;
                                font-size: 14px;
                                color: #666;
                                transition: all 0.2s ease;

                                &:hover {
                                    background: var(--background-lightGolden3);
                                    color: #333;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

// 自定义 Element Plus 菜单样式
:deep(.el-menu) {
    background: transparent;
}

:deep(.el-menu-item) {
    height: auto;
    line-height: normal;
}

:deep(.el-sub-menu__title) {
    height: auto !important;
    padding: 0 !important;
}

:deep(.el-menu-item-group__title) {
    display: none;
}

:deep(.el-menu-item.is-active) {
    background: var(--background-lightGolden3);
    color: #333;
}

:deep(.el-menu-item:not(.is-active):hover) {
    background: var(--background-lightGolden3);
}

:deep(.el-sub-menu .el-menu) {
    background: transparent;
}

:deep(.el-sub-menu__icon-arrow) {
    margin-top: -6px;
}
</style>
