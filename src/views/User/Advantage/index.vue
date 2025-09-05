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
            <UserJobExperienceView v-model="jobExperience"></UserJobExperienceView>
            <UserProjectExperienceView v-model="projectExperience"></UserProjectExperienceView>
            <UserEducationalView v-model="educationalList"></UserEducationalView>
            <UserCertificateView v-model="certificateList"></UserCertificateView>
            <UserCustomView v-model="userCustomData"></UserCustomView>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import UserSubView from './components/UserSubView.vue';
import UserAdvView from './components/UserAdvView.vue';
import UserWantJobView from './components/UserWantJobView.vue';
import UserJobExperienceView from './components/UserJobExperienceView.vue';
import UserProjectExperienceView from './components/UserProjectExperienceView.vue';
import UserEducationalView from './components/UserEducationalView.vue';
import UserCertificateView from './components/UserCertificateView.vue';

// 图片素材
import work_1 from '@/assets/images/作品图1@2x.png'
import work_2 from '@/assets/images/作品图2@2x.png'
import work_3 from '@/assets/images/作品图3@2x.png'
import UserCustomView from './components/userCustomView.vue';

const userInfo = ref({
    name: '赵飞详',
    jobStatus: '离职-随时到岗',
    gender: '男',
    identity: '职场人',
    startJobTime: '2015-01-28',
    phone: '13833412378',
    vx: '316213357',
    email: '72123488@163.com',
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
        salaryUp: '15k',
        salaryDown: '10k',
        city: ''
    }
])

const jobExperience = ref([
    {
        id: 1,
        company: '西安快小手科技有限公司',
        job: '项目经理',
        startTime: '2022-08',
        lastTime: '今',
        department: '',
        content: '1.负责快小手相关业务用户体验设计工作\n2.参与项目前期需求分析，对产品需求有清晰准确的理 解和把握，能够完成重要复杂项目的界面设计并推动落地\n3.跟进用户诉求完成探索创新，把控落地的可行性\n4.具有扎实的设计功底，较强的审美能力，熟知设计系 统和行业设计相关专业知识5.主动性强，对新事物有好奇心，善于运用各类设计方法解决用户体验问题',
        performance: ''
    },
    {
        id: 2,
        company: '西安软通动刀科技有限公司',
        job: '项目助理',
        startTime: '2012-09',
        lastTime: '2022-07',
        department: '',
        content: '1.辅助设计app相关业务用户体验设计工作:\n2.参与项目前期需求分析，对产品需求有清晰准确的理 解和把握，能够完成重要复杂项目的界面设计并推动落地\n3.跟进用户诉求完成探索创新，把控落地的可行性\n4.具有扎实的设计功底，较强的审美能力，熟知设计系 统和行业设计相关专业知识',
        performance: ''
    }
])

const projectExperience = ref([
    {
        id: 1,
        company: '光明游侠',
        role: '游戏ui设计',
        startTime: '2022-08',
        lastTime: '2024-06',
        department: '',
        content: '负责部分UI界面设计，绘制技能BOFF装备功能图标，参与游戏跑测，问题整理等；项目上线后获得千万用户的使用和喜爱，项目估值达1.2亿。',
        performance: ''
    },
    {
        id: 2,
        company: '小小湾之守护',
        role: 'MMO游戏',
        startTime: '2018-05',
        lastTime: '2019-08',
        department: '',
        content: '负责移动端二分之一的U界面设计，并为新功能提供创意以及设计方案，参与产品讨论，从用户角度提出建议以及解决方案，与策划程序沟通，共同创建完善游戏界面，绘制游戏主界面，装备，材料等图标；项目上线后获得日活百万游戏玩家的使用和喜爱，净利润达1200多万。',
        performance: ''
    }
])

const educationalList = ref([
    {
        id: 1,
        school: '武汉大学',
        academic: '本科',
        major: '产品设计',
        startTime: '2015',
        lastTime: '2018',
        experience: '表现优良，参与了多个设计相关的比赛，其中米兰设计周命题赛道-天空盒的省份拟人化荣获全国一等奖'
    }
])

const certificateList = ref([
    { id: 1, name: '软件设计师' },
    { id: 2, name: 'NPDP产品经理' },
    { id: 3, name: '多媒体应用设计师' },
    { id: 4, name: '计算机辅助设计师' }
])

const userCustomData = ref([
    {
        id: 1,
        title: '我的作品',
        content: '作品分为两种类型，游戏u(多种风格的游戏界面，字体设计，图标绘制)和平面类(海报，H5，插画)',
        imgList: [
            { id: 1, path: work_1 },
            { id: 2, path: work_2 },
            { id: 3, path: work_3 },
            { id: 4, path: work_1 },
            { id: 5, path: work_2 },
        ]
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