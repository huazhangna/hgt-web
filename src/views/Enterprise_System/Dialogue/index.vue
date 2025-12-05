<template>
    <div class="record-box">
        <div class="content">
            <div class="box-card">
                <table class="record-content">
                    <thead>
                        <tr>
                            <th>
                                <div class="item">
                                    <input type="checkbox">
                                </div>
                            </th>
                            <th>姓名</th>
                            <th>基本信息</th>
                            <th>最近工作经历</th>
                            <!-- <th>联系方式</th>
                            <th>附件简历</th> -->
                            <th>操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(item, index) in recordLsit" :key="index">
                            <td>
                                <div class="item">
                                    <input type="checkbox">
                                </div>
                            </td>
                            <td>
                                <div class="item">
                                    <div class="pic">
                                        <img :src="item.avatar">
                                        <span class="gender"
                                            :class="{ man: item.sex == 'MALE', woman: item.sex == 'FEMALE' }"></span>
                                    </div>
                                    <span>{{ item.nickname }}</span>
                                    <span class="salary">{{ item.expectedSalary }}</span>
                                </div>
                            </td>
                            <td>
                                <div class="item">
                                   <span v-if="item.workYearsDescription"> {{ item.workYearsDescription }}&nbsp;|&nbsp;</span>
                                   <span v-if="item.educationLevelDescription"> {{ item.educationLevelDescription }}&nbsp;|&nbsp;</span>
                                   <!-- <span v-if="item.jobStatusDescription"> {{ item.jobStatusDescription }}</span> -->
                                   <span v-if="item.jobStatusDescription && item.jobStatusDescription === 'immediately'">离职-随时到岗</span>
                                   <span v-else-if="item.jobStatusDescription && item.jobStatusDescription === 'open_to_opportunities'">在职-考虑机会</span>
                                   <span v-else-if="item.jobStatusDescription && item.jobStatusDescription === 'one_month'">在职-月内到岗</span>
                                   <span v-else-if="item.jobStatusDescription && item.jobStatusDescription === 'not_looking'">在职-暂不考虑</span>  
                                   <span v-else>求职中</span>
                                </div>
                            </td>
                            <td>
                                <div class="item">{{ item.exp }}</div>
                            </td>
                            <!-- <td>
                                <div class="item iconBox">
                                    <div class="icon phone" :class="{ exist: false }"></div>
                                    <div class="icon wechat" :class="{ exist: false }"></div>
                                </div>
                            </td>
                            <td>
                                <div class="item iconBox">
                                    <div class="icon resume" :class="{ exist: false }"></div>
                                </div>
                            </td> -->
                            <td>
                                <div class="item operation">
                                    <span class="uselink" @click="goonChat(item)">继续沟通</span>
                                    <!-- <span class="uselink">约面试</span>
                                    <span class="uselink">看简历</span> -->
                                    <el-dropdown @command="(command) => handleCommand(command, item)">
                                        <span class="uselink more-btn">···</span>
                                        <template #dropdown>
                                            <el-dropdown-menu>
                                                <el-dropdown-item command="delete">删除</el-dropdown-item>
                                            </el-dropdown-menu>
                                        </template>
                                    </el-dropdown>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <!-- 分页组件 -->
            <div class="pagination-box" v-if="pageInfo.total > 0">
                <el-pagination
                    v-model:current-page="pageInfo.page"
                    v-model:page-size="pageInfo.size"
                    :page-sizes="[10, 20, 50, 100]"
                    :total="pageInfo.total"
                    layout="total, sizes, prev, pager, next, jumper"
                    @size-change="getConversList"
                    @current-change="getConversList"
                />
            </div>
        </div>
    </div>
</template>

<script setup>
import SelectBar from '@/components/SelectBar.vue';
import { onMounted, reactive, ref, inject } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { chatAPI } from '@/apis/chat';
import { ElMessage, ElMessageBox } from 'element-plus';
import Avatar1 from '@/assets/images/头像@2x.png'
import Avatar2 from '@/assets/images/头像2@2x.png'
import Avatar3 from '@/assets/images/头像3@2x.png'
import Avatar4 from '@/assets/images/头像4@2x.png'

const userStore = useUserStore()
const globalChat = inject('chat');
const { getConversationsList, chatWithHr } = globalChat;
const recordLsit = ref([]) 

// 分页参数
const pageInfo = reactive({
    page: 1,
    size: 10,
    total: 0
})

const getConversList = async() => {
   const rees = await chatAPI.getConversationsList(pageInfo.page, pageInfo.size)
   recordLsit.value = rees.data.records
   pageInfo.total = rees.data.total || 0
   
   // 处理数据，组装基本信息和工作经历
   for(let i=0; i<recordLsit.value.length; i++){
    const item = recordLsit.value[i]
    
    // 基本信息：工作年限 | 学历 | 求职状态
    const infoParts = []
    if(item.workYearsDescription) infoParts.push(item.workYearsDescription)
    if(item.educationLevelDescription) infoParts.push(item.educationLevelDescription)
    if(item.jobStatusDescription) infoParts.push(item.jobStatusDescription)
    item.info = infoParts.join(' | ')
    
    // 最近工作经历：职位 + 公司
    const expParts = []
    if(item.position) expParts.push(item.position)
    if(item.company) expParts.push(item.company)
    item.exp = expParts.join('   ')
   }
   console.log("会话列表数据:", rees)
}
onMounted(()=>{
    getConversList()
})
const goonChat = async(item) => {
    console.log("继续沟通", item)
    try {
        await chatWithHr(item.userId);
    } catch (error) {
        console.error('发起聊天失败：', error);
        ElMessage.error('聊天会话创建失败，请稍后重试');
    }
}

