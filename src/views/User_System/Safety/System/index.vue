<template>
    <div class="reminder-box">
      
        <div v-if="userInfo.user  && Object.keys(userInfo.user).length > 0">

        <el-form :model="formData" :rules="rules" ref="formRef">                                                                   
        <div class="title-box">
            <div style="display:flex; align-items: center; width:100%; justify-content: space-between;">
             <h3>账号管理</h3>
                <div class="btn golden" @click="edits">编辑</div>               
            </div>

            <span>在此可查看以及了解您账号的一些绑定设置信息</span>
        </div>
        <div class="ctx-box">
            <div class="item" v-show="!userInfoModel">
                <div class="left">
                    <div class="top">
                        <span class="sub">姓名</span>
                        <span v-if="formData.nickname">{{formData.nickname}}</span>
                    </div>
                    <!-- <div class="bottom">
                        <span class="sub">修改手机号后，聊天时“交换电话”的手机号码将变为新号码，同时可以使用新号码登录和光通</span>
                    </div> -->
                </div>
                <div class="right">
                    <img  v-if="formData.avatar != ''"  :src="formData.avatar" class="avatar">
                    <img v-else src="@/assets/images/男1.png" class="avatar">
                    <!-- <div class="btn golden" @click="handleEditUsername">
                        <span>修改</span>
                    </div> -->
                </div>
            </div>
          
            <div class="item_edit" v-show="userInfoModel">
                <el-form-item class="top inpt" prop="nickname">
                    <div style="display:flex">
                        <div style="width:50px">
                            <span class="label-required">*</span>姓名</div>
                                <el-input style="margin-left: 20px;" class="" v-model="formData.nickname"></el-input>                              
                    </div>
             
                </el-form-item>
                <div>
                    <div class="immg" style="position:relative">
                        <img style="border-radius: 50%; width:80px; height:80px; position:absolute " v-if="formData.avatar != ''" :src="formData.avatar" />  
                        <img style="border-radius: 50%; width:80px; height:80px; position:absolute " v-else src="@/assets/images/男1.png" /> 
                        <div class="ctx-box updd" v-show="startEdit1">
                            <input type="file" ref="fileInput" style="display: none;" accept="image/*" @change="handleFileChange">
                          <img style="width:40px;  height:40px;" @click="triggerFileInput"  v-if="!currentImage" src="@/assets/images/upload.png" />  
                          <div class="preview-box" v-else @click="triggerFileInput">
                            <div class="preview-item" :style="{ backgroundImage: `url(${currentImage.path})` }">
                                <div class="preview-content">
                                    <span class="replace-text">点击更换图片</span>
                                </div>
                                <div class="del" @click.stop="clearImage">
                                    <span>×</span>
                                </div>
                            </div>
                        </div> 
                        </div>   
                    <!-- <el-upload
                            class="avatar-uploader"
                            action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
                            :show-file-list="false"
                            :on-success="handleAvatarSuccess"
                            :before-upload="beforeAvatarUpload"
                        >
                            <img v-if="userStore.userInfo?.avatar && userStore.userInfo.avatar != ''" :src="userStore.userInfo.avatar" class="avatar" />
                            <img v-else src="@/assets/images/头像2222@2x.png" class="avatar">
                    </el-upload>                         -->
                    </div>

                    <!-- <div class="bbtn">
                        <button class="cancel" @click="userInfoModel=false">取消</button>
                        <button  class="confirm" @click="updateUsername">确定</button>
                    </div> -->
                </div>
            </div>
                <div class="item">
                    <div class="left" v-show="!userInfoModel">
                        <div class="top">
                            <span class="sub">性别</span>
                            <div>
                                <span v-if="formData.gender == 'MALE'">男</span>
                                <span v-else-if="formData.gender == 'FEMALE'">女</span>
                                <span v-else>男</span>
                            </div>
                        </div>
                        <!-- <div class="bottom">
                            <span class="sub">修改手机号后，聊天时“交换电话”的手机号码将变为新号码，同时可以使用新号码登录和光通</span>
                        </div> -->
                    </div>
                    <div class="left" v-show="userInfoModel">
                        <div class="top">
                            <span class="sub">性别</span>
                            <div style="margin-left: 20px;">                    
                                    <el-select style="height:36px" class="gender-select" v-model="formData.gender">
                                        <el-option label="男" value="MALE">男</el-option>
                                        <el-option label="女" value="FEMALE">女</el-option>
                                    </el-select>
      
                            </div>
                        </div>
                        <!-- <div class="bottom">
                            <span class="sub">修改手机号后，聊天时“交换电话”的手机号码将变为新号码，同时可以使用新号码登录和光通</span>
                        </div> -->
                    </div>
                    <!-- <div class="right" @click="openPhoneUpdate">
                        <div class="btn golden">
                            <span>修改</span>
                        </div>
                    </div> -->
                </div>
                    <div class="item">
                        <div class="left" >
                            <div class="top">
                                <!-- <span class="label-required">*</span> -->
                                <span class="sub">手机号</span>
                                <span>{{hidePhoneNumber(formData.phone || '')}}</span>
                            </div>
                            <!-- <div class="bottom">
                                <span class="sub">修改手机号后，聊天时“交换电话”的手机号码将变为新号码，同时可以使用新号码登录和光通</span>
                            </div> -->
                        </div>
                        <div class="right" @click="openPhoneUpdate">
                            <div class="btn golden">
                                <span>修改手机号</span>
                            </div>
                        </div>
                      <!--    <div class="left" v-show="userInfoModel">
                            <div class="top inpt">
                                <span class="sub" style="width:60px">手机号</span>
                               <el-input style="height:36px" v-model="formData.phone" />
                            </div>
                           <div class="bottom">
                                <span class="sub">修改手机号后，聊天时“交换电话”的手机号码将变为新号码，同时可以使用新号码登录和光通</span>
                            </div>
                        </div> -->
                        <!-- <div class="right" @click="openPhoneUpdate">
                            <div class="btn golden">
                                <span>修改</span>
                            </div>
                        </div> -->
                    </div>
            <div class="item">
                <div class="left"  v-show="!userInfoModel">
                    <div class="top">
                        <span class="sub">邮箱</span>
                        <span>{{maskEmail(formData.email || '')}}</span>
                    </div>
                    <!-- <div class="bottom">
                        <span class="sub">修改手机号后，聊天时“交换电话”的手机号码将变为新号码，同时可以使用新号码登录和光通</span>
                    </div> -->
                </div>
                <el-form-item class="left" v-show="userInfoModel" prop="email">
                    <div class="top inpt">
                        <span class="sub" style="width:60px">邮  箱</span>
                       <el-input style="height:36px" v-model="formData.email" />
                    </div>
                   <div class="bottom">
                        <!-- <span class="sub">修改手机号后，聊天时“交换电话”的手机号码将变为新号码，同时可以使用新号码登录和光通</span> -->
                    </div>
                </el-form-item> 
                <!-- <div class="right" @click="openPhoneUpdate">
                    <div class="btn golden">
                        <span>修改</span>
                    </div>
                </div> -->
            </div>
            <div class="item">
                <div class="left" v-show="!userInfoModel">
                     <div class="top">
                        <span class="sub">微信号</span>
                       
                        <span>{{ hidePhoneNumber(formData.wechat) || '' }}</span>
                    </div>
                    <!-- <div class="bottom">
                        <span class="sub">用于聊天时“交换微信”功能；若需要修改微信登陆，请前往账号与绑定-绑定微信号</span>
                    </div> -->
                </div>
                <!-- <div class="right" @click="openWxUpdate">
                    <div class="btn golden">
                        <span>修改</span>
                    </div>
                </div> -->
                <div class="left" v-show="userInfoModel">
                    <el-form-item prop="wechat">
                        <div class="top inpt">
                            <span class="sub" style="width:60px">微信号</span>
                            <el-input style="height:36px" v-model="formData.wechat" />                            
                        </div>

                    </el-form-item>
                <div class="bottom">
                        <!-- <span class="sub">修改手机号后，聊天时“交换电话”的手机号码将变为新号码，同时可以使用新号码登录和光通</span> -->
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
    </el-form>
        <div class="item" v-if="userInfoModel==true">
            <div class="btnBox">
                <div class="btn goldenBorder close" @click="userInfoModel = false">
                    <span>取消</span>
                </div>
                <div class="btn suss" @click="handleSave">
                    <span>保存</span>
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
                    <!-- <div class="phone"><el-input placeholder="旧的手机号码" :model-value="formData.phone || ''" disabled /></div> -->
                    <div class="phone">
                        <!-- <div style="width:120px">手机号码：</div> -->
                        
                        <el-input placeholder="请输入新的手机号码" v-model="formData.phone" /></div>
                        <div class="code">
                            <el-input placeholder="请输入验证码" v-model="formData.phoneCode" />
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
        <!-- <safetyConfirm v-model="wxModel">
            <template #title>
                <h3 class="tip">请输入新的微信号</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <div class="phone"><el-input placeholder="旧的微信号" :model-value="userInfo.user?.wx || userInfo.wx || ''" disabled /></div>
                    <div class="phone">
                        <div style="width:120px">手机号码：</div>
                        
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
        </safetyConfirm> -->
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
                        <div class="btn suss"  @click="submit1">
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
import { GetUserDetailAPI, UpdateAvatar, updateBasicInfoAPI, updateUserInfo, 
    SetPhoneCodeAPI, updatePhone, updatePhoneCode, cancelAccount, cancelAccountCode } from '@/apis/user'
