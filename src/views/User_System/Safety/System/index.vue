<template>
    <div class="reminder-box">
      
        <div v-if="userInfo.user  && Object.keys(userInfo.user).length > 0">

        
        <div class="title-box">
            <h3>账号管理</h3>
            <span>在此可查看以及了解您账号的一些绑定设置信息</span>
        </div>

        <div class="ctx-box">
            <div class="item">
                <div class="left">
                    <div class="top">
                        <span class="sub">手机号</span>
                        <span>{{hidePhoneNumber(userInfo.user?.phone || '')}}</span>
                    </div>
                    <!-- <div class="bottom">
                        <span class="sub">修改手机号后，聊天时“交换电话”的手机号码将变为新号码，同时可以使用新号码登录职畅35+</span>
                    </div> -->
                </div>
                <div class="right" @click="openPhoneUpdate">
                    <div class="btn golden">
                        <span>修改</span>
                    </div>
                </div>
            </div>
            <div class="item">
                <div class="left">
                    <div class="top">
                        <span class="sub">微信号</span>
                        <span>189******77</span>
                    </div>
                    <!-- <div class="bottom">
                        <span class="sub">用于聊天时“交换微信”功能；若需要修改微信登陆，请前往账号与绑定-绑定微信号</span>
                    </div> -->
                </div>
                <div class="right" @click="openWxUpdate">
                    <div class="btn golden">
                        <span>修改</span>
                    </div>
                </div>
            </div>
            <div class="item">
                <div class="left">
                    <div class="top">
                        <span>注销账号</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">注销后不能进行恢复，请谨慎操作</span>
                    </div>
                </div>
                <div class="right" @click="cancelAccount1">
                    <div class="btn">
                        <span>注销账号</span>
                    </div>
                </div>
            </div>
        </div>
        <!-- 修改手机号 -->
        <safetyConfirm v-model="phoneModel">
            <template #title>
                <h3 class="tip">请输入新的手机号</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <div class="phone"><el-input placeholder="旧的手机号码" :model-value="userInfo.user?.phone || ''" disabled /></div>
                    <div class="phone">
                        <!-- <div style="width:120px">手机号码：</div> -->
                        
                        <el-input placeholder="请输入新的手机号码" v-model="phoneNumber" /></div>
                        <div class="code">
                            <el-input placeholder="请输入验证码" v-model="phoneCode" />
                            <button class="get-code" @click="getCode" :disabled="!canGetCode">{{ codeText }}</button>
                        </div>
                    <div class="btnBox">
                        <div class="btn goldenBorder close" @click="phoneModel = false">
                            <span>取消</span>
                        </div>
                        <div class="btn suss" @click="submit">
                            <span>确认</span>
                        </div>
                    </div>
                </div>
            </template>
        </safetyConfirm>
        <!-- 修改微信号 -->
        <safetyConfirm v-model="wxModel">
            <template #title>
                <h3 class="tip">请输入新的微信号</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <div class="phone"><el-input placeholder="旧的微信号" :model-value="userInfo.user?.wx || userInfo.wx || ''" disabled /></div>
                    <div class="phone">
                        <!-- <div style="width:120px">手机号码：</div> -->
                        
                        <el-input placeholder="请输入新的微信号" v-model="wx" /></div>
           
                    <div class="btnBox">
                        <div class="btn goldenBorder close" @click="phoneModel = false">
                            <span>取消</span>
                        </div>
                        <div class="btn suss" @click="submit">
                            <span>确认</span>
                        </div>
                    </div>
                </div>
            </template>
        </safetyConfirm>
        <!-- 注销账号 -->
        <safetyConfirm v-model="cancelModel">
            <template #title>
                <h3 class="tip">确定要注销账号？</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <!-- <div class="phone"><el-input placeholder="旧的手机号码" :model-value="userInfo.user?.phone || ''" disabled /></div> -->
                    <div class="phone">
                        <!-- <div style="width:120px">手机号码：</div> -->
                        注销后账号不可恢复，请谨慎操作
                        </div>
                        <el-input class="phone" placeholder="请输入您的手机号码进行校验" v-model="phoneNumber1" />
                        <div class="code">
                            <el-input placeholder="请输入验证码" v-model="phoneCode1" />
                            <button class="get-code" @click="getCode1" :disabled="!canGetCode">{{ codeText }}</button>
                        </div>
                    <div class="btnBox">
                        <div class="btn goldenBorder close" @click="cancelModel = false">
                            <span>取消</span>
                        </div>
                        <div class="btn suss" @click="submit1">
                            <span>确认</span>
                        </div>
                    </div>
                </div>
            </template>
        </safetyConfirm>
    </div>
    <div v-else>
        <ReLogin v-model="promptModel"></ReLogin>
    </div>
    </div>