// 处理下拉菜单命令
const handleCommand = async (command, item) => {
    console.log('========================================');
    console.log('🗑️ [企业端-操作] 下拉菜单命令:', command);
    console.log('🗑️ [企业端-操作] 操作对象:', item);
    
    if (command === 'delete') {
        await handleDelete(item);
    }
};

// 删除会话
const handleDelete = async (item) => {
    console.log('🗑️ [企业端-删除] 准备删除会话');
    console.log('🗑️ [企业端-删除] applicationId:', item.applicationId);
    console.log('🗑️ [企业端-删除] 求职者:', item.nickname);
    
    if (!item.applicationId) {
        ElMessage.error('无法删除：缺少申请ID');
        console.error('🗑️ [企业端-删除] applicationId不存在');
        return;
    }
    
    try {
        // 确认删除
        await ElMessageBox.confirm(
            `确定要删除与"${item.nickname}"的沟通记录吗？`,
            '删除确认',
            {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }
        );
        
        console.log('🗑️ [企业端-删除] 用户确认删除');
        console.log('🗑️ [企业端-删除] 调用删除接口');
        
        // 调用删除接口
        const res = await chatAPI.deleteConversationByApplication(item.applicationId);
        
        console.log('🗑️ [企业端-删除] 删除成功:', res);
        ElMessage.success('删除成功');
        
        // 刷新列表
        console.log('🗑️ [企业端-删除] 刷新列表');
        await getConversList();
        
        console.log('========================================');
        
    } catch (error) {
        if (error === 'cancel') {
            console.log('🗑️ [企业端-删除] 用户取消删除');
            return;
        }
        
        console.error('🗑️ [企业端-删除] 删除失败:', error);
        console.error('🗑️ [企业端-删除] 错误详情:', error.response?.data);
        ElMessage.error('删除失败：' + (error.response?.data?.message || error.message || '未知错误'));
        console.log('========================================');
    }
};
const academicList = ref([
    { label: '学历', value: '', disabled: true },
    { label: '不限', value: '' },
    { label: '初中', value: '初中' },
    { label: '高中', value: '高中' },
    { label: '本科', value: '本科' },
    { label: '大专', value: '大专' }
])
const expList = ref([
    { label: '工作经验', value: '', disabled: true },
    { label: '不限', value: '' },
    { label: '1年', value: '1年' },
    { label: '2年', value: '2年' },
    { label: '3年', value: '3年' },
    { label: '4年以上', value: '4年以上' }
])
const jobHuntingList = ref([
    { label: '工作经验', value: '', disabled: true },
    { label: '不限', value: '' },
    { label: '离职', value: '离职' },
    { label: '就职', value: '就职' }
])
const route = useRoute()

// 请求参数
const query = reactive({
    type: route.query.qt || 'seeme',
    academic: '',
    exp: '',
    jobHunting: ''
})

const resetQuery = () => {
    Object.keys(query).forEach((item) => {
        query[item] = ''
    })
}

// 新窗口打开 职位详情页
const router = useRouter()
const gotoJobDetail = () => {
    const _route = router.resolve({ path: `/position/detail/${route.params.id}` })
    window.open(_route.href, '_blank')
}

// 模拟请求数据
// const recordLsit = ref([
//     {
//         pic: Avatar1,
//         name: '钱小多',
//         salary: '8-12K',
//         info: '10年以上 |  大专 | 离职-随时到岗',
//         exp: '产品经理   西安迅程园林绿化',
//         gender: '男'
//     },
//     {
//         pic: Avatar2,
//         name: '李二妮',
//         salary: '8-12K',
//         info: '10年以上 |  大专 | 离职-随时到岗',
//         exp: '大客户经理   西安亿鑫汇硕科技',
//         gender: '女'
//     },
//     {
//         pic: Avatar3,
//         name: '赵飞翔',
//         salary: '8-12K',
//         info: '10年以上 |  大专 | 离职-随时到岗',
//         exp: '前端工程师   西安迅程园林绿化',
//         gender: '男'
//     },
//     {
//         pic: Avatar4,
//         name: '周晓明',
//         salary: '9-15K',
//         info: '10年以上 |  大专 | 离职-随时到岗',
//         exp: '大客户经理   西安亿鑫汇硕科技',
//         gender: '男'
//     },
//     {
//         pic: Avatar1,
//         name: '钱小多',
//         salary: '8-12K',
//         info: '10年以上 |  大专 | 离职-随时到岗',
//         exp: '产品经理   西安迅程园林绿化',
//         gender: '男'
//     },
//     {
//         pic: Avatar2,
//         name: '李二妮',
//         salary: '8-12K',
//         info: '10年以上 |  大专 | 离职-随时到岗',
//         exp: '大客户经理   西安亿鑫汇硕科技',
//         gender: '女'
//     },
//     {
//         pic: Avatar3,
//         name: '赵飞翔',
//         salary: '8-12K',
//         info: '10年以上 |  大专 | 离职-随时到岗',
//         exp: '前端工程师   西安迅程园林绿化',
//         gender: '男'
//     },
//     {
//         pic: Avatar4,
//         name: '周晓明',
//         salary: '9-15K',
//         info: '10年以上 |  大专 | 离职-随时到岗',
//         exp: '大客户经理   西安亿鑫汇硕科技',
//         gender: '男'
//     }
// ])
</script>

