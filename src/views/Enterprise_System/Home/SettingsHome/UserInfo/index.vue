<template>
    <div class="reminder-box">
        <h3>企业信息</h3>
        <div style="font-size: 14px; color: #666; margin-top: 8px; margin-bottom: 16px;">
            此信息仅用于企业端展示，不会同步到基础信息
        </div>
        <div class="ctx-box">
            <div class="item" v-show="!userInfoModel">
                <div class="left">
                    <div class="top">
                        <span class="sub">姓名</span>
                        <span>{{userInfos.nickname}}</span>
                    </div>
                </div>
                <div class="right">
                    <img  v-if="userInfos.avatar != ''"  :src="userInfos.avatar" class="avatar">
                    <img v-else src="@/assets/images/男1.png" class="avatar">
                    <div class="btn golden" @click="handleEditUsername">
                        <span>编辑</span>
                    </div>
                </div>
            </div>
            <div class="item_edit" v-show="userInfoModel">
                <div class="top inpt">
                   <div style="width:50px">姓名:</div><el-input class="" v-model="userInfos.nickname"></el-input>
                   
                </div>
                <div>
                    <div class="immg">
                        <img style="border-radius: 50%; width:97px; height:97px; margin-right:8px; margin-bottom:8px; position:absolute;" v-if="userInfos.avatar != ''" :src="userInfos.avatar" />  
                        <img style="border-radius: 50%; width:97px; height:97px; margin-right:8px; position:absolute;" v-else src="@/assets/images/男1.png" /> 
                        <div class="updd" v-show="startEdit1">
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

                    <div class="bbtn">
                        <button class="cancel" @click="userInfoModel=false">取消</button>
                        <button  class="confirm" @click="updateUsername">确定</button>
                    </div>
                </div>

            </div>
            <div class="item">
                <div class="left">
                    <div class="top">
                        <span class="sub">手机号</span>
                        <span>{{hidePhoneNumber(userInfos.phone)}}</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">修改手机号后，聊天时“交换电话”的手机号码将变为新号码，同时可以使用新号码登录和光通</span>
                    </div>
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
                        <span>{{hidePhoneNumber(userInfos.wechat)}}</span>
                    </div>
                    <div class="bottom">
                        <span class="sub">用于聊天时“交换微信”功能；若需要修改微信登陆，请前往账号与绑定-绑定微信号</span>
                    </div>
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
                        <span class="sub">邮箱号</span>
                        <span>{{formatEmail(userInfos.email)}}</span>
                    </div>
                </div>
                <div class="right" @click="openEmailUpdate">
                    <div class="btn golden">
                        <span>修改</span>
                    </div>
                </div>
            </div>
            <div class="item">
                <div class="left">
                    <div class="top">
                        <span>切换身份</span>
                        <span class="sub">切换身份后刷新页面，即可开始求职</span>
                    </div>
                    <div class="bottom">
                        <span>您当前身份为 招聘者</span>
                    </div>
                </div>
                <div class="right">
                    <div class="btn" @click="handleSwitchToJobseeker">
                        <span>切换为 人才身份</span>
                    </div>
                </div>
            </div>
        </div>
        <!-- <safetyConfirm v-model="userInfoModel">
            <template #title>
                <h3 class="tip">编辑姓名和头像</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <div class="phone"><span style="display:inline-block; width:60px">姓名：</span><el-input  placeholder="请输入姓名" v-model="userStore.userInfo?.nickname"  /></div>
                    <div class="phone">
                       <div style="width:120px">手机号码：</div> 
                      头像：  <el-upload
                        class="avatar-uploader"
                        action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
                        :show-file-list="false"
                        :on-success="handleAvatarSuccess"
                        :before-upload="beforeAvatarUpload"
                      >
                        <img v-if="userStore.userInfo?.avatar && userStore.userInfo.avatar != ''" :src="userStore.userInfo.avatar" class="avatar" />
                        <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
                      </el-upload>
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
        </safetyConfirm> -->
        <safetyConfirm v-model="phoneModel">
            <template #title>
                <h3 class="tip">请输入新的手机号</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <div class="phone"><el-input placeholder="旧的手机号码" v-model="userInfos.phone" disabled /></div>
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
        <safetyConfirm v-model="wxModel">
            <template #title>
                <h3 class="tip">请输入新的微信号</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <div class="phone"><el-input placeholder="旧的微信号" v-model="userInfos.wechat" disabled /></div>
                    <div class="phone">
                        <!-- <div style="width:120px">手机号码：</div> -->
                        
                        <el-input placeholder="请输入新的微信号码" v-model="userInfos.newWechat" /></div>
           
                    <div class="btnBox">
                        <div class="btn goldenBorder close" @click="wxModel = false">
                            <span>取消</span>
                        </div>
                        <div class="btn suss" @click="updateWx">
                            <span>确认</span>
                        </div>
                    </div>
                </div>
            </template>
        </safetyConfirm>
        <safetyConfirm v-model="emailModel">
            <template #title>
                <h3 class="tip">请输入新的微信号</h3>
            </template>
            <template #default>
                <div class="delbox">
                    <div class="phone"><el-input placeholder="旧的微信号" v-model="userInfos.email" disabled /></div>
                    <div class="phone">
                        <!-- <div style="width:120px">手机号码：</div> -->
                        
                        <el-input placeholder="请输入新的微信号码" v-model="userInfos.newEmail" /></div>
           
                    <div class="btnBox">
                        <div class="btn goldenBorder close" @click="emailModel = false">
                            <span>取消</span>
                        </div>
                        <div class="btn suss" @click="updateEmail">
                            <span>确认</span>
                        </div>
                    </div>
                </div>
            </template>
        </safetyConfirm>
    </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue';