import { onMounted, reactive, ref, watch, computed } from 'vue';
import { useUserStore } from '@/stores/user'
import { useRoute, useRouter } from 'vue-router'
import safetyConfirm from '@/components/PromptModel_white.vue'

const userInfoModel = ref(false)
const startEdit1 = ref(false)
const imgModel = ref(null)
const currentImage = ref(null)
const phoneModel = ref(false)
const wxModel = ref(false)
const promptModel = ref(false)
const cancelModel = ref(false)
const fileInput = ref(null)
const saving = ref(false)
const formRef = ref()
const phoneNumber = ref("")
const phoneNumber1 = ref("")
const wx = ref("")
const emailError = ref('')
const wechatError = ref('')
const phoneCode = ref("")
const phoneCode1 = ref("")
const userInfo = ref({})
const codeText = ref('获取验证码')


onMounted(() => {
    getUserInfo()
})

const formData = reactive({
    nickname: '', // 姓名就是昵称
    avatar: '',
    gender: 'MALE',
    phone: '',
    phoneCode: '', // 手机号验证码
    email: '',
    wechat: ''
})

//获取用户信息
const getUserInfo = async() => {
    const res = await GetUserDetailAPI()
   // console.log('个人信息', res)
    const user = res.data.user || res.data
    // 姓名就是昵称，优先使用 nickname，如果没有则使用 name
    formData.nickname = user.nickname || user.name || ''
    formData.avatar = user.avatar || ''
    formData.gender = user.gender || 'MALE'
    formData.phone = user.phone || ''
    formData.email = user.email || ''
    formData.wechat = user.wechat || ''
}