<style lang="scss" scoped>
.record-box {
    .title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 40px;
        height: 92px;
        background-color: #fff;

        .info {
            display: flex;
            align-items: end;
            gap: 16px;

            h3 {
                font-size: 20px;
            }

            span {
                font-size: 16px;
                color: #666666;
            }
        }

        .btn {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 106px;
            height: 36px;
            border: 1px solid #e0e0e0;
            background-image: var(--background-lightGolden2);
            border-radius: 4px;

            span {
                font-size: 14px;
                font-weight: 800;
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
                background-image: var(--background-golden);
            }
        }
    }

    .content {
        padding: 24px 42px;

        .navBar {
            display: flex;
            justify-content: space-between;
            align-items: center;

            .type-box {
                display: flex;
                align-items: center;
                gap: 8px;

                .item {
                    padding: 8px 16px;
                    background-color: #fff;
                    font-size: 16px;
                    border-radius: 8px;

                    &.select {
                        background-image: var(--background-golden);
                        color: #fff;
                    }
                }
            }

            .filter-box {
                display: flex;
                align-items: center;
                gap: 24px;

                .item {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: 8px;
                    font-size: 18px;
                    background: #f4f4f4;
                    border-radius: 8px;

                    img {
                        width: 18px;
                        height: 18px;
                    }
                }
            }
        }

        .box-card {
            margin: 24px 0;
        }

        .pagination-box {
            display: flex;
            justify-content: center;
            margin-top: 24px;
            padding: 20px 0;
        }
    }

    .box-card {
        padding: 0;

        table.record-content {
            font-size: 16px;
            width: 100%;
            border-collapse: collapse;

            th:first-child,
            td:first-child {
                width: 80px;

                &>div.item {
                    justify-content: end;
                }
            }

            th {
                border-radius: 20px 20px 0 0;
                background: #fafafa;
                text-align: center;
                height: 41px;
            }


            td {
                height: 90px;
            }

            td>div.item,
            th>div.item {
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100%;

                &.iconBox {
                    gap: 11px;
                }

                &.operation {
                    gap: 24px;
                    
                    .more-btn {
                        cursor: pointer;
                        font-size: 20px;
                        font-weight: bold;
                        
                        &:hover {
                            color: #b58542;
                        }
                    }
                }

                .salary {
                    margin-left: 4px;
                    padding: 4px 12px;
                    background: #f2f2f2;
                    border-radius: 55px;
                    font-size: 18px;
                    color: #FF5F57;
                    font-weight: 800;
                }

                .icon {
                    position: relative;
                    width: 36px;
                    height: 36px;
                    background: #f2f2f2;
                    border-radius: 36px;
                    overflow: hidden;

                    &::before {
                        position: absolute;
                        display: flex;
                        width: 100%;
                        height: 100%;
                        content: '';
                        background-size: 100% 100%;
                    }

                    &.phone::before {
                        background-image: url('@/assets/images/未获取电话 icon@2x.png');
                    }

                    &.wechat::before {
                        background-image: url('@/assets/images/未获取微信 icon@2x.png');
                    }

                    &.resume::before {
                        background-image: url('@/assets/images/未获取简历 icon@2x.png');
                    }

                    &.exist {
                        &.phone::before {
                            background-image: url('@/assets/images/已获取电话 icon@2x.png');
                        }

                        &.wechat::before {
                            background-image: url('@/assets/images/已获取微信 icon@2x.png');
                        }

                        &.resume::before {
                            background-image: url('@/assets/images/已获取简历 icon@2x.png');
                        }
                    }
                }

                .pic {
                    position: relative;
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    margin-right: 8px;

                    span {
                        position: absolute;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        top: -10px;
                        right: -10px;
                        width: 20px;
                        height: 20px;
                        border-radius: 50%;
                        font-size: 14px;
                        color: #fff;
                        font-weight: 800;

                        &.man {
                            background-color: #00c0e8;

                            &::before {
                                content: '♂';
                            }
                        }

                        &.woman {
                            background-color: #f999be;

                            &::before {
                                content: '♀';
                            }
                        }
                    }

                    img {
                        width: 100%;
                        height: 100%;
                        border-radius: 50%;
                    }
                }
            }

            th:nth-child(1),
            td:nth-child(1) {
                text-align: center;
            }
        }
    }
}
</style>