import { SetPhoneCodeAPI, UpdateAvatar, updatePhone, updatePhoneCode, updateUserInfo, GetUserDetailAPI, updateRoleInfoAPI } from '@/apis/user'
import { useUserStore } from '@/stores/user';
import safetyConfirm from '@/components/PromptModel_white.vue'
import { getUserInfo } from '@/apis/user'
import { switchUserTypeAndRedirect } from '@/utils/userTypeSwitch'
import { useRouter } from 'vue-router'
const userStore = useUserStore()
const saving = ref(false)
const router = useRouter()
const userInfo = ref({})
const userInfos = reactive({
    avatar:'',
    email:'',
    nickname:'',
    phone:'',
    wechat:'',
    username:'',
    newEmail:'',
    newWechat:''

})
const phoneModel = ref(false)
const phoneNumber = ref("")
const wx = ref("")
const phoneCode = ref("")
const canGetCode = ref(true)
const wxModel = ref(false)
const emailModel = ref(false)
const startEdit1 = ref(false)
const fileInput = ref(null)
const currentImage = ref(null)
const imgModel = ref(null)
const userInfoModel = ref(false)
console.log("userStore", userStore.userInfo?.user)
const codeText = ref('获取验证码')
const openPhoneUpdate = () =>{
    phoneModel.value = true 
}

onMounted(() => {
    getUserInfos()
})

const getUserInfos = async() => {
    const res = await getUserInfo()
    userInfos.avatar = res.avatar
    userInfos.email = res.email
    userInfos.nickname = res.nickname
    userInfos.phone = res.phone
    userInfos.wechat = res.wechat
    userInfos.username = res.username
    console.log("用息",res)
}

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

// 触发文件选择
const triggerFileInput = () => {
    fileInput.value?.click()
}


// 处理文件选择
const handleFileChange = (event) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    const file = files[0] // 只取第一个文件
    console.log("file", file)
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
            userInfos.avatar = res.data.url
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
           console.log("更更", userInfos)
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

