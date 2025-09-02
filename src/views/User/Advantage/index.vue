<template>
    <div class="user-card">
        <div class="title">
            <div class="navText">我的在线简历</div>
            <div class="tip">
                <span class="uselink">预览</span>
                <span>|</span>
                <span>导入现有简历</span>
            </div>
        </div>
        <div class="content">
            <UserSubView v-model="userInfo"></UserSubView>
            <UserAdvView v-model="userAdv"></UserAdvView>
            <UserWantJobView v-model="userWantJob"></UserWantJobView>
            <div class="column-box">
                <div class="nav-title">工作经历</div>
                <div class="item">
                    <div class="experience-item">
                        <div class="title">
                            <div class="job-name">
                                <span>西安快小手科技有限公司</span>
                                <span>项目经理</span>
                            </div>
                            <div class="time">2022-08至今</div>
                        </div>
                        <div class="detail">
                            1.负责快小手相关业务用户体验设计工作<br />
                            2.参与项目前期需求分析，对产品需求有清晰准确的理 解和把握，能够完成重要复杂项目的界面设计并推动落地<br />
                            3.跟进用户诉求完成探索创新，把控落地的可行性<br />
                            4.具有扎实的设计功底，较强的审美能力，熟知设计系 统和行业设计相关专业知识5.主动性强，对新事物有好奇心，善于运用各类设计方法解决用户体验问题
                        </div>
                    </div>
                    <div class="experience-item">
                        <div class="title">
                            <div class="job-name">
                                <span>西安软通动刀科技有限公司</span>
                                <span>项目助理</span>
                            </div>
                            <div class="time">2012-09至2022-07</div>
                        </div>
                        <div class="detail">
                            1.辅助设计app相关业务用户体验设计工作:<br />
                            2.参与项目前期需求分析，对产品需求有清晰准确的理 解和把握，能够完成重要复杂项目的界面设计并推动落地<br />
                            3.跟进用户诉求完成探索创新，把控落地的可行性<br />
                            4.具有扎实的设计功底，较强的审美能力，熟知设计系 统和行业设计相关专业知识
                        </div>
                    </div>
                </div>
            </div>
            <div class="column-box">
                <div class="nav-title">项目经历</div>
                <div class="item">
                    <div class="experience-item">
                        <div class="title">
                            <div class="job-name">
                                <span>光明游侠·游戏ui设计</span>
                            </div>
                            <div class="time">2023-08至2024-06</div>
                        </div>
                        <div class="detail">
                            负责部分UI界面设计，绘制技能BOFF装备功能图标，参与游戏跑测，问题整理等；项目上线后获得千万用户的使用和喜爱，项目估值达1.2亿。
                        </div>
                    </div>
                    <div class="experience-item">
                        <div class="title">
                            <div class="job-name">
                                <span>小小湾之守护·MMO游戏</span>
                            </div>
                            <div class="time">2018-05至2019-08</div>
                        </div>
                        <div class="detail">
                            负责移动端二分之一的U界面设计，并为新功能提供创意以及设计方案，参与产品讨论，从用户角度提出建议以及解决方案，与策划程序沟通，共同创建完善游戏界面，绘制游戏主界面，装备，材料等图标；<br />
                            项目上线后获得日活百万游戏玩家的使用和喜爱，净利润达1200多万。
                        </div>
                    </div>
                </div>
            </div>
            <div class="column-box">
                <div class="nav-title">教育经历</div>
                <div class="item">
                    123
                </div>
            </div>
            <div class="column-box">
                <div class="nav-title">资格证书</div>
                <div class="item">
                    123
                </div>
            </div>
            <div class="column-box">
                <div class="nav-title">我的作品</div>
                <div class="item">
                    123
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import UserSubView from './components/UserSubView.vue';
import UserAdvView from './components/UserAdvView.vue';
import UserWantJobView from './components/UserWantJobView.vue';

const userInfo = ref({
    name: '赵飞详',
    jobStatus: '离职-随时到岗',
    gender: '男',
    identity: '职场人',
    startJobTime: '2015-01-28',
    phone: '138******78',
    vx: '316****57',
    email: '72*****88@163.com',
    education: '本科'
})

const userAdv = ref({
    content: '拥有10年的企业管理经验，具有良好的接受能力和学习能力，以及较强的解决问题的能力。有团结精神，能吃苦，有上进心。'
})

const userWantJob = ref([
    {
        id: 1,
        type: '全职',
        job: '其他职业',
        salary: '10K-15k'
    }
])
</script>

<style lang="scss" scoped>
.user-card {
    background: #ffffff;
    border-radius: 20px;

    &>.title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 32px;
        font-size: 16px;
        background-color: #f4f1ed;
        height: 60px;

        .navText {
            color: #666666;
        }

        .tip {
            display: flex;
            gap: 16px;
        }
    }


    .content {
        padding: 0 16px;
        padding-top: 100px;
        padding-bottom: 32px;
        display: flex;
        flex-direction: column;
        gap: 32px;

        .user-sub {
            .username {
                font-size: 30px;
                padding: 0 16px;
            }

            .infoTag-box {
                display: flex;
                align-items: center;
                gap: 24px;
                font-size: 16px;
                padding: 0 16px;

                .item {
                    display: flex;
                    justify-content: center;
                    align-items: center;

                    img {
                        width: 16px;
                    }
                }
            }
        }

        .column-box {
            .nav-title {
                display: flex;
                align-items: center;
                font-weight: 800;
                margin-bottom: 24px;
                gap: 4px;
                font-size: 22px;

                &::before {
                    content: '';
                    display: block;
                    width: 4px;
                    height: 20px;
                    background-image: var(--background-golden);
                }
            }

            span {
                font-size: 16px;
            }

            .item {
                display: flex;
                flex-direction: column;
                gap: 32px;

                .experience-item {
                    display: flex;
                    flex-direction: column;

                    .title {
                        position: relative;
                        display: flex;
                        padding-left: 10px;
                        justify-content: space-between;
                        align-items: center;

                        &::before {
                            content: '';
                            position: absolute;
                            top: 50%;
                            left: 0;
                            width: 6px;
                            height: 6px;
                            border-radius: 50%;
                            transform: translateY(-50%);
                            background-image: var(--background-golden);
                        }

                        .job-name {
                            display: flex;
                            gap: 40px;
                            font-weight: 800;
                            font-size: 18px;
                        }

                        .time {
                            font-size: 16px;
                            color: #666666;
                        }
                    }

                    .detail {
                        font-size: 16px;
                        color: #000000;
                        line-height: 32px;
                    }
                }
            }
        }
    }
}
</style>