<template>
    <div class="user-card" v-if="detail" @click="open">
        <div class="content">
            <div class="user-sub">
                <div class="sub-top">
                    <h3>{{detail.name}}</h3>
                    <!-- <span>3分钟前在线</span> -->
                </div>
              
                <div class="info-tag-box">
                    <div v-if="detail.gender">
                      <div class="item gender">{{detail.gender==="MALE" ? '男' : '女'}}</div>  
                    </div>
                    
                    <div class="item gender" v-else>未知</div>
                    <div class="item exp" v-if="detail.workYears">
                      <span v-if="detail.workYears=='LT_1_YEAR'">不足1年</span>
                      <span v-if="detail.workYears=='ONE_TO_THREE'">1-3年</span>
                      <span v-if="detail.workYears=='THREE_TO_FIVE'">3-5年</span>
                      <span v-if="detail.workYears=='FIVE_TO_EIGHT'">5-8年</span>
                      <span v-if="detail.workYears=='EIGHT_TO_TEN'">8-10年</span>
                      <span v-if="detail.workYears=='GT_TEN'">10年以上</span>
                    </div>
                    <div class="item academic" v-if="detail.highestEducation">{{detail.highestEducation}}</div>
                    <div class="item status">
                        <span v-if="detail.jobStatusOptions=== 'immediately'">离职-随时到岗</span>
                        <span v-if="detail.jobStatusOptions=== 'open_to_opportunities'">在职-考虑机会</span>
                        <span v-if="detail.jobStatusOptions=== 'one_month'">在职-月内到岗</span>
                        <span v-if="detail.jobStatusOptions=== 'not_looking'">在职-暂不考虑</span>
                    </div>
                </div>
                <div class="text" v-if=" detail.workExperienceVOs!=null && detail.workExperienceVOs != undefined && detail.workExperienceVOs.length>0">
                    {{ detail.workExperienceVOs[0].description }}
                    <!-- 有较强业务敏感度，能在接受完培训后掌握服务技巧；通过热线、在线等服务方式快速、准确地提解决方案，拥有10年的企业管理经验，具有良好的接受能力和学习能力，以及较强的解决问题的能力。有团结精神，能吃苦。 -->
                </div>
            </div>
            <div class="column-box">
                <div class="nav-title">期望职位</div>
                <div class="item">
                    <div class="want-job-tags">
                        <div class="tag">
                            <span v-if="detail.workType">{{detail.workType == "FULL_TIME" ? "全职" : "兼职"}}</span> 
                            <span v-if="!detail.workType">全职</span> 
                            | {{detail.expectedPosition}}
                            | {{detail.expectedSalaryMin}}-{{detail.expectedSalaryMax}}k
                        </div>
                    </div>
                </div>
            </div>
            <div class="column-box" v-if="detail.workExperienceVOs!=undefined && detail.workExperienceVOs.length>0">
                <div class="nav-title">工作经历</div>
                <div class="item">
                    <div class="experience-item" v-for="(item, index) in detail.workExperienceVOs" :key="index">
                        <div class="title">
                            <div class="job-name">
                                <span>{{item.company || '公司名称尚未填写'}}</span>
                                <span>{{item.position || '职位尚未填写' }}</span>
                            </div>
                            <div class="time">
                             <span v-if="item.startDate">{{item.startDate.substring(0,7)}}</span>    至 
                 
                              <span v-if="item.endDate != null && item.endDate != ''"> {{item.endDate.substring(0,7)}}</span>
                              <span v-else>至今</span>                               
                       

                            </div>
                        </div>
                        <div class="detail">
                            {{item.description}}
                        </div>
                    </div>
                    <!-- <div class="experience-item">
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
                    </div> -->
                </div>
            </div>
            <div class="column-box" v-if="detail.projectExperienceVOs!=undefined && detail.projectExperienceVOs.length>0">
                <div class="nav-title">项目经历</div>
                <div class="item">
                    <div class="experience-item" v-for="(item, index) in detail.projectExperienceVOs" :key="index">
                        <div class="title">
                            <div class="job-name">
                                <span>{{ item.projectName || '项目名称尚未填写' }}·{{item.role || '角色尚未填写' }}</span>
                            </div>
                            <div class="time">
                                <span v-if="item.startDate">{{item.startDate.substring(0,7)}} </span>至 
                             
                                    <span v-if="item.endDate != null && item.endDate != ''">{{item.endDate}}</span>
                                    <span v-else>至今</span>                                    
                               

                            </div>
                        </div>
                        <div class="detail">
                           {{ item.projectDescription }}
                        </div>
                    </div>
                    <!-- <div class="experience-item">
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
                    </div> -->
                </div>
            </div>
         
            <div class="column-box" v-if="detail.educationInfoVOs!=undefined && detail.educationInfoVOs.length>0">
                <div class="nav-title">教育经历</div>
                <div class="item">
                    <div class="education-item" v-for="(item, index) in detail.educationInfoVOs" :key="index">
                        <div class="education-item-top">
                            <img :src="item.universityLogoUrl" class="logo">
                            <div class="school-info">
                                <div class="school-info-top">
                                    <h3>{{item.university || '学校名称尚未填写'}}</h3>
                                    <span>
                                        <span v-if="item.enrollmentDate">{{item.enrollmentDate.substring(0,7)}}</span>
                                        至
                                        <span v-if="item.graduationDate">{{item.graduationDate.substring(0,7)}}</span></span>
                                </div>
                                <div class="school-info-bottom">
                                    <span class="item">{{item.major || '专业尚未填写' }}</span>
                                    <span class="item">{{item.educationLevel}}</span>
                                </div>
                            </div>
                        </div>
                        <div class="education-experience">
                            <h3>培训与核心经验</h3>
                            <span>{{item.campusExperience}}</span>
                        </div>
                    </div>
                </div>
            </div>
            <!-- <div class="column-box">
                <div class="nav-title">资格证书</div>
                <div class="item">
                    <div class="tags-box">
                        <div class="tag">软件设计师</div>
                        <div class="tag">NPDP产品经理</div>
                        <div class="tag">多媒体应用设计师</div>
                        <div class="tag">计算机辅助设计师</div>
                    </div>
                </div>
            </div>
            <div class="column-box">
                <div class="nav-title">我的作品</div>
                <div class="item">
                    <div class="img-ctx">
                        <ExpandBox_Shrink :img-list="imgList" :page-num="1"></ExpandBox_Shrink>
                        <span>作品分为两种类型，游戏u(多种风格的游戏界面，字体设计，图标绘制)和平面类(海报，H5，插画)</span>
                    </div>
                </div>
            </div> -->
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue';
import ExpandBox_Shrink from '@/components/ExpandBox_Shrink.vue';
import Img1 from '@/assets/images/作品图1.png'
import Img2 from '@/assets/images/作品图2.png'
import Img3 from '@/assets/images/作品图3.png'