// 定义邮箱脱敏函数
const formatEmail = (email) => {
  if (!email) return '';
  const [prefix, suffix] = email.split('@'); // 拆分邮箱前缀和后缀
  const hiddenPrefix = 
    prefix.charAt(0) + prefix.charAt(1) + // 保留第一个字符
    '*'.repeat(prefix.length - 2) + // 中间用*隐藏
    prefix.charAt(prefix.length - 1); // 保留最后一个字符
  return `${hiddenPrefix}@${suffix}`;
};

// 获取验证码
const getCode = async() => {
    if(userInfo.value.phone==phoneNumber.value){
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

//修改用户名和头像（企业端使用角色信息接口，不同步到基础信息）
const updateUsername = async() => {
    try {
        // 企业端编辑的是角色信息（HR信息），使用角色信息接口
        const roleInfoData = {
            nickname: userInfos.nickname, // HR姓名
            avatar: userInfos.avatar      // HR头像
        }
        const res = await updateRoleInfoAPI(roleInfoData)
        if (res.code === 200) {
            ElMessage.success(res.message || '更新成功')
            getUserInfos()
            userInfoModel.value = false
            userInfos.newWechat = ''
            userInfos.newEmail = ''
        } else {
            ElMessage.error(res.message || '更新失败')
        }
    } catch (error) {
        console.error('更新企业信息失败:', error)
        ElMessage.error('更新失败')
    }
}

//修改手机号
const submit = async() => {
    if(userInfos.phone==phoneNumber.value){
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
            getUserInfos()
            phoneModel.value = false
        console.log("rres", res)
    }
}

// 修改微信号
const updateWx = async() => {
    userInfos.newEmail = userInfos.email
  const res = await updateUserInfo(userInfos)
  ElMessage({
                message: res.message,
                type: 'success',
            })
            getUserInfos()
            wxModel.value = false
            userInfos.newWechat=''
            userInfos.newEmail = ''
}

//编辑用户名和头像
const handleEditUsername = () => {
    userInfoModel.value = true  
    startEdit1.value = true
}

// 切换到求职者身份
const handleSwitchToJobseeker = async () => {
    await switchUserTypeAndRedirect('jobseeker', {
        redirectPath: '/home',
        reload: true,
        router: router // 传入 router 实例
    })
}

//编辑微信号
const openWxUpdate = () =>{
    wxModel.value = true 
}

//编辑邮箱
const openEmailUpdate = () => {
    emailModel.value = true 
}

// 修改邮箱
const updateEmail = async() => {
   userInfos.newWechat = userInfos.wechat
   if(!/^[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(userInfos.newEmail)){
    ElMessage.error({ message: '邮箱格式有误' })
            return
   }
  const res = await updateUserInfo(userInfos)
  ElMessage({
                message: res.message,
                type: 'success',
            })
            getUserInfos()
            emailModel.value = false
            userInfos.newEmail = ''
            userInfos.newWechat=''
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

.updd{
    position: relative;
    top:0;
    left: -7px;
    display:flex;
    align-items: center;
    justify-content: center;
    width:97px;
    height: 97px;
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
  
.reminder-box {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 32px;

    h3 {
        display: flex;
        align-items: center;
        gap: 24px;
        font-size: 20px;
    }

    .ctx-box {
        display: flex;
        flex-direction: column;
        .item_edit{
            flex-shrink: 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: 229px;
            background: #f8f8f8;
            border-radius: 20px;
            font-size: 16px;
            color: #000; 
            padding: 0 32px 0 16px;
            .immg{
                display: flex;
                justify-content: flex-end; 
                padding-right:12px;               
            }
            img.avatar{
                width: 90px;
                height:90px;
                border-radius: 50%;

            }
            .top {
                display: flex;
                align-items: center;
                gap: 8px;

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
                gap: 16px;

                img.avatar {
                    width: 56px;
                    height: 56px;
                    border-radius: 50%;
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