<template>
    <div class="base-expert-box">
        <div class="search-box" :class="{'active': flag ==true}">
            <!-- <div class="address-select">
                <SelectBox :options="cityList" placeholder="选择地址"></SelectBox>
            </div> -->
            <div class="search-bar" v-if="flag==undefined">
                <div class="left">
                    <!-- <div class="select-job">
                        <SelectBox :options="jobList" placeholder="选择职位"></SelectBox>
                    </div> -->
                    <input class="select-ctx" @keyup.enter = "searchExpert" v-model="keyword" type="text" placeholder="搜索技能、职位...">
                </div>
                <div class="btn" @click="searchExpert">搜索</div>
            </div>
        </div>
        <!-- <div class="expert-list-box">
            <div class="left">
                <div class="list-top-select">
                    <SelectItem placeholder="选择区" :options="addressList"></SelectItem>
                    <SelectItem placeholder="学历" :options="addressList"></SelectItem>
                    <SelectItem placeholder="院校类别" :options="addressList"></SelectItem>
                    <SelectItem placeholder="经验" :options="addressList"></SelectItem>
                    <SelectItem placeholder="性别" :options="addressList"></SelectItem>
                    <SelectItem placeholder="求职状态" :options="addressList"></SelectItem>
                    <SelectItem placeholder="专业" :options="addressList"></SelectItem>
                    <div class="item">
                        更多
                        <img src="@/assets/images/筛选条件@2x.png" />
                    </div>
                </div>
            </div>
            <div class="right">
                清空
            </div>
        </div> -->
        <div v-if="flag==true" class="expert-list-content1">
            <ExpertItem v-model:flag="flag" v-model="searchPersonList" @getResume="openDetailFn($event)" @getChat="handleChat($event)"></ExpertItem>
            
        </div>
        <div v-else class="expert-list-content">
            <ExpertItem v-model="searchPersonList" @getResume="openDetailFn($event)" @getChat="handleChat($event)"></ExpertItem>
            
        </div>
    </div>
    <DetailDrawer :detail = "detail" v-model="openDrawer"></DetailDrawer>
</template>

<script setup>
import { ref, provide, onMounted, inject } from 'vue';
import SelectBox from './components/SelectBox.vue';
import SelectItem from './components/SelectItem.vue';
import ExpertItem from './components/ExpertItem.vue';
import DetailDrawer from './components/DetailDrawer.vue';
import { useUserStore } from '@/stores/user';
const flag = defineModel()

// 注入全局聊天对象
const chat = inject('chat')

// 获取当前用户信息
const userStore = useUserStore()
import { getSearchDetail, getQuickSearch } from '@/apis/expert';
import { getSearch } from '@/apis/expert';
const searchPersonList = ref([])
const detail = ref({})
const keyword = ref('')
const emit = defineEmits(['detail']);
const openDrawer = ref(false)

onMounted(()=>{
    getSearchPerson()
})

//搜索
const searchExpert = async() => {
    const res = await getQuickSearch(keyword.value)
    console.log("搜索结果", res)
    searchPersonList.value = res.data.records
    
}

const getSearchPerson = async() =>{
    const res = await getSearch()
    searchPersonList.value = res.data.records
    
}

const openDetailFn = async(item)=>{
    
    openDrawer.value = true
    const res = await getSearchDetail(item.userId, item.resumeId)
   detail.value = res.data
   console.log("搜索牛人", detail)
   if(detail.value.educationInfoVOs!=undefined && detail.value.educationInfoVOs.length>0){
    for(let i = 0; i < detail.value.educationInfoVOs.length; i++){
        detail.value.educationInfoVOs[i].enrollmentDate ? detail.value.educationInfoVOs[i].enrollmentDate = detail.value.educationInfoVOs[i].enrollmentDate.substring(0,10):''
        detail.value.educationInfoVOs[i].graduationDate ? detail.value.educationInfoVOs[i].graduationDate = detail.value.educationInfoVOs[i].graduationDate.substring(0,10):''
    }
   }
    emit('detail', detail)
}
provide("openDetailFn", openDetailFn)

// 处理发消息
const handleChat = (targetUserId) => {
    ElMessage.success('预约成功！顾问已收到您的需求，将尽快与您联系。');
    console.log('点击发消息，对方用户ID:', targetUserId)
    
    // 获取当前用户ID
    const currentUserId = userStore.userInfo?.id || userStore.userInfo?.userId
    
    if (!currentUserId) {
        console.error('无法获取当前用户ID')
        return
    }
    
    console.log('当前用户ID:', currentUserId, '对方用户ID:', targetUserId)
    
    if (chat && chat.chatWithUser) {
        // 传递两个用户ID参数
        // 注意：需要确认 chatWithUser 方法是否支持传递两个参数
        // 如果不支持，可能需要修改全局聊天对象的实现
        chat.chatWithUser(targetUserId, {
            userId1: currentUserId,
            userId2: targetUserId
        })
    } else {
        console.error('聊天功能未初始化')
    }
}
const cityList = ref([
    { label: '全国', value: '' },
    { label: '西安', value: '西安' }
])
const jobList = ref([
    { label: '不限职位', value: '' },
    { label: '客服经理', value: '客服经理' }
])
const addressList = ref([
    { label: '不限', value: '' },
    { label: '雁塔区', value: '雁塔区' }
])
</script>

<style lang="scss" scoped>
.base-expert-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    .active{
        background-color: #f5f6fa !important;
        height:0 !important;
    }
    .search-box {
        flex-shrink: 0;
        display: flex;
        align-items: center;
        background-color: #fff;
        height: 104px;
        gap: 16px;
        padding: 0 40px;

        .search-bar {
            display: flex;
            width: 674px;
            height: 56px;
            background: #f2f2f2;
            border-radius: 8px;

            .left {
                flex: 1;
                flex-shrink: 0;
                display: flex;
                align-items: center;

                .select-job {
                    display: flex;
                    justify-content: center;
                    width: 146px;
                }

                .select-ctx {
                    flex: 1;
                    font-size: 18px;
                    margin-right: 10px;
                    padding-left: 24px;
                    box-sizing: border-box;
                    outline: none;
                    border: none;
                    background: inherit;
                    border-left: 1px solid #9b9b9b;
                }
            }

            .btn {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 218px;
                font-size: 20px;
                border-radius: 0 8px 8px 0;
                background-image: var(--background-golden);
            }
        }
    }

    .expert-list-box {
        display: flex;
        justify-content: space-between;
        padding: 24px 40px;

        .left {
            display: flex;
            flex-direction: column;
            gap: 24px;


            .list-top-select {
                display: flex;
                gap: 24px;

                .item {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    padding: 8px;
                    background: #ffffff;
                    border-radius: 8px;

                    img {
                        width: 22px;
                        height: 22px;
                    }
                }
            }
        }

        .right {
            font-size: 18px;
        }
    }

    .expert-list-content {
        margin-top: 24px;
        flex: 1;
        flex-shrink: 0;
        overflow: auto;
        padding: 0 40px;
       display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 24px;
    }
    .expert-list-content1 {
        margin-top: 24px;
        flex: 1;
        flex-shrink: 0;
        overflow: auto;
        padding: 0 40px;

        gap: 24px;
    }
}
</style>