const imgList = ref([Img1, Img2, Img3])
// const detail = ref({})
const { openDetailFn } = inject("openDetailFn")
// const res = openDetailFn()
// console.log("ress", res)
const props = defineProps({
    detail:{
        default: {}, type: Object
    }
})
console.log('detailsss', props.detail)


</script>

<style lang="scss" scoped>
.user-card {
    background: inherit;
    border-radius: 20px;

    .content {
        padding: 0 16px;
        padding-top: 100px;
        padding-bottom: 32px;
        display: flex;
        flex-direction: column;
        gap: 32px;

        .user-sub {
            display: flex;
            flex-direction: column;
            gap: 13px;

            .sub-top {
                display: flex;
                align-items: end;
                gap: 4px;

                h3 {
                    font-size: 30px;
                }

                span {
                    padding: 2px 10px;
                    font-size: 14px;
                    background: #f2f2f2;
                    border-radius: 8px;
                    margin-bottom: 6px;
                }
            }

            .info-tag-box {
                display: flex;
                gap: 24px;

                .item {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    font-size: 16px;

                    &::before {
                        content: '';
                        display: block;
                        width: 16px;
                        height: 16px;
                        background-size: 100% 100%;
                    }

                    &.gender::before {
                        background-image: url('@/assets/images/性别@2x.png');
                    }

                    &.exp::before {
                        background-image: url('@/assets/images/工作经验 icon@2x.png');
                    }

                    &.academic::before {
                        background-image: url('@/assets/images/学历 icon@2x.png');
                    }

                    &.status::before {
                        background-image: url('@/assets/images/当前状态@2x.png');
                    }
                }
            }

            .text {
                font-size: 16px;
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

                .want-job-tags {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;

                    .tag {
                        font-size: 16px;

                        span {
                            color: #666666;
                        }
                    }
                }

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

                .education-item {
                    display: flex;
                    flex-direction: column;
                    gap: 21px;

                    .education-item-top {
                        display: flex;
                        align-items: center;
                        gap: 7px;

                        img.logo {
                            height: 68px;
                            width: 68px;
                        }

                        .school-info {
                            display: flex;
                            flex-direction: column;
                            gap: 8px;

                            .school-info-top {
                                display: flex;
                                align-items: end;
                                gap: 16px;

                                h3 {
                                    font-size: 20px;
                                }

                                span {
                                    font-size: 16px;
                                    color: #666666;
                                    margin-bottom: 2px;
                                }
                            }

                            .school-info-bottom {
                                display: flex;
                                gap: 16px;

                                .item {
                                    color: #666666;
                                }
                            }
                        }
                    }

                    .education-experience {
                        display: flex;
                        flex-direction: column;
                        gap: 10px;

                        h3 {
                            font-size: 18px;
                        }
                    }
                }

                .tags-box {
                    display: flex;
                    align-items: center;
                    gap: 24px;

                    .tag {
                        padding: 4px 8px;
                        background: #e0e0e0;
                        border-radius: 4px;
                    }
                }

                .img-ctx {
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
            }
        }
    }
}
</style>