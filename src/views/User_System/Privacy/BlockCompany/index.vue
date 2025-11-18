<template>
    <div class="base-item-box">
        <div class="title">
            <h3>屏蔽公司</h3>
            <span>添加屏蔽公司后，你和这些公司的老板，都不会被相互推荐，你的查看行为也不会告知对方</span>
        </div>
        <div class="tip" v-if="privacyList.length==0" v-show="showTip">
            <h3>建议屏蔽·1</h3>
            <div class="content">
                
                <span>平台检测到您的简历没有屏蔽以下公司，可能会导致这些公司可以查看您的简历，或者知悉您的求职状态，平台建议您屏蔽以下公司</span>
                <div class="btn">
                    <span>屏蔽</span>
                </div>
            </div>
            <img src="@/assets/images/menu _ close_big_1@2x.png" class="close-icon" @click="showTip = false">
        </div>
        <div class="block-content">
            <div class="block-content-top">
                <div class="input-ctx">
                    <img src="@/assets/images/搜索 icon@2x.png" class="search-icon">
                    <el-select class="white small leave-blank" v-model="selectCompany" placeholder="搜索公司全称、简称、邮箱后缀"
                        filterable remote reserve-keyword :remote-method="getSelectData">
                        <el-option v-for="(item, index) in selectCompanyList" :value="item.companyName"
                            :label="item.companyName" :key="index"></el-option>
                    </el-select>
                </div>
                <div class="btn">清空所有屏蔽</div>
            </div>
            <div class="block-content-list">
                <div class="block-content-list-tip">
                    <div class="tip">已屏蔽<span>{{blockCompanyList.length}}</span>家公司</div>
                    <div class="btn">批量管理</div>
                </div>
                <div class="block-content-list-detail">
                    <div class="item" v-for="(item, index) in privacyList" :key="index">
                        <div>{{ item.companyName }}</div>
                        <div class="btn" @click="delBlock(item)">
                            <span>解除屏蔽</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <PromptModel  v-model="blockModel1">
            <template #title>
                确定要解除屏蔽该公司吗？
            </template>
            <template #default>
                <div class="btnBox">
                    <div class="btn goldenBorder close" @click="blockModel1 = false">
                        <span>取消</span>
                    </div>
                    <div class="btn suss" @click="submit">
                        <span>确认</span>
                    </div>
                </div>
            </template>
        </PromptModel>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import PromptModel from '@/components/PromptModel_white.vue'
const showTip = ref(true)
import { getPrivacyListAPI, delPrivacyByCompanyId } from '@/apis/privacy';
import { searchCompany } from '@/apis/company';
const selectCompany = ref('')
const selectCompanyList = ref([])
const privacyList = ref([])
const companyInfo = ref({})
const templateCompanyList = ref([])
const blockModel1 = ref(false)
const page = ref(1)
const count = ref(10)
onMounted(() => {
    getPrivacyList()
})

//获取屏蔽公司列表
const getPrivacyList = async() => {
    const res = await getPrivacyListAPI()
    privacyList.value = res.data
    console.log("屏蔽公司", res)
}

//移除屏蔽公司
const delBlock = (item) => {
    companyInfo.value = item
    blockModel1.value = true
}
//确认移除屏蔽公司
const submit = async() => {
   const res = await delPrivacyByCompanyId(companyInfo.value.companyId)
   console.log("移", res)
}
// 搜索内容改变时
const getSelectData = async(query) => {
    console.log("query", query)
    if (!query) {
        selectCompanyList.value = []
        return
    }
    const res = await searchCompany(query, page.value, count.value)
    console.log(res)
    selectCompanyList.value = res.data.items
 //  selectCompanyList.value = selectCompanyList.value.filter((i) => i.companyName.includes(query))
    console.log("selectCompanyList", selectCompanyList)
}

