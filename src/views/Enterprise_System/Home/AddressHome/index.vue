<template>
    <div class="base-address-box">
        <div class="box-content" v-if="form[0] != null">
            <h3 class="base-title" >{{form[0].companyName}}</h3>
            <div class="menu-box">
                <div class="left">
                    <div class="item select"><span>全部地址</span></div>
                    <!-- <div class="item"><span>国外地址</span></div> -->
                </div>
                <div class="address-btn" @click="openDrawer = true">＋添加地址</div>
            </div>
            <table class="address-box">
                <thead>
                    <tr>
                        <th>地址</th>
                        <th>区域</th>
                        <th>操作</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(item, index) in form" :key="index">
                        <td>{{item.detailAddress}}</td>
                        <td>{{item.city=='市辖区'?item.province : item.city}}·{{item.district}}·{{item.street}}</td>
                        <td>
                            <span class="btn" @click="handleEdit(item)">编辑</span>
                            <span class="btn" @click="handleDelete(item)">删除</span>
                        </td>
                    </tr>

                </tbody>
            </table>
        </div>
        <PromptModel v-model="openPrompt">
            <template #title>
                <h3 class="tip">温馨提示</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <span class="msg">删除地址后不可恢复，确认删除吗？</span>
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
        <AddressDarwer v-model:item = "itemm" v-model:companyInfo="companyInfo" v-model="openDrawer"></AddressDarwer>
    </div>
</template>

<script setup>
import AddressDarwer from './components/AddressDarwer.vue';
import { ref, onMounted, provide } from 'vue';
import PromptModel from '@/components/PromptModel_white.vue';
import { getCompanyInfoAPI } from '@/apis/company'
import { getAddressList, deleteAddress } from '@/apis/address'
const companyInfo = ref({})
const form = ref([])
const itemm = ref({})
const openDrawer = ref(false)
// 弹出删除提示框
const openPrompt = ref(false)
const currentDel_id = ref(null) // 记录当前待删除 id

const handleDelete = (item) => {
    currentDel_id.value = item.id
    openPrompt.value = true
}



onMounted(() => {
    getCompanyInfos()
})

const getCompanyInfos = async() => {
    const res = await getCompanyInfoAPI()
    companyInfo.value = res.data
    const ress = await getAddressList(companyInfo.value.id)
    form.value = ress
    console.log("公司地址", ress)
}
provide('getCompanyInfos', getCompanyInfos)
//编辑
const handleEdit = (item) => {
    itemm.value = item
    openDrawer.value = true
}

//删除
const delItem = async() => {
    const res = await deleteAddress(currentDel_id.value)
    console.log("删除122", res)
    ElMessage({
                message: res.message,
                type: 'success',
            })
      openPrompt.value = false
      getCompanyInfos()
}
</script>

<style lang="scss" scoped>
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
.base-address-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 24px 40px;

    .box-content {
        height: 812px;
        background: #ffffff;
        border-radius: 30px;

        .base-title {
            font-size: 20px;
            padding: 24px 32px;
            border-bottom: 1px solid #e0e0e0;
        }
    }

    .menu-box {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 32px;
        height: 86px;

        .left {
            display: flex;
            align-items: center;
            gap: 24px;

            .item {
                padding: 8px 16px;
                border-radius: 8px;

                span {
                    font-size: 16px;
                }

                &.select {
                    background-image: var(--background-lightGolden4);

                    span {
                        font-weight: 800;
                        color: transparent;
                        background-clip: text;
                        background-image: var(--background-golden);
                    }
                }
            }
        }

        .address-btn {
            font-size: 16px;
            padding: 8px 24px;
            background-image: var(--background-golden);
            border-radius: 4px;
            color: #fff;
        }
    }

    .address-box {
        box-sizing: border-box;
        border: 1px solid #f2f2f2;
        border-collapse: collapse;
        width: calc(100% - 64px);
        margin: 0 32px;

        th {
            padding-left: 16px;
            text-align: left;
            height: 40px;
            background: #f2f2f2;

            &:nth-child(1) {
                width: 50%;
            }

            &:nth-child(2) {
                width: 35%;
            }

            &:nth-child(3) {
                width: 15%;
            }
        }

        td {
            font-size: 16px;
            height: 70px;
            padding-left: 16px;
            border-bottom: 1px solid #f2f2f2;

            span.btn {
                display: inline-flex;
                justify-content: center;
                align-items: center;
                font-size: 16px;
                width: 81px;
                height: 34px;
                border-radius: 8px;
                margin-left: 24px;
                transition: all .3s;

                &:hover {
                    background: #e0e0e0;
                }

                &:first-child {
                    margin-left: 0;
                }
            }
        }
    }

}
</style>