</template>

<script setup>
import { SetPhoneCodeAPI, updatePhone, updatePhoneCode, cancelAccount, cancelAccountCode } from '@/apis/user'
import { ref, watch, computed } from 'vue';
import { useUserStore } from '@/stores/user'
import { useRoute, useRouter } from 'vue-router'
import safetyConfirm from '@/components/PromptModel_white.vue'

const phoneModel = ref(false)
const wxModel = ref(false)
const promptModel = ref(false)
const cancelModel = ref(false)
const phoneNumber = ref("")
const phoneNumber1 = ref("")
const wx = ref("")
const phoneCode = ref("")
const phoneCode1 = ref("")
const userInfo = ref({})
const codeText = ref('获取验证码')


//修改手机号
const openPhoneUpdate = () =>{
    phoneModel.value = true 
}

//修改微信号
const openWxUpdate = () =>{
    wxModel.value = true 
}

//注销账号
const cancelAccount1 = () =>{
    cancelModel.value = true 
}

const canGetCode = ref(true)


// 基础校验
watch(phoneNumber, (newVal, oldVal) => {
  if (isNaN(newVal)) {
    phoneNumber.value = oldVal
  }
})
watch(phoneCode, (newVal, oldVal) => {
  if (isNaN(newVal)) {
    phoneCode.value = oldVal
  }
})

// 计算属性
const canLogin = computed(() => {
  if (usePassword.value) {
    return phoneNumber.value
  } else {
    return phoneNumber.value
  }
})

// 获取验证码
const getCode = async() => {
    const currentPhone = userInfo.value.user?.phone || userInfo.value.phone
    if(currentPhone == phoneNumber.value){
        ElMessage.error({ message: '请用新的手机号' })
        return
    }
  if (!phoneNumber.value || !canGetCode.value) return
  if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(phoneNumber.value)) {
    ElMessage.error({ message: '手机号格式有误' })
    return
  }
  const form = {
        newPhone : phoneNumber.value
    }
  const res = await updatePhoneCode(form)
    ElMessage.success({ message: res.message })
    canGetCode.value = false
    let countdown = res.data?.countdown || 30
    codeText.value = `${countdown}s后重新获取`

    const timer = setInterval(() => {
      countdown--
      codeText.value = `${countdown}s后重新获取`
      if (countdown <= 0) {
        clearInterval(timer)
        codeText.value = '获取验证码'
        canGetCode.value = true
      }
    }, 1000)
 // })
}

// 注销获取验证码
const getCode1 = async() => {
    const currentPhone = userInfo.value.user?.phone || userInfo.value.phone
    if(currentPhone != phoneNumber1.value){
        ElMessage.error({ message: '您的手机号码输入有误' })
        return
    }
  if (!phoneNumber1.value || !canGetCode.value) return
  if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(phoneNumber1.value)) {
    ElMessage.error({ message: '手机号格式有误' })
    return
  }
  const form = {
        newPhone : phoneNumber1.value
    }
  const res = await cancelAccountCode(form)
    ElMessage.success({ message: res.message })
    canGetCode.value = false
    let countdown = res.data?.countdown || 30
    codeText.value = `${countdown}s后重新获取`

    const timer = setInterval(() => {
      countdown--
      codeText.value = `${countdown}s后重新获取`
      if (countdown <= 0) {
        clearInterval(timer)
        codeText.value = '获取验证码'
        canGetCode.value = true
      }
    }, 1000)
 // })
}

