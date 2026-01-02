<template>
    <el-drawer :close-on-click-modal="false" @before-close="closeFn" style="width: 588px;"
        class="roundedDrawer removeTitle" v-model="openDrawer">
        <template #default>
            <div class="drawer-box">
                <img @click="closeFn" class="close" src="@/assets/images/close_2@2x.png">
                <div class="content">
                    <div class="title">
                        <h3>公司认证</h3>
                    </div>
                    <div v-show="showTip" class="tip">
                        <span>请确保您提交的认证材料真实有效，且该账号权限本人使用，否则您可能需要承担相应违法违规责任。</span>
                        <img @click="showTip = false" class="close_tip" src="@/assets/images/close_2@2x.png">
                    </div>
                    <div class="detail-box">
                        <!-- <RealnameView v-show="step == 1" v-model="form" v-model:step="step" /> -->
                        <BusinessLicenseView v-show="step == 1" v-model="form" v-model:step="step" />
                        <CompanyInfoView @submit="submitFn" v-show="step == 2" v-model="form" v-model:step="step" />
                        <SuccessView  v-show="step == 3" v-model:form="form" v-model="openDrawer" v-model:step="step" />
                        <FailureView v-show="step == -1" v-model="form" @clear="clearFn" />
                    </div>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { reactive, ref, provide } from 'vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import RealnameView from './components/RealnameView.vue';
import BusinessLicenseView from './components/BusinessLicenseView.vue';
import CompanyInfoView from './components/CompanyInfoView.vue';
import SuccessView from './components/SuccessView.vue';
import FailureView from './components/FailureView.vue';
import { saveCompanyAuth } from '@/apis/companyAuth'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const showTip = ref(true)
const openDrawer = defineModel()

const step = ref(1)
const form = reactive({
    company_name: '',
    company_id: '',
    representative: '',
    representative_idcard: ''
})

// 清除数据 重新开始步骤
const clearFn = () => {
   
    // form.company_name = '',
    // form.company_id = '',
    // form.representative = '',
    // form.representative_idcard = ''
    
    step.value = 1
}
// 关闭前提示
const closeFn = () => {
    ElMessageBox.confirm('还没有提交完成,是否关闭?')
        .then(() => {
            openDrawer.value = false
        })
}

// 填写完成 准备提交信息
const submitFn = async (e) => {
    // 成功 strp.value = 3 (失败 -1)
    
    try {
       
            const res = await saveCompanyAuth(e)
            if(res.data.verifySuccess == true){
                step.value = 3
                // 企业认证成功后，重新加载用户信息（包括角色和权限）
                // 因为后端会自动升级用户角色（例如：USER -> RECRUITER）
                await userStore.fetchUserInfo()
                ElMessage.success('企业认证成功，角色和权限已更新')
            } else {
                step.value = -1  
            // ElMessage.error(res.data.message)
            }            
        

    } catch (err) {
        step.value = -1
        //ElMessage.error('企业认证失败，请重试')
      //  ElMessage.error('公司已存在，已经认证成功，如需重新认证，请联系客服')
    }
}
</script>

<style lang="scss" scoped>
.roundedDrawer {
    position: relative;
    height: 100%;

    .drawer-box {
        flex-direction: column;
        height: 100%;

        .close {
            position: absolute;
            right: 32px;
            top: 16px;
            width: 36px;
            height: 36px;
        }

        .content {
            display: flex;
            height: 100%;
            overflow: auto;
            flex-direction: column;

            .title {
                display: flex;
                align-items: center;
                padding: 0 64px;
                height: 68px;

                h3 {
                    font-size: 24px;
                }
            }

            .tip {
                position: relative;
                width: 100%;
                padding: 12px 70px;
                padding-right: 101px;
                background-color: #faf6f0;

                span {
                    font-size: 14px;
                    color: #666666;
                }

                .close_tip {
                    position: absolute;
                    width: 25px;
                    right: 70px;
                    top: 50%;
                    opacity: .5;
                    transform: translateY(-50%);
                }
            }
        }

        .detail-box {
            flex: 1;
            flex-shrink: 0;
            overflow: auto;
        }
    }

}
</style>