// 模拟公司数据
// const templateCompanyList = [
//     { label: '华为技术有限公司', value: '华为技术有限公司' },
//     { label: '腾讯科技股份有限公司', value: '腾讯科技股份有限公司' },
//     { label: '阿里巴巴集团控股有限公司', value: '阿里巴巴集团控股有限公司' },
//     { label: '百度在线网络技术有限公司', value: '百度在线网络技术有限公司' },
//     { label: '字节跳动科技有限公司', value: '字节跳动科技有限公司' },
//     { label: '京东集团股份有限公司', value: '京东集团股份有限公司' },
//     { label: '小米科技有限责任公司', value: '小米科技有限责任公司' },
//     { label: '美团科技有限公司', value: '美团科技有限公司' },
//     { label: '网易公司', value: '网易公司' },
//     { label: '拼多多网络科技有限公司', value: '拼多多网络科技有限公司' },
//     { label: '中兴通讯股份有限公司', value: '中兴通讯股份有限公司' },
//     { label: '联想集团有限公司', value: '联想集团有限公司' },
//     { label: '中国移动通信集团有限公司', value: '中国移动通信集团有限公司' },
//     { label: '中国电信集团有限公司', value: '中国电信集团有限公司' },
//     { label: '中国联合网络通信集团有限公司', value: '中国联合网络通信集团有限公司' },
//     { label: '格力电器股份有限公司', value: '格力电器股份有限公司' },
//     { label: '海尔集团公司', value: '海尔集团公司' },
//     { label: '美的集团股份有限公司', value: '美的集团股份有限公司' },
//     { label: '比亚迪股份有限公司', value: '比亚迪股份有限公司' },
//     { label: '吉利控股集团有限公司', value: '吉利控股集团有限公司' },
//     { label: '中国平安保险集团股份有限公司', value: '中国平安保险集团股份有限公司' },
//     { label: '招商银行股份有限公司', value: '招商银行股份有限公司' },
//     { label: '中国工商银行股份有限公司', value: '中国工商银行股份有限公司' },
//     { label: '中国建设银行股份有限公司', value: '中国建设银行股份有限公司' },
//     { label: '中国银行股份有限公司', value: '中国银行股份有限公司' },
//     { label: '中国石油化工集团有限公司', value: '中国石油化工集团有限公司' },
//     { label: '中国石油天然气集团有限公司', value: '中国石油天然气集团有限公司' },
//     { label: '国家电网有限公司', value: '国家电网有限公司' },
//     { label: '中国建筑集团有限公司', value: '中国建筑集团有限公司' },
//     { label: '中国铁路工程集团有限公司', value: '中国铁路工程集团有限公司' }
// ];


const blockCompanyList = ref([
    '武汉前卫搜索照明有限公司',
    '深圳豚豚特攻餐饮有限公司',
    '广州市中软通科技有限公司',
    '深圳存银搜索信息技术有限公司',
    '甘肃省毅亚智电子科技网络信息安全有限公司',
    '甘肃省毅亚智电子科技网络信息安全有限公司',
    '甘肃省毅亚智电子科技网络信息安全有限公司'
])
</script>

<style lang="scss" scoped>
.base-item-box {
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding: 32px 0;
    padding-bottom: 0;

    &>.title {
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        margin: 0 32px;
        gap: 8px;

        h3 {
            font-weight: 400;
            font-size: 24px;
        }

        span {
            font-size: 16px;
            color: #666666;
        }
    }

    &>.tip {
        display: flex;
        flex-direction: column;
        margin: 0 32px;
        gap: 16px;
        position: relative;
        background-image: var(--background-lightGolden3);
        padding: 24px;
        border-radius: 16px;

        h3 {
            font-weight: 400;
            font-size: 20px;
        }

        .content {
            display: flex;
            align-items: start;
            justify-content: space-between;

            span {
                padding-top: 2px;
                width: 817px;
                font-size: 16px;
                color: #666666;
            }

            .btn {
                border: 1px solid #b58542;
                border-radius: 8px;
                padding: 8px 24px;

                span {
                    font-weight: 800;
                    font-size: 16px;
                    color: transparent;
                    background-clip: text;
                    background-image: var(--background-golden);
                }
            }
        }

        .close-icon {
            position: absolute;
            right: 24px;
            top: 20px;
            width: 22px;
            height: 22px;
        }
    }

    .block-content {
        display: flex;
        flex-direction: column;
        gap: 24px;

        .block-content-top {
            flex-shrink: 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin: 0 32px;

            .input-ctx {
                position: relative;
                display: flex;
                width: 425px;

                .search-icon {
                    position: absolute;
                    top: 50%;
                    left: 17px;
                    width: 13px;
                    height: 13px;
                    z-index: 99;
                    transform: translateY(-50%);
                }
            }

            .btn {
                background: #f2f2f2;
                border-radius: 8px;
                font-size: 16px;
                padding: 9px 32px;
            }
        }

        .block-content-list {
            display: flex;
            flex-direction: column;
            flex-shrink: 0;
            background-color: #fafafa;
            gap: 11px;
            height: 450px;
            padding-bottom: 32px;
            padding-top: 19px;
            border-radius: 0 0 20px 20px;

            .block-content-list-tip {
                flex-shrink: 0;
                margin: 0 32px;
                display: flex;
                align-items: center;
                gap: 40px;

                .tip {
                    font-size: 20px;

                    span {
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                        background-image: var(--background-golden);
                    }
                }

                .btn {
                    padding: 8px 16px;
                    font-size: 16px;
                    background: #ffffff;
                    border: 0.5px solid #666666;
                    border-radius: 2px;
                    color: #666666;
                }
            }

            .block-content-list-detail {
                flex-shrink: 0;
                flex: 1;
                overflow: auto;

                .item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    height: 68px;
                    margin: 0 32px;
                    padding: 0 16px;
                    border-radius: 10px;
                    font-size: 16px;

                    &:hover {
                        background: #ffffff;
                        .btn{
                            opacity: 1;
                        }
                    }

                    .btn {
                        opacity: 0;
                        border-radius: 4px;
                        padding: 8px 10px;

                        span {
                            color: transparent;
                            background-clip: text;
                            -webkit-background-clip: text;
                            background-image: var(--background-golden);
                        }
                    }
                }
            }
        }
    }
}
.btnBox {
    margin-top: 32px;
    width: 400px;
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
</style>