const userStore = useUserStore()
// 安全地获取用户信息，兼容两种数据结构：扁平结构和嵌套结构
if (userStore.userInfo) { 
    promptModel.value = false
    if (userStore.userInfo.user) {
        // 嵌套结构
        userInfo.value = { user: userStore.userInfo.user }
    } else {
        // 扁平结构，包装为嵌套结构以兼容模板
        userInfo.value = { user: userStore.userInfo }
    }
} else {
    promptModel.value = true
    userInfo.value = { user: {} }
}
console.log("ufo",userInfo);

const router = useRouter()
const route = useRoute()
const subLogin = () => {


}

const submit = async() => {
    const currentPhone = userInfo.value.user?.phone || userInfo.value.phone
    if(currentPhone == phoneNumber.value){
        ElMessage.error({ message: '请用新的手机号' })
    }else{
        if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(phoneNumber.value)) {
            ElMessage.error({ message: '手机号格式有误' })
            return
        }
        const form = {
            newPhone:phoneNumber.value,
            code:phoneCode.value
        }
        const res =  await updatePhone(form)
        ElMessage({
                message: res.message,
                type: 'success',
            })
        console.log("rres", res)
    }
}

//注销账号
const submit1 = async() => {
    const currentPhone = userInfo.value.user?.phone || userInfo.value.phone
    if(currentPhone != phoneNumber1.value){
        ElMessage.error({ message: '请输入手机号码' })
    }else{
        if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(phoneNumber1.value)) {
            ElMessage.error({ message: '手机号格式有误' })
            return
        }
        if(phoneCode1.value == ''){
            ElMessage.error({ message: '手机验证码不能为空' })
            return
        }
        const form = {
            phone:phoneNumber1.value,
            code:phoneCode1.value,
            reason:'注销账号'
        }
        const res =  await cancelAccount(form)
        ElMessage({
                message: res.message,
                type: 'success',
            })
            cancelModel.value=false
        console.log("rres", res)
    }
}

/**
 * 隐藏手机号码中间内容
 * @param {string} phoneNumber 手机号码
 * @param {number} start 开始隐藏的位置，默认第3位
 * @param {number} end 结束隐藏的位置，默认第7位
 * @param {string} maskChar 隐藏字符，默认'*'
 * @returns {string} 隐藏后的手机号码
 */
 function hidePhoneNumber(phoneNumber, start = 3, end = 7, maskChar = '*') {
    if (!phoneNumber || typeof phoneNumber !== 'string') return phoneNumber;
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    if (cleanPhone.length !== 11) return phoneNumber;
    const maskLength = end - start;
    const maskPattern = new RegExp(`(\\d{${start}})\\d{${maskLength}}(\\d{${11 - end}})`);
    return cleanPhone.replace(maskPattern, `$1${maskChar.repeat(maskLength)}$2`);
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
.code {
    display: flex;
    gap: 10px;
  }
  
  .code input {
    flex: 1;
  }
.get-code {
    position: relative;
    right: 0;
    top: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 130px;
    font-size: 16px;
    height: 50px;
    background: #f2f2f2;
    border: none;
    border-radius: 4px;
    color: #000000;
    cursor: pointer;
    white-space: nowrap;
  }
  
  .get-code:disabled {
    background: #f5f5f5;
    color: #ccc;
    cursor: not-allowed;
  }
  
.reminder-box {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 32px;

    .title-box {
        display: flex;
        flex-direction: column;
        gap: 8px;

        h3 {
            display: flex;
            align-items: center;
            gap: 24px;
            font-size: 24px;
            font-weight: 400;
        }

        span {
            font-size: 16px;
            color: #666666;
        }
    }


    .ctx-box {
        display: flex;
        flex-direction: column;

        .item {
            flex-shrink: 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: 100px;
            font-size: 16px;
            color: #000;
            border-bottom: 1px solid #e0e0e0;

            &:last-child {
                border-bottom: 1px solid transparent
            }

            span.sub {
                color: #666666;
            }

            .left {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .top {
                    display: flex;
                    gap: 8px;
                }

                .bottom {
                    display: flex;
                    gap: 8px;
                }
            }

            .right {
                display: flex;
                align-items: center;
                gap: 12px;

                .btn {
                    font-size: 16px;
                    color: #000;
                    padding: 8px 16px;
                    background: #f2f2f2;
                    border-radius: 8px;

                    &.golden {
                        padding: 0;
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
</style>