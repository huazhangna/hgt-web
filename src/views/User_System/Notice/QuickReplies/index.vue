<template>
    <div class="quick-replies-box">
        <div class="top-title">
            <h3>常用语</h3>
            <div class="btn" @click="add">
                <img src="@/assets/images/添加常用语  icon@2x.png" class="icon" />
                <span>添加常用语</span>
            </div>
        </div>
        <div class="quick-replies-list">
            <div class="item" v-for="(item, index) in messageList" :key="index">
                <span class="text">{{ item.phraseContent}}</span>
                <div class="btn-box" >
                    <div class="btn" @click="edit(item)">
                        <span>编辑</span>
                    </div>
                    <div class="btn" @click="del(item.id)">
                        <span>删除</span>
                    </div>
                </div>
            </div>
        </div>
        <PromptModel v-model="isOpen">
            <template #title>
                <h3 class="tip">{{isEdit==0?'添加常用语':"修改常用语"}}</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <div class="phone">
                        <!-- <div style="width:120px">手机号码：</div> -->
                        
                        <el-input placeholder="请输入常用语" v-model="phraseContent" /></div>
                        <div class="code">
                         
                        </div>
                    <div class="btnBox">
                        <div class="btn goldenBorder close" @click="cancel">
                            <span>取消</span>
                        </div>
                        <div class="btn suss" @click="submit">
                            <span>确认</span>
                        </div>
                    </div>
                </div>
            </template>
        </PromptModel>
        <PromptModel v-model="isOpen1">
            <template #title>
                <h3 class="tip">"确定要删除该条常用语吗？"</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <div class="phone" style="justify-content: flex-end;">
                    <div class="btnBox">
                        <div class="btn goldenBorder close" @click="cancel1">
                            <span>取消</span>
                        </div>
                        <div class="btn suss" @click="submit1">
                            <span>确认</span>
                        </div>
                    </div>
                </div>
                </div>
            </template>
        </PromptModel>
    </div>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue';
import { getGreetingList, saveGreetings, updateGreetings, delGreetings } from '@/apis/greeting';
import PromptModel from '@/components/PromptModel_white.vue'
const getAllNum = inject("getAllNum")
const messageList = ref([])
const isOpen = ref(false)
const isOpen1 = ref(false)
const phraseContent = ref('')
const isEdit = ref(0)
const itemm = ref({})
const idd = ref(0)
onMounted(()=>{
    getGreetingLists()
})
//列表
const getGreetingLists = async() => {
    const res = await getGreetingList()
    messageList.value = res.data
    console.log("问候语", res)
    if(getAllNum){
        const ress = await getAllNum(messageList.value.length)
        console.log("常用", ress)
    }

}
//新增
const add = () => {
    isEdit.value=0
    isOpen.value = true
}
//修改
const edit = (item) => {
    itemm.value = item
    phraseContent.value = item.phraseContent
    isEdit.value=1
    isOpen.value = true
}
//删除
const del = async(id) => {

    idd.value = id
    isOpen1.value = true
}
const submit1 = async() => {
    const res = await delGreetings(idd.value)
    ElMessage({
                message: res.message,
                type: 'success',
            })
            getGreetingLists()
            isOpen1.value = false
}
//取消
const cancel = () => {
    isOpen.value = false,
    phraseContent.value = ''
    
}
const cancel1 = () => {
    isOpen1.value = false
    
}
//确定
const submit = async() => {
    if(isEdit.value==0 && phraseContent.value != ''){
        const res = await saveGreetings(phraseContent.value)
        console.log("rres",res,res.message)
        ElMessage({
                message: res.message,
                type: 'success',
            })
            getGreetingLists()
            isOpen.value = false
    }
    
    if(isEdit.value==1 && phraseContent.value != ''){
        const res = await updateGreetings(itemm)
        console.log("rres",res,res.message)
        ElMessage({
                message: res.message,
                type: 'success',
            })
            getGreetingLists()
            isOpen.value = false
    }
    
    phraseContent.value = ''
}
// const messageList = ref([
//     '感谢机会，期待进一步沟通。',
//     '团队目前的核心挑战是什么？',
//     '贵司的发展理念与我职业规划高度契合。',
//     '这个岗位的短期核心KPI是什么？团队如何协作达成？',
//     '擅长跨部门协作，曾带领5人团队提前完成千万级目标',
//     '感谢您的时间，无论结果如何，都期待未来有机会合作。',
//     '希望深耕新能源领域，未来3年成为行业专家，与公司共同成长',
//     '基于市场调研和自身贡献，期望年薪100万，相信贵司有合理评估。'
// ])
</script>

<style lang="scss" scoped>
.quick-replies-box {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 27px;
    padding: 28px 32px;
    padding-right: 0;

    .top-title {
        margin-right: 32px;
        flex-shrink: 0;
        display: flex;
        justify-content: space-between;
        align-items: center;

        h3 {
            font-size: 24px;
            font-weight: 400;
        }

        .btn {
            display: flex;
            align-items: center;
            justify-content: center;
            background-image: var(--background-lightGolden3);
            padding: 8px 24px;
            border-radius: 4px;

            img.icon {
                width: 20px;
                height: 20px;
            }

            span {
                font-weight: 800;
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
                background-image: var(--background-golden);
                font-size: 14px;
            }
        }
    }

    .delbox {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding-top: 24px;
        .phone{
            font-size: 18px;
            display: flex;
            
            align-items: center;
            margin-bottom: 10px;
            width: 400px;
        }
    .btnBox {
        margin-top: 32px;
        display: flex;
        justify-content: end;
        align-items: center;
        gap: 16px;

        .btn {
            font-weight: 800;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 8px;
            width: 112px;
            height: 46px;

            &.close {
                background-color: #fff;

                span {
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }

            &.suss {
                background-image: var(--background-golden);
                color: #fff;
            }
        }
    }
}
    
    .quick-replies-list {
        flex-shrink: 0;
        padding-right: 32px;
        flex: 1;
        overflow: auto;
        display: flex;
        flex-direction: column;

        .item {
            flex-shrink: 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border: 1px solid #F2F2F2;
            border-bottom-color: transparent;
            height: 70px;
            padding: 0 16px;

            &:last-child {
                border-bottom-color: #F2F2F2;
            }

            &:hover {
                background-color: #fcfaf7;
            }

            span.text {
                font-size: 16px;
            }

            .btn-box {
                display: flex;
                gap: 16px;

                .btn {

                    padding: 8px 16px;
                    border-radius: 8px;

                    &:hover {
                        background-image: var(--background-lightGolden3);

                        span {
                            font-weight: 800;
                            color: transparent;
                            background-clip: text;
                            -webkit-background-clip: text;
                            background-image: var(--background-golden);
                        }
                    }

                    span {
                        font-size: 16px;
                    }
                }
            }
        }
    }
}
</style>