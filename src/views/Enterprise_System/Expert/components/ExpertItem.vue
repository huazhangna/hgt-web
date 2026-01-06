<template>
   
        <div v-for="(item, index) in searchPersonList" :key="index" class="expert-item-box" :style="{ 'margin-bottom': flag ? '20px' : '' }">
            <div class="top">
                <div class="content" >
                    <div class="avatar-box">
                        <img :src="item.avatar" alt="" class="avatar">
                        <span>{{item.expectedSalary}}</span>
                    </div>
                    <div class="sub-box">
                        <div class="sub-top">
                            <h3>{{item.name}}</h3>
                            <!-- <span>3分钟前在线</span> -->
                        </div>
                        <div class="sub-info">
                          <span v-if="item.workYears">
                            <span v-if="item.workYears=='LT_1_YEAR'">不足1年 |</span>
                            <span v-if="item.workYears=='ONE_TO_THREE'">1-3年 |</span>
                            <span v-if="item.workYears=='THREE_TO_FIVE'">3-5年 |</span>
                            <span v-if="item.workYears=='FIVE_TO_EIGHT'">5-8年 |</span>
                            <span v-if="item.workYears=='EIGHT_TO_TEN'">8-10年 |</span>
                            <span v-if="item.workYears=='GT_TEN'">10年以上 |</span>
                          </span> 
                            {{ item.highestEducation ? item.highestEducation : '学历暂无' }} |
                            <span v-if="item.jobStatusOptions=== 'immediately'">离职-随时到岗</span>
                            <span v-if="item.jobStatusOptions=== 'open_to_opportunities'">在职-考虑机会</span>
                            <span v-if="item.jobStatusOptions=== 'one_month'">在职-月内到岗</span>
                            <span v-if="item.jobStatusOptions=== 'not_looking'">在职-暂不考虑</span>
                            
                        </div>
                        <div class="sub-text">
                            {{ item.personalAdvantage }}
                            <!-- 有较强业务敏感度，能在接受完培训后掌握服务技巧；通过热线、在线等服务方式快速、准确地提在线等服务方式快速、准确地提在线等服务方式快速、准确地提... -->
                        </div>
                    </div>
                    <div class="want-box">
                        <div class="item">
                            <span class="sub">期望城市</span>
                            <span>{{item.expectedWorkCity}}</span>
                        </div>
                        <div class="item">
                            <span class="sub">期望职位</span>
                            <span>{{ item.expectedPosition }}</span>
                        </div>
                        <div class="item">
                            <span class="sub">毕业院校</span>
                            <span>{{item.university ? item.university : '毕业院校暂无'}}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="bottom">
                <div class="btn white" @click="$emit('getResume', item)">
                    <span>看简历</span>
                </div>
                <div class="btn gold" @click="handleRecordIntention(item)">
                    <span>预约人才</span>
                </div>
            </div>
        </div>
   
</template>

<script setup>
import { ElMessage } from 'element-plus'
import { recordTalentIntention } from '@/apis/expert'

const prop = defineProps([])
const emit = defineEmits(['getResume', 'getChat'])
const searchPersonList = defineModel()
const flag = defineModel('flag')

// 记录对人才的意向操作
const handleRecordIntention = async (item) => {
  try {
    // 检查必要字段
    if (!item.userId || !item.resumeId) {
      ElMessage.error('缺少必要信息，无法记录意向')
      return
    }

    // 调用后端接口记录意向
    const res = await recordTalentIntention(item.userId, item.resumeId, {
      intentionType: 'INTERESTED', // 预约人才默认为"感兴趣"
      remark: '预约人才'
    })
    
    console.log('rrr', res)
    if (res?.code == 200) {
      ElMessage.success('预约成功！顾问已收到您的需求，将尽快与您联系。')
    } else {
      // 显示后端返回的具体错误信息
     // ElMessage.error(res?.message || '预约失败，请稍后重试')
    }
  } catch (error) {
    console.error('记录意向操作失败:', error)
    
    // 提取错误信息，优先使用后端返回的具体错误信息
    let errorMessage = '预约失败，请稍后重试'
    
    // 优先从错误响应中提取错误信息
    if (error.response?.data?.message) {
      // 后端返回的具体错误信息（如："一周内已预约过该人才，请勿重复预约"）
      errorMessage = error.response.data.message
    } else if (error.message && error.message !== 'Request failed with status code 400') {
      // 如果错误对象本身有 message，且不是通用的 HTTP 错误信息，使用它
      errorMessage = error.message
    }
    
    // 显示错误信息
    // 注意：错误拦截器可能会显示错误信息，但为了确保用户能看到具体的错误信息，
    // 这里也显示一次。ElMessage 会在短时间内自动去重相同消息。
    ElMessage.error(errorMessage)
  }
}

</script>

<style lang="scss" scoped>
.expert-item-box {
    display: flex;
    flex-direction: column;
    height: 244px;
    background: #ffffff;
    border-radius: 20px;
  

    .top {
        padding: 32px;

        .content {
            display: flex;
            height: 100%;

            .avatar-box {
                flex-shrink: 0;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 4px;

                img.avatar {
                    height: 60px;
                    width: 60px;
                    border-radius: 50%;
                    overflow: hidden;
                }

                span {
                    font-size: 18px;
                    padding: 4px 12px;
                    background: #f2f2f2;
                    border-radius: 55px;
                }
            }

            .sub-box {
                flex: 2;
                flex-shrink: 0;
                display: flex;
                flex-direction: column;
                gap: 7px;
                margin-left: 13px;
                padding-right: 34px;
                border-right: 1px solid #f2f2f2;

                .sub-top {
                    flex-shrink: 0;
                    display: flex;
                    align-items: center;
                    gap: 4px;

                    h3 {
                        font-size: 24px;
                    }

                    span {
                        padding: 2px 10px;
                        font-size: 14px;
                        background-color: #f2f2f2;
                        border-radius: 8px;
                    }
                }

                .sub-info {
                    flex-shrink: 0;
                    font-size: 16px;
                    margin-bottom: 7px;
                }

                .sub-text {
                    flex: 1;
                    flex-shrink: 0;
                    font-size: 16px;
                    display: -webkit-box;
                    line-clamp: 2;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
            }

            .want-box {
                padding: 8px 0;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                flex: 1.3;
                flex-shrink: 0;
                padding-left: 33px;
                font-size: 16px;

                .item {
                    display: flex;
                    align-items: center;
                    gap: 16px;

                    span.sub {
                        color: #494949;
                    }
                }
            }
        }
    }

    .bottom {
        flex: 1;
        flex-shrink: 0;
        border-top: 1px solid #f2f2f2;
        padding: 0 32px;
        display: flex;
        align-items: center;
        justify-content: end;
        gap: 24px;

        .btn {
            font-size: 14px;
            padding: 8px 32px;
            border-radius: 8px;

            
            &:active, &:hover{
                box-shadow: 4px 2px 3px 2px rgba(126, 126, 126, 0.171);
               
            }
            
            &.white {
                z-index: 1;
                position: relative;
                background-image: var(--background-lightGolden);

                &::before {
                    content: '';
                    position: absolute;
                    z-index: -1;
                    top: -0.5px;
                    left: -0.5px;
                    right: -0.5px;
                    bottom: -0.5px;
                    background: linear-gradient(90deg, #b58542, #dfbd81);
                    border-radius: 8px;
                    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    mask-composite: exclude;
                    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    padding: 1px;
                }

                span {
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }

            &.gold {
                background-image: var(--background-golden);

                span {
                    color: #fff;
                }
            }
        }
    }
}
</style>