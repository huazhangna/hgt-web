<template>
    <div class="enterprise-content-box">
        <div class="controlBar">
            <div class="addBtn" @click="$router.push('/compsystem/position/create')">
                <span>发布职位</span>
            </div>
            <div class="search-box">
                <SelectBar :select-list="select_allJobList" v-model="selectQuery.type" :background="'#fff'"></SelectBar>
                <div class="serachBar">
                    <div class="search-content">
                        <img src="@/assets/images/搜索icon@2x.png" alt="" class="searchIcon">
                        <input type="text" v-model="query.keyword" placeholder="搜索职位">
                    </div>
                    <div class="search-btn" @click="getPositionListData">
                        搜索
                    </div>
                </div>
            </div>
        </div>
        <div class="tagsBox">
            <p :class="{ tag: true, select: item.value == selectQuery.type }" v-for="(item, index) in allJobList"
                :key="index" @click="selectQuery.type = item.value">
                <span>{{ item.label }}</span>
            </p>
        </div>
        <div class="positionList-box">
            <StatusItem v-for="(item, index) in filterStatisList" :key="index" :positionItem="item" @open="open"
                @open-edit="openEdit(item.id)" @open-detail="openDetail(item.id)" @start-del="startDel(item.id)"></StatusItem>
        </div>
        
                 <div class="page">

                    <el-pagination
                       
                        background
                        layout="prev, pager, next, total"
                        v-model:current-page="query.page"
                        :page-size="query.size"
                        :total="query.count"
                        :disabled="isLoading"
                        @current-change="handlePageChange"
                        class="mt-4"
                    />                    
                </div>
    </div>
    <div>
        <PromptModel v-model="openPrompt">
            <template #title>
                <h3 class="tip">温馨提示</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <span class="msg">删除职位信息后不可恢复，确认删除吗？</span>
                    <div class="btnBox">
                        <div class="btn goldenBorder close" @click="opePrompt = false">
                            <span>取消</span>
                        </div>
                        <div class="btn suss" @click="delItem">
                            <span>确认</span>
                        </div>
                    </div>
                </div>
            </template>
        </PromptModel>       
    </div>

    <el-drawer size="75%" class="roundedDrawer" v-model="drawerModel" :before-close="handleDrawerClose">
        <template #title>
            <div class="drawerTitle" v-if="drawerType == 'edit'">编辑</div>
            <div class="drawerTitle" v-if="drawerType == 'detail'">预览</div>
        </template>
        <template #default>
            <EditItem :every-id="currentId1" @form="forms" :visible="drawerModel" v-if="drawerType == 'edit'" />
            <DetailItem :every-id="currentId" :visible="drawerModel" v-if="drawerType == 'detail'"  />
        </template>
    </el-drawer>
</template>

<script setup>
import SelectBar from '@/components/SelectBar.vue';
import { computed, ref, onMounted, provide, watch } from 'vue';
import StatusItem from './components/StatusItem.vue';
import PromptModel from '@/components/PromptModel_white.vue';
import { ElMessage } from 'element-plus';
import EditItem from './components/EditItem.vue';
import DetailItem from './components/DetailItem.vue';
import { getEnterprisePositionListAPI, updEnterprisePositionItemAPI, delEnterprisePositionItemAPI } from '@/apis/enterprisePosition';
import { getWorkCitiesAPI } from '@/apis/common';
import { openPositionItemAPI } from '@/apis/position';
const cityList = ref([])
const currentId = ref(null);
const currentId1 = ref(null);
const allJobList = ref([
    { label: '全部职位', value: -1 },
    { label: '开放中', value: 1 },
    // { label: '待开放', value: 0 },
    // { label: '审核失败', value: 2 },
    { label: '已关闭', value: 4 }
])
const select_allJobList = computed(() => {
    return [{ label: '全部职位类型', value: '', disabled: true }, ...allJobList.value]
})

// 查询参数
const selectQuery = ref({
    type: -1,
    job: ''
})

// 职位列表
const query = ref({
    keyword: '',
    city: '',
    urban: '',
    salaryUp: '',
    salaryDown: '',
    experience: '',
    education: '',
    type: '',
    industry: '',
    page: 1,
    count: 0,
    size: 10
})


onMounted(() => {
    getPositionListData()
    getCityListData()
})
const getCityListData = async() =>  {
    cityList.value = await getWorkCitiesAPI()
    console.log("cityList", cityList)
}
provide("cityList", cityList)
const drawerModel = ref(false)
const drawerType = ref('')
// 打开编辑页&详情页
const openEdit = (id) => {
    console.log(id)
    currentId1.value = id;
    drawerType.value = 'edit'
    drawerModel.value = true
}
// 打开详情页
const openDetail = (id) => {
    console.log(id)
    currentId.value = id;
    drawerType.value = 'detail'
    drawerModel.value = true
}
// 关闭抽屉
const handleDrawerClose = () => {
    console.log("关闭")
  drawerModel.value = false;
  // 清空ID，避免下次打开时保留旧值
   currentId.value = 0;
};
//修改职位信息
const forms = (e)=>{
    console.log('修改', e)
    updEnterprisePositionItemAPI(e).then((res) => {
        ElMessage({
            message: res.message,
            type: 'success',
        })
        getPositionListData()
        drawerModel.value = false;
        console.log("发布", res)
    }).catch((err) => {

    })
}
// 弹出删除提示框
const openPrompt = ref(false)
const currentDel_id = ref(null) // 记录当前待删除 id
const startDel = (id) => {
    console.log("startDel", id)
    currentDel_id.value = id
    openPrompt.value = true
    console.log("删", openPrompt)
}
// 确认删除
const delItem = () => {
    openPrompt.value = false
    // ElMessage({
    //     message: '删除成功',
    //     type: 'success',
    //     plain: true,
    // })
    delEnterprisePositionItemAPI(currentDel_id.value).then((res)=>{
        getPositionListData()
        console.log("删除111：", res)
            ElMessage({
                message: res.message,
                type: 'success',
                plain: true,
            })
    }).catch((err)=>{
        
    })
    console.log("currentDel_id:", currentDel_id.value)
}

