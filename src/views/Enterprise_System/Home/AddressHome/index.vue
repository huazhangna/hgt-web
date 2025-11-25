<template>
    <div class="base-address-box">
        <div class="box-content">
            <h3 class="base-title">西安成名在线教育发展有限公司</h3>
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
                    <tr>
                        <td>西安科旺大厦3A1201</td>
                        <td>西安·雁塔区·科技二路</td>
                        <td>
                            <span class="btn">编辑</span>
                            <span class="btn">删除</span>
                        </td>
                    </tr>
                    <tr>
                        <td>北京SOHO大厦3栋1单元801</td>
                        <td>北京·朝阳区·中关村路</td>
                        <td>
                            <span class="btn">编辑</span>
                            <span class="btn">删除</span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <AddressDarwer v-model="openDrawer"></AddressDarwer>
    </div>
</template>

<script setup>
import AddressDarwer from './components/AddressDarwer.vue';
import { ref, onMounted } from 'vue';
import { getCompanyInfoAPI } from '@/apis/company'
const companyInfo = ref({})
const openDrawer = ref(true)

onMounted(() => {
    getCompanyInfos()
})

const getCompanyInfos = async() => {
    const res = await getCompanyInfoAPI()
    companyInfo.value = res.data
    console.log("公司idd", companyInfo)
}
</script>

<style lang="scss" scoped>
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