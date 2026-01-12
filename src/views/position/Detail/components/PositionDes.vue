<template>
    <div class="box-card" v-if="form">
        <div class="title">
            <div>
               <h3>职位介绍</h3> 
               <AdvantageTags class="tags" :tags="form.positionTagsArr"></AdvantageTags>
            </div>
            
            <!-- <div class="codeBox">
                <img class="code" src="@/assets/images/企业微信二维码.png">
                <p>免费咨询顾问<br>获取更多信息</p>
            </div> -->
        </div>
        
        <div class="description">
          
          <span v-if="form.description" v-html="formattedText(form.description)"></span><br />
            任职要求：<span v-if="form.requirement" v-html="formattedText(form.requirement)"></span><br /><br />
            薪资详情<br />
            薪资范围：<span v-if="form.salaryDown">{{ form.salaryDown }}</span>-
            <span v-if="form.salaryUp">{{ form.salaryUp }}</span>k
            <span v-if="form.salaryUnit">{{form.salaryUnit}}</span><br />
            学历要求：
            <span v-if="form.education=='HIGH_SCHOOL'">高中以下</span>  
            <span v-if="form.education=='JUNIOR_COLLEGE'">大专</span>  
            <span v-if="form.education=='BACHELOR'">本科</span>  
            <span v-if="form.education=='MASTER'">硕士</span>  
            <span v-if="form.education=='DOCTOR'">博士</span> <br />
            福利待遇：{{ form.benefits }}
        </div>
        <div class="sourceBox">
            <div class="user">
                <img class="pic" src="@/assets/images/头像7_1@2x.png">
                <div class="info">
                    <div class="top">
                        <h3>{{ form.hrName }}</h3>
                        <span class="time online">•&nbsp;在线</span>
                        <span>已实名</span>
                        <span>企业认证</span>
                    </div>
                    <div class="bottom" @click="gotoComp">
                       <span class="uselink">{{form.companyName}}</span>  · CEO
                    </div>
                </div>
            </div>
            <!-- <div class="get-code">
                <img class="code" src="@/assets/images/微信扫码 icon_1@2x.png">
                <span>扫码与老板随时沟通</span>
            </div> -->
        </div>
    </div>
</template>

<script setup>
import AdvantageTags from '@/components/AdvantageTags.vue';
import { getHrInfo } from '@/apis/hr'
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
 const form = defineModel()
// const tagsList = (form.positionTags).split(',')
//const tagsList = ref(['8-10年工作经验', '本科', '全职', '英语口语较好', '正常工作制', '五险一金', '周末双休'])

onMounted(() => {
  //  getHrInfos()
})

const formattedText = (text) => {
  if (!text) return ''
  return text.replace(/\n{2,}/g, '<br />')
}

// const getHrInfos = async() =>{
//     const res = await getHrInfo(form.userId)
//     console.log("hr详细信息", res)
// }

// 新窗口打开公司信息
const router = useRouter()
const gotoComp = () => {
    const route = router.resolve({ path: `/comany/${form.value.companyId}` });
    window.open(route.href, '_blank')
}
</script>

<style lang="scss" scoped>
.box-card {
    padding: 32px 0 10px 0;

    .title {
        padding: 0 32px;
        display: flex;
        justify-content: space-between;
        align-items: start;

        h3 {
            font-size: 24px;
        }

        .codeBox {
            display:flex;
            flex-direction: column;
            align-items: center;
            span {
                font-size: 16px;
                color: #666666;
            }

            img.code {
                width: 86px;
                height: 86px;
                vertical-align: middle;
                margin-right: 4px;
            }
        }
    }

    .tags {
       /* padding: 0 32px;*/
        margin-top: 16px;
    }

    .description {
        font-size: 16px;
        padding: 12px 32px;
        line-height: 28px;
    }

    .sourceBox {
        padding: 0 32px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 104px;
        border-top: 1px solid #e0e0e0;

        .user {
            height: 100%;
            display: flex;
            align-items: center;

            img.pic {
                width: 48px;
                height: 48px;
                margin-right: 8px;
            }

            .info {
                .top {
                    display: flex;
                    column-gap: 4px;

                    h3 {
                        font-size: 20px;
                    }

                    span {
                        border-radius: 8px;
                        display: inline-block;
                        font-size: 14px;
                        padding: 2px 10px;
                        background-color: #f2f2f2;
                    }
                    .online{
                        background-color: #ebfbee;
                        color: #2ed64d;
                    }
                }

                .bottom {
                    font-size: 14px;
                }
            }
        }

        .get-code {
            img.code {
                width: 14px;
                height: 14px;
                vertical-align: middle;
                margin-right: 5px;
            }

            span {
                font-size: 16px;
                color: #666;
            }
        }
    }
}
</style>