// 模拟职位数据 假设状态 status  0=待开放 1=开放 2=审核失败 3=已关闭 4=已失效
const positionStatusList = ref([])
//     {
//         title: '教育客服经理',
//         sub: '全职 | 西安 | 8-10年 | 本科 | 8-13K',
//         seeMe: 66,
//         dialog: 29,
//         wait: 3,
//         status: 1
//     },
//     {
//         title: 'AI人工智能工程师',
//         sub: '兼职 | 西安 | 8-10年 | 大专 | 2K/天',
//         seeMe: 32,
//         dialog: 18,
//         wait: 1,
//         status: 0
//     },
//     {
//         title: '前端开发工程师',
//         sub: '全职 | 西安 | 8-10年 | 本科 | 8-13K',
//         seeMe: 112,
//         dialog: 48,
//         wait: 15,
//         status: 2
//     },
//     {
//         title: 'JAVA开发工程师',
//         sub: '全职 | 西安 | 10-15年 | 本科 | 20-30K',
//         seeMe: 205,
//         dialog: 92,
//         wait: 31,
//         status: 4
//     },
//     {
//         title: '后期制作助理',
//         sub: '兼职 | 西安 | 10-15年 | 大专 | 20-30K',
//         seeMe: 112,
//         dialog: 48,
//         wait: 15,
//         status: 3
//     },
// ])

// 获取职位信息列表
const getPositionListData = () => {
    console.log("query", query)
    if(query){
        getEnterprisePositionListAPI(query.value).then((res) => {
            console.log("职位列表", res)
            positionStatusList.value = res.data.records
            query.value.count = res.data.total
        //   select_index.value = positionList.value[0]?.id || -1
        })
    }

}

const handlePageChange = (newPage) => {
  query.value.page = newPage; // 可选：v-model已同步，这里写更直观
  getPositionListData(); // 关键：重新请求当前页数据
};

// 过滤状态的数据
const filterStatisList = computed(() => {
    if (selectQuery.value.type === -1) return positionStatusList.value
    return positionStatusList.value.filter((item) => item.status == selectQuery.value.type)
})

//打开关闭
const open = async(e) =>{
    e.status == 1 ? e.status = 4 : e.status = 1
    const res = await openPositionItemAPI(e)
    console.log("打开关闭", res, e)
}
</script>

<style lang="scss" scoped>
.roundedDrawer {
    .drawerTitle {
        font-size: 24px;
        font-weight: 800;
        padding: 17px 32px;
        border-bottom: 1px solid #ccc;
    }
}

.tip {
    font-size: 24px;
}

.delbox {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-top: 24px;

    span.msg {
        font-size: 18px;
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

.enterprise-content-box {
    margin: 32px 40px;

    .controlBar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 40px;

        .addBtn {
            display: flex;
            justify-content: center;
            align-items: center;
            color: #fff;
            font-size: 14px;
            width: 132px;
            height: 40px;
            border-radius: 4px;
            background-image: var(--background-golden);

            &::before {
                content: '+';
                font-size: 18px;
                margin: 0 4px 2px 0;
            }
        }

        .search-box {
            display: flex;
            align-items: center;
            height: 100%;
            gap: 24px;

            .serachBar {
                display: flex;
                align-items: center;
                width: 300px;
                height: 100%;
                background-color: #fff;
                border-radius: 8px;
                overflow: hidden;

                .search-content {
                    height: 100%;
                    position: relative;

                    img.searchIcon {
                        position: absolute;
                        top: 50%;
                        left: 24px;
                        transform: translateY(-50%);
                        width: 16px;
                        height: 16px;
                    }

                    input[type="text"] {
                        width: calc(100% - 48px);
                        height: 100%;
                        font-size: 16px;
                        padding: 0 0 0 48px;
                        border: none;
                        outline: none;
                        background-color: transparent;
                    }
                }

                .search-btn {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 102px;
                    height: 100%;
                    background: #e0e0e0;
                }
            }
        }
    }

    .tagsBox {
        margin-top: 32px;
        display: flex;
        gap: 8px;

        .tag {
            padding: 8px 16px;
            background: #ffffff;
            border-radius: 8px;

            span {
                font-size: 16px;
            }

            &.select {
                background: var(--background-lightGolden2);

                span {
                    font-weight: 800;
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }
        }
    }

    .positionList-box {
        display: flex;
        margin-top: 16px;
        flex-direction: column;
        gap: 16px;
    }
}
</style>