// 独立的邮箱验证函数
const validateEmail = (rule, value, callback) => {
  // 清空错误状态
  emailError.value = ''
  
  // 如果值为空，直接通过
  if (!value || value.trim() === '') {
    callback()
    return
  }
  
  // 如果有值，校验格式
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(value.trim())) {
    // 设置错误信息，但不通过callback弹出
    emailError.value = '请输入正确的邮箱格式'
    // 仍然调用callback表示验证失败，但消息为空
    callback(new Error('请输入正确的邮箱格式'))
  } else {
    callback()
  }
}

// 独立的微信验证函数
const validateWechat = (rule, value, callback) => {
  // 清空错误状态
  wechatError.value = ''
  
  // 如果值为空，直接通过
  if (!value || value.trim() === '') {
    callback()
    return
  }
  
  // 微信号格式校验：2-20个字符，支持字母、数字、下划线、减号
  const wechatRegex = /^[a-zA-Z0-9_-]{2,20}$/
  if (!wechatRegex.test(value.trim())) {
    // 设置错误信息
    wechatError.value = '微信号格式有误，支持2-20个字符的字母、数字、下划线、减号'
    callback(new Error('微信号格式不正确'))
  } else {
    callback()
  }
}

// 表单校验
const rules = reactive({
    nickname:[
        { required: true, message: '姓名不能为空', trigger: 'blur' },
    ],
    email:[
        { 
            validator: validateEmail,
            trigger: 'blur'
        }
    ],
    wechat:[
        { 
            validator: validateWechat,
            trigger: 'blur'
        }
    ]
})



const validateForm = () => {
    return new Promise((resolve, reject) => {
        if (!formRef.value) {
            reject(new Error('表单引用未找到'))
            return
        }
        formRef.value.validate((valid) => {
            if (valid) {
                resolve(true)
            } else {
                reject(new Error('请完善表单信息'))
            }
        })
    })
}

//编辑用户名和头像
const handleEditUsername = () => {
    userInfoModel.value = true  
    startEdit1.value = true
}
//编辑
const edits = () => {
    userInfoModel.value = !userInfoModel.value
    startEdit1.value = !startEdit1.value
}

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
    // const currentPhone = userInfo.value.user?.phone || userInfo.value.phone
    // if(currentPhone == phoneNumber.value){
    //     ElMessage.error({ message: '请用新的手机号' })
    //     return
    // }
  if (!formData.phone || !canGetCode.value) return
  if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(formData.phone)) {
    ElMessage.error({ message: '手机号格式有误' })
    return
  }
  const form = {
        newPhone : formData.phone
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
   // const currentPhone = userInfo.value.user?.phone || userInfo.value.phone
    // if(currentPhone == phoneNumber.value){
    //     ElMessage.error({ message: '请用新的手机号' })
    // }else{
        if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(formData.phone)) {
            ElMessage.error({ message: '手机号格式有误' })
            return
        }
        const form = {
            newPhone:formData.phone,
            code:formData.phoneCode
        }
        const res =  await updatePhone(form)
        ElMessage({
                message: res.message,
                type: 'success',
            })
            setTimeout(()=>{
                phoneModel.value = false
            }, 1000)
            
        console.log("rres", res)
    //}
}

// 触发文件选择
const triggerFileInput = () => {
    fileInput.value?.click()
}

// 处理文件选择
const handleFileChange = (event) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    const file = files[0] // 只取第一个文件
 //   console.log("file", file)
    // 检查文件类型
    if (!file.type.startsWith('image/')) {
        alert('请选择图片文件')
        return
    }

    // 检查文件大小（限制为5MB）
    if (file.size > 5 * 1024 * 1024) {
        alert('图片大小不能超过5MB')
        return
    }

    // 创建本地URL预览
    const reader = new FileReader()
    reader.onload = async(e) => {
        const imgLocalUrl = e.target.result

        // 创建新的图片对象
        const newImage = {
            id: Date.now() + Math.random(), // 生成唯一ID
            path: imgLocalUrl,
            file: file, // 保留文件对象用于后续上传
            name: file.name,
            size: file.size,
            type: file.type
        }

        // 更新当前图片
        currentImage.value = newImage
        imgModel.value = newImage
     
        // 触发变化事件
        console.log('newImage', newImage)
     const res = await UpdateAvatar(newImage.file)
        console.log('头像上传', res)  
        if(res.code == 200){
            formData.avatar = res.data[0].url
            // const rss = await getMySelfInfo()
            // console.log('rss', rss)
            // const formm = reactive({
            //     avatar:res.data.url,
            //     email:rss.email,
            //     nickname:rss.nickname,
            //     phone :rss.phone,
            //     username:rss.username,
            //     wechat:rss.wechat,
            // })
        //   const ress = await updateUserInfo(formm)
          ElMessage({
                message: res.message,
                type: 'success',
            })
        } 

    }
    reader.readAsDataURL(file)

    // 清空input，允许重复选择相同文件
    event.target.value = ''
}

// 清除图片
const clearImage = () => {
    currentImage.value = null
    imgModel.value = null
   // emit('clear')
}

// 原始数据备份（用于取消编辑时恢复）
const originalData = reactive({
    nickname: '',
    avatar: '',
    gender: '',
    phone: '',
    email: '',
    wechat: ''
})

// 计算属性：手机号是否改变
const isPhoneChanged = computed(() => {
    const currentPhone = (formData.phone || '').toString().trim()
    const originalPhone = (originalData.phone || '').toString().trim()
    // 如果当前手机号不为空，且与原始手机号不同，则显示验证码
    return currentPhone !== '' && currentPhone !== originalPhone
})

// 计算属性：手机号格式是否有效
const isValidPhone = computed(() => {
    return /^1[3-9]\d{9}$/.test(formData.phone?.trim() || '')
})

// 表单验证
// const validateForm = () => {
//     // 验证姓名（就是昵称）
//     if (!formData.nickname || formData.nickname.trim().length < 2 || formData.nickname.trim().length > 10) {
//         ElMessage.error('姓名长度必须在2-10字符之间')
//         return false
//     }
    
//     // 验证手机号
//     if (!formData.phone) {
//         ElMessage.error('请输入手机号')
//         return false
//     }
//     if (!/^1[3-9]\d{9}$/.test(formData.phone.trim())) {
//         ElMessage.error('请输入正确的手机号格式')
//         return false
//     }

//     // 验证性别
//     // if(formData.gender == ''){
//     //     ElMessage.error('请选择性别')
//     //     return false
//     // }
    
//     // 如果手机号改变，需要验证码
//     // if (isPhoneChanged.value) {
//     //     if (!formData.phoneCode) {
//     //         ElMessage.error('修改手机号需要输入验证码')
//     //         return false
//     //     }
//     //     if (!/^\d{6}$/.test(formData.phoneCode.trim())) {
//     //         ElMessage.error('验证码必须是6位数字')
//     //         return false
//     //     }
//     // }
    
//     // 验证邮箱（如果填写）
//     if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
//         ElMessage.error('请输入正确的邮箱格式')
//         return false
//     }
//     // if(formData.wechat == '' ){
//     //     ElMessage.error('请输入微信号')
//     //     return false
//     // }
//     // 验证微信号（如果填写）
//     if (formData.wechat != '' && formData.wechat.length > 20) {
//         ElMessage.error('微信号长度不能超过20字符')
//         return false
//     }
    
//     return true
// }

    // 保存基础信息（使用基础信息API，调用 PUT /user/basic-info 接口）
    const saveBasicInfo = async (data) => {
            try {
                //console.log('调用 updateBasicInfoAPI (PUT /user/basic-info):', data)
                const res = await updateBasicInfoAPI(data)
                //console.log('user/basic-info 接口响应:', res)
                
                if (res.code === 200) {
                    // 刷新用户信息
                    await userStore.fetchUserInfo()
                    await getUserInfo() // 重新获取最新数据
                    return true
                } else {
                   // ElMessage.error(res.message || '更新失败')
                    return false
                }
            } catch (error) {
                console.error('调用 user/basic-info 接口失败:', error)
            //    ElMessage.error('更新失败')
                return false
            }
        }

// 保存用户信息（使用用户信息API，用于手机号、邮箱）
const saveUserInfo = async (data) => {

    try {
        const res = await updateUserInfo({
            username: data.nickname || formData.nickname, // 姓名就是昵称
            phone: data.phone || formData.phone,
            newEmail: data.email || formData.email,
            nickname: data.nickname || formData.nickname, // 昵称
            avatar: data.avatar || formData.avatar,
            newWechat: data.wechat || formData.wechat
        })
        if (res.code === 200) {
            // 刷新用户信息
            await userStore.fetchUserInfo()
            await getUserInfo() // 重新获取最新数据
            return true
        } else {
            ElMessage.error(res.message || '更新失败')
            return false
        }
    } catch (error) {
        console.error('更新用户信息失败:', error)
     //   ElMessage.error('更新失败')
        return false
    }
}

// 保存所有修改
const handleSave = async () => {
    // if (!validateForm()) {
    //     return
    // }
    await validateForm()
    saving.value = true
    // if(formData.wechat!=""){
    //     if(!/^[a-zA-Z0-9_]{2,11}$/.test(formData.wechat)){
    //         ElMessage.error({ message: '微信号格式有误，微信号长度应为2-11字符，支持字母、数字、下划线' })
    //                 return
    //     }
    // }

    try {
        // 保存基础信息（昵称/姓名、头像、性别、微信号）
        const basicInfoData = {
            nickname: formData.nickname?.trim() || '',
            avatar: formData.avatar || '',
            gender: formData.gender || null,
            email: formData.email || '',
            wechat: formData.wechat?.trim() || ''
        }
     const res = await saveBasicInfo(basicInfoData)
        if(res==false){return}
        // 如果手机号改变，使用修改手机号接口（带验证码）
        // if (isPhoneChanged.value) {
        //     try {
        //         const res = await updatePhone({
        //             newPhone: formData.phone.trim(),
        //             code: formData.phoneCode.trim()
        //         })
        //         if (res.code === 200) {
        //             ElMessage.success('手机号修改成功')
        //             // 更新原始手机号
        //             originalData.phone = formData.phone.trim()
        //             // 重置验证码
        //             formData.phoneCode = ''
        //             codeCountdown.value = 0
        //         } else {
        //             ElMessage.error(res.message || '手机号修改失败')
        //             saving.value = false
        //             return
        //         }
        //     } catch (error) {
        //         console.error('修改手机号失败:', error)
        //         // 错误拦截器应该已经显示了错误消息
        //         // 但如果错误拦截器没有显示（比如网络错误），这里作为备用显示
        //         const errorMessage = error.response?.data?.message || error.message || '手机号修改失败'
        //         // 如果错误对象没有 response（网络错误等），显示错误消息
        //         if (!error.response) {
        //             ElMessage.error(errorMessage)
        //         }
        //         saving.value = false
        //         return
        //     }
        // } else {
            // 手机号未改变，使用原来的更新接口（用于更新邮箱等）
            const userInfoData = {
                nickname: formData.nickname.trim(), // 姓名就是昵称
                phone: formData.phone.trim()
              //  email: formData.email.trim() || ''
            }
            await saveUserInfo(userInfoData)
      //  }
        
        ElMessage.success('保存成功')
        userInfoModel.value = false
        // 更新原始数据备份
        originalData.nickname = formData.nickname || ''
        originalData.avatar = formData.avatar || ''
        originalData.gender = formData.gender || ''
        originalData.phone = formData.phone || ''
        originalData.email = formData.email || ''
        originalData.wechat = formData.wechat || ''
        
        // 刷新用户信息
        await userStore.fetchUserInfo()
        await getUserInfo()
    } catch (error) {
        console.error('保存失败:', error)
        // 错误拦截器应该已经显示了错误消息
        // 但如果错误拦截器没有显示（比如网络错误），这里作为备用显示
        const errorMessage = error.response?.data?.message || error.message || '保存失败，请重试'
        // 如果错误对象没有 response（网络错误等），显示错误消息
        if (!error.response) {
            ElMessage.error(errorMessage)
        }
    } finally {
        saving.value = false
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
            userStore.clearInfo()
            localStorage.clear()
            sessionStorage.clear()
            // await userStore.fetchUserInfo()
            // await getUserInfo()
            cancelModel.value=false
            router.push({path:'/home'})
      //  console.log("rres", res)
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

// 邮箱掩码函数
const maskEmail = (email) => {
  if (!email) return ''
  
  // 分割邮箱地址为用户名和域名部分
  const [username, domain] = email.split('@')
  
  if (!username || !domain) return email
  
  // 根据用户名长度处理
  if (username.length <= 2) {
    // 长度小于等于2，直接显示全部
    return `${username}@${domain}`
  } else if (username.length === 3) {
    // 长度等于3，显示第一位、星号、第三位
    return `${username[0]}*${username[2]}@${domain}`
  } else {
    // 长度大于3，显示前两位 + 星号 + 最后一位
    // 前两位
    const firstTwo = username.substring(0, 2)
    // 最后一位
    const lastOne = username.substring(username.length - 1)
    // 中间星号的数量 = 总长度 - 3（前两位 + 最后一位）
    const starCount = username.length - 3
    
    return `${firstTwo}${'*'.repeat(starCount)}${lastOne}@${domain}`
  }
}
</script>

<style lang="scss" scoped>
.tip {
    font-size: 24px;
}

.inpt {
    :deep(.el-input__wrapper) {
        border-radius: 8px !important;
        height: 36px;
        width: 300px; /* 可以设置宽度 */
    }
    
    :deep(.el-input__inner) {
        height: 36px;
        line-height: 36px;
    }
}
.el-form-item{
    margin-bottom: 0;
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



}
.updd{
    position: relative;
    top:0;
    left: 0;
    display:flex;
    align-items: center;
    justify-content: center;
    width:80px;
    height: 80px;
    border-radius: 50%;
    background-color: #000000;
    opacity:0.5
}
.preview-box {
    width: 100%;

    .preview-item {
        position: relative;
        width: 100%;
        height: 113px;
        border-radius: 50%;
        background-position: center center;
        background-size: cover;
        background-repeat: no-repeat;
        background-color: #f5f5f5;
        cursor: pointer;
        overflow: hidden;
        transition: all 0.3s ease;

        &:hover {
            .preview-content {
                opacity: 1;
            }

            .del {
                opacity: 1;
                transform: translate(0, 0);
            }
        }

        .preview-content {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            opacity: 0;
            transition: opacity 0.3s ease;

            .replace-text {
                color: white;
                font-size: 14px;
                text-align: center;
                padding: 8px;
            }
        }

        .del {
            position: absolute;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 26px;
            top: 0;
            right: 0;
            width: 38px;
            height: 38px;
            border-radius: 0px 0px 0px 12px;
            background-color: #fff;
            color: #000;
            cursor: pointer;
            opacity: 0;
            transform: translate(10px, -10px);
            transition: all 0.3s ease;

            &:hover {
                background-color: #ff4d4f;

                span {
                    color: white;
                }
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
  .label-required {
    color: #f56c6c;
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
        
        .btn {
            font-size: 16px;
            color: #000;
            padding: 8px 16px;
            background: #f2f2f2;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            user-select: none;

            &:hover {
                background: #e0e0e0;
                transform: translateY(-1px);
            }

            &:active {
                transform: translateY(0);
            }

            &.golden {
                padding: 0;
                color: #ffffff;
                
                width: 132px;
                height: 41px;
                font-size:18px;
                text-align: center;
                line-height: 41px;
                background-image: var(--background-golden);
            }
        }
    }


    .ctx-box {
        display: flex;
        flex-direction: column;

        .item_edit{
            flex-shrink: 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: 100px;
            /*  background: #f8f8f8;*/
            border-radius: 20px;
            font-size: 16px;
            color: #000; 

            .inpt {
                :deep(.el-input__wrapper) {
                    border-radius: 8px !important;
                    height: 36px;
                    width: 300px; /* 可以设置宽度 */
                }
                
                :deep(.el-input__inner) {
                    height: 36px;
                    line-height: 36px;
                }
            }
          
            .immg{
                display: flex;
                justify-content: flex-end; 
                       
            }
            img.avatar{
                width: 80px;
                height:80px;
                border-radius: 50%;

            }
            .top {
                display: flex;
                align-items: center;
                /*gap: 8px;*/

                .inpt{
                    background-color: #fff !important;
                }
            }
            .bbtn{
                margin-top:42px;
                font-size: 18px;

                .cancel{
                    width: 132px;
                    height: 41px;
                    border: 1px solid #000000;
                    border-radius: 8px;
                    margin-right:24px;
                }
                .confirm{
                    width: 132px;
                    height: 41px;
                    background-image: linear-gradient(90deg,#b58542, #dfbd81 100%) !important;    
                    border-radius: 8px;
                    border: none ;
                    color:#fff
                }
                
            }
        }
       .gender-select {
            width:200px;
            height:36px;

            /* 设置 el-tooltip__trigger 的高度 */
            :deep(.el-tooltip__trigger) {
                height: 36px !important;
                min-height: 36px !important;
                
                /* 如果需要，也可以设置内部元素 */
                .el-input__wrapper {
                    height: 100% !important;
                }
            }
            
            /* 或者更具体的路径 */
            :deep(.el-select .el-tooltip__trigger) {
                height: 36px;
                min-height: 36px;
            }

       } 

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
                    align-items: center;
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

                img.avatar{
                    width: 80px;
                    height:80px;
                    border-radius: 50%;
    
                }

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