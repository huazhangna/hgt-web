<!-- Modal.vue -->
<template>
  <div v-if="modelValue" class="modal-overlay">
    <div class="modal-container">
      <svg class="close-btn" @click="closeModal" width="18" height="18" viewBox="0 0 24 24" fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
      <div class="model-content">
        <div class="loginBox">
          <div class="top">
            <div class="left">
              <div class="modelFooter">
                <div class="item">
                  <img style="width:36px; height:36px" src="@/assets/images/精准匹配@2x.png" alt="">
                  <div class="text">
                    <div class="title">精确匹配</div>
                    <span>为35+人群提供优质机会</span>
                  </div>
                </div>
                <div class="item">
                  <img style="width:31px; height:36px" src="@/assets/images/极致灵活@2x.png" alt="">
                  <div class="text">
                    <div class="title">极致灵活</div>
                    <span>全职到碎片化的工作机会</span>
                  </div>
                </div>
                <div class="item">
                  <img style="width:36px; height:36px" src="@/assets/images/专属顾问 icon.png" alt="">
                  <div class="text">
                    <div class="title">专属顾问</div>
                    <span>免费咨询顾问快速找工作</span>
                  </div>
                </div>
              </div>
              <!-- <h3>关注服务号 获取更多职位</h3>
              <img :src="qrcode" alt="微信二维码" />
              <span>首次验证通过即注册职畅35+账号</span> -->
            </div>
            <div class="right">

              <div class="qr" v-if="open==false && phoneCode == false">
                <div class="icon" @click="toggelLoginType">
                  <img src="@/assets/images/手机号登录 icon.png" />
                  <p class="small-title">手机号登录</p>
                </div>
                <div  class="content">
                    <h3>微信扫码登录</h3>
                    <div style="width:402px; margin-left:88px">
                    <img style="width:214px; height:214px" :src="qrcode" alt="微信二维码" />
                    <p>首次验证通过即注册职畅35+账号</p>  
                    </div>
                
                </div>

              </div>
              <div class="qr" v-if="open==false && phoneCode == true">

                <div class="icon" @click="toggelLoginType">
                  <img src="@/assets/images/手机号登录 icon.png" />
                  <p class="small-title">手机号登录</p>
                </div>
                <div class="content1">
                
                  <div class="bind">
                    <img src="@/assets/images/返回 icon.png" @click="goback" />
                  <h3>绑定手机号</h3> 
                  </div>
                  
                  <div class="loginType">
                    <div class="slider" :style="sliderStyle"></div>
                    <div :class="{ active: activeTab === 'jobseeker' }" @click="activeTab = 'jobseeker'">求职者登录</div>
                    <div :class="{ active: activeTab === 'recruiter' }" @click="activeTab = 'recruiter'">企业登录</div>
                  </div>
                  <div class="phone">
                    <input v-model="phone" type="text" placeholder="请输入手机号">
                    <svg v-if="phone" @click="phone = ''" class="clear-icon" viewBox="0 0 24 24" fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                    </svg>
                  </div>
                  <div class="code" v-show="!usePassword">
                    <input v-model="code" type="text" placeholder="请输入验证码">
                    <button class="get-code" @click="getCode1" :disabled="!canGetCode">{{ codeText }}</button>
                  </div>
                  <div class="readme">
                    <input type="checkbox" v-model="agreed" id="agreeCheck">
                    <label for="agreeCheck">已阅读并同意
                      <router-link to="/home/privacy" target="_blank"> 《隐私政策》</router-link>
                    <router-link to="/home/service" target="_blank">《服务协议》</router-link> 
                    </label>

                  </div>
                  <button class="login-btn" @click="subLogin1" :disabled="!canLogin">登录</button> 
                </div>  
              </div>
 
              <div class="qr" v-if="open==true">
                <div class="icon" @click="toggelLoginType">
                  <img src="@/assets/images/二维码登录 icon.png" />
                  <p class="small-title">微信扫码登录</p>
                </div>
                <div class="content1">
                <h3>验证码登录/注册</h3>
                <div class="loginType">
                  <div class="slider" :style="sliderStyle"></div>
                  <div :class="{ active: activeTab === 'jobseeker' }" @click="activeTab = 'jobseeker'">求职者登录</div>
                  <div :class="{ active: activeTab === 'recruiter' }" @click="activeTab = 'recruiter'">企业登录</div>
                </div>
                <div class="phone">
                  <input v-model="phone" type="text" placeholder="请输入手机号">
                  <svg v-if="phone" @click="phone = ''" class="clear-icon" viewBox="0 0 24 24" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  </svg>
                </div>
                <div class="code" v-show="!usePassword">
                  <input v-model="code" type="text" placeholder="请输入验证码">
                  <button class="get-code" @click="getCode" :disabled="!canGetCode">{{ codeText }}</button>
                </div>
                <div class="phone" v-show="usePassword">
                  <input v-model="password" type="password" placeholder="请输入密码">
                </div>
                <div class="readme">
                  <input type="checkbox" v-model="agreed" id="agreeCheck">
                  <label for="agreeCheck">已阅读并同意
                    <router-link to="/home/privacy" target="_blank"> 《隐私政策》</router-link>
                  <router-link to="/home/service" target="_blank">《服务协议》</router-link> 
                  </label>
                  <span class="uselink" v-show="!usePassword" @click="usePassword = true"
                    style="font-size: 10px;margin-left: 12px;">切换为密码登录</span>
                  <span class="uselink" v-show="usePassword" @click="usePassword = false"
                    style="font-size: 10px;margin-left: 2px;">切换为手机号登录</span>
                </div>
                <button class="login-btn" @click="subLogin" :disabled="!canLogin">登录/注册</button> 
                </div>          
              </div>

            </div>
          </div>
        </div>
      </div>

    </div>
  </div>

</template>

<script setup>
import { GetUserDetailAPI, LoginByPasswordCodeAPI, LoginByPhoneCodeAPI,
   SetPhoneCodeAPI,getQrcodeAPI, getCheckScanAPI, GetBindCodeAPI, GetBindAPI, GetScanLoginAPI } from '@/apis/user'
import { useUserStore } from '@/stores/user'
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
let isGettingCode = false 

const isScanSuccess = ref(false)
const pollingTimer = ref(null) 
const flag = ref(false)
const open = ref(false)
const phoneCode = ref(false)
const qrcode = ref('')
const sceneId = ref('')
const sceneId1 = ref('')
const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  status:{
    type:Number,
    default:0
  }
})

onMounted(async()=>{
  await getQrcode()

})
onUnmounted(() => {
  if (pollingTimer.value) {
    clearInterval(pollingTimer.value)
    pollingTimer.value = null
    console.log('组件销毁，定时器已清除')
  }
})

//绑定手机号返回 
const goback = () => {
  phoneCode.value = false
  open.value = false
}
//获取二维码
const getQrcode = async() => {
  const res = await getQrcodeAPI()
    qrcode.value = res.qrImgUrl,
    sceneId.value = res.sceneId
     // 开始轮询
     startPolling()
}

const subLogin1 = () =>{
  GetBindAPI({ 
      phone: phone.value, 
      code: code.value, 
      sceneId: sceneId1.value, 
      userType: activeTab.value  // 传递用户选择的登录入口类型
    }).then(async (res) => {
      ElMessage.success({ message: res.message })
      // 保存 access_token 和 refresh_token
      userStore.setInfo({ 
        token: res.data?.access_token,
        refresh_token: res.data?.refresh_token
      })
      // 获取用户信息详情
      if(userStore.userInfo){
      GetUserDetailAPI().then(async (res) => {
        console.log('LoginModel - 获取用户信息:', res);
        // 后端返回的数据结构: { user: {...}, roles: [...], permissions: [...] }
        // 需要正确合并数据，保留 roles 和 permissions
        if (res.data) {
          // 确保 userInfo 是一个对象，如果为 null 则初始化为空对象
          const currentUserInfo = userStore.userInfo || {}
          
          // 合并用户信息，确保 token 被保留
          userStore.setInfo({ 
            ...currentUserInfo,
            ...res.data.user,
            token: currentUserInfo.token || res.data.token, // 保留 token
            roles: res.data.roles || [],
            permissions: res.data.permissions || []
          })
          
          // 如果currentRole为空，尝试从用户信息中获取或设置默认值
          if (!userStore.currentRole && userStore.roles && userStore.roles.length > 0) {
            // 优先使用用户信息中的currentRole
            if (res.data.user?.currentRole) {
              userStore.setCurrentRole(res.data.user.currentRole)
            } else if (res.data.currentRole) {
              userStore.setCurrentRole(res.data.currentRole)
            } else {
              // 如果没有，根据登录类型设置默认角色
              const defaultRole = activeTab.value === 'jobseeker' ? 'JOBSEEKER' : 'RECRUITER'
              if (userStore.roles.includes(defaultRole)) {
                userStore.setCurrentRole(defaultRole)
              } else {
                // 如果默认角色不在可用角色列表中，使用第一个可用角色
                userStore.setCurrentRole(userStore.roles[0])
              }
            }
          }
          
          console.log('LoginModel - 用户信息已更新:', {
            userInfo: userStore.userInfo,
            roles: userStore.roles,
            currentRole: userStore.currentRole,
            permissions: userStore.permissions
          })
          
          // 确保 userInfo 不为 null（双重保险）
          if (!userStore.userInfo || Object.keys(userStore.userInfo).length === 0) {
            console.warn('LoginModel - 用户信息设置失败，尝试重新设置')
            userStore.setInfo({
              ...res.data.user,
              token: currentUserInfo.token,
              roles: res.data.roles || [],
              permissions: res.data.permissions || []
            })
          }
          
          // 验证登录状态
          console.log('LoginModel - 登录状态验证:', {
            userInfo: userStore.userInfo,
            hasUserInfo: !!userStore.userInfo,
            userInfoKeys: userStore.userInfo ? Object.keys(userStore.userInfo) : [],
            isLoggedIn: !!userStore.userInfo && Object.keys(userStore.userInfo).length > 0
          })
        }
        phone.value = ''
        code.value = ''
        emit('update:modelValue', false)
        
        // 等待用户信息更新完成
        await nextTick()
        
        // 基于后端返回的 currentRole 和用户选择的登录入口类型进行跳转
        const currentRole = userStore.currentRole?.toUpperCase() || ''
        const isRecruiter = currentRole === 'RECRUITER' || currentRole === 'ROLE_RECRUITER'
        const isJobseeker = currentRole === 'JOBSEEKER' || currentRole === 'ROLE_JOBSEEKER'
        const isUser = currentRole === 'USER' || currentRole === 'ROLE_USER'
        
        console.log('LoginModel - 登录后跳转:', {
          activeTab: activeTab.value,
          currentRole: currentRole,
          isRecruiter,
          isJobseeker,
          isUser
        })
        
        // 企业端跳转（招聘者角色，或USER角色但用户选择了"我要招人"）
        if (isRecruiter || (isUser && activeTab.value === 'recruiter')) {
          router.push({
            path: '/compsystem/home',
            query: {
              ...route.query,
              refresh: Math.random().toString(36).substring(7)
            }
          }).then(() => {
            stopPolling()
            if (route.query.refresh) {
              const query = { ...route.query };
              delete query.refresh;
              closeModal()
              router.replace({ ...route, query });
            }
            emit("getInfo", userStore)
          });
        } 
        // 用户端跳转（求职者角色，或USER角色但用户选择了"我要找工作"，或其他角色）
        else if (isJobseeker || (isUser && activeTab.value === 'jobseeker') || (!isRecruiter && !isUser)) {
          stopPolling()
          // 根据 status prop 决定跳转到哪个页面
          if (props.status == 0) {
            router.push({
              path: '/position',
              query: {
                ...route.query,
                refresh: Math.random().toString(36).substring(7)
              }
            }).then(() => {
              if (route.query.refresh) {
                const query = { ...route.query };
                delete query.refresh;
                closeModal()
                router.replace({ ...route, query });
              }
              emit("getInfo", userStore)
            });
          } else if (props.status == 2) {
            router.push({
              path: '/together',
              query: {
                ...route.query,
                refresh: Math.random().toString(36).substring(7)
              }
            }).then(() => {
              if (route.query.refresh) {
                const query = { ...route.query };
                delete query.refresh;
                closeModal()
                router.replace({ ...route, query });
              }
              emit("getInfo", userStore)
            });
          } else if (props.status == 3) {
            router.push({
              path: '/square',
              query: {
                ...route.query,
                refresh: Math.random().toString(36).substring(7)
              }
            }).then(() => {
              if (route.query.refresh) {
                const query = { ...route.query };
                delete query.refresh;
                closeModal()
                router.replace({ ...route, query });
              }
              emit("getInfo", userStore)
            });
          }
        }

      })
          
      }
 })
}

// 开始轮询检查扫码状态
const startPolling = () => {
    pollingTimer.value = setInterval(async()=>{
       // const ress = await getCheckScanAPI(sceneId.value)
       try {
        console.log('open', open, pollingTimer)
        //if (open.value === true) return 
        if (open.value==true) {
          clearInterval(pollingTimer.value)
        }
      const ress = await getCheckScanAPI(sceneId.value)
      if (!pollingTimer.value || open.value === true) {
        return
      }
      if(ress.sceneId && ress.sceneId!=''){
        sceneId1.value = ress.sceneId
      }
        console.log('询',ress)
              // 根据后端返回的状态处理
      if (ress.status === 'EXPIRED') {
        // 二维码过期，重新获取
       // ElMessage.warning({ message: '二维码已过期，重新生成中...' })
        stopPolling()
        await getQrcode()
      } else if (ress.status === 'SCANNED') {
        // 用户已扫码
        console.log('用户已扫码，openId:', ress.openId)
        // 这里可以显示"已扫码，请确认登录"的提示
        ElMessage.success({ message: '扫码成功，正在登录...' })
        
        // 继续轮询等待最终结果
      } else if (ress.status === 'LOGIN_SUCCESS') {
      
        // 扫码登录成功
        console.log('微信扫码登录成功:', ress)
        GetScanLoginAPI({ 

      sceneId: sceneId.value, 
    //  userType: activeTab.value  // 传递用户选择的登录入口类型
    }).then(async (res) => {
      ElMessage.success({ message: res.message })
      // 保存 access_token 和 refresh_token
      userStore.setInfo({ 
        token: res.data?.access_token,
        refresh_token: res.data?.refresh_token
      })
      // 获取用户信息详情
      if(userStore.userInfo){
      GetUserDetailAPI().then(async (res) => {
        console.log('LoginModel - 获取用户信息:', res);
        // 后端返回的数据结构: { user: {...}, roles: [...], permissions: [...] }
        // 需要正确合并数据，保留 roles 和 permissions
        if (res.data) {
          // 确保 userInfo 是一个对象，如果为 null 则初始化为空对象
          const currentUserInfo = userStore.userInfo || {}
          
          // 合并用户信息，确保 token 被保留
          userStore.setInfo({ 
            ...currentUserInfo,
            ...res.data.user,
            token: currentUserInfo.token || res.data.token, // 保留 token
            roles: res.data.roles || [],
            permissions: res.data.permissions || []
          })
          
          // 如果currentRole为空，尝试从用户信息中获取或设置默认值
          if (!userStore.currentRole && userStore.roles && userStore.roles.length > 0) {
            // 优先使用用户信息中的currentRole
            if (res.data.user?.currentRole) {
              userStore.setCurrentRole(res.data.user.currentRole)
            } else if (res.data.currentRole) {
              userStore.setCurrentRole(res.data.currentRole)
            } else {
              // 如果没有，根据登录类型设置默认角色
              const defaultRole = activeTab.value === 'jobseeker' ? 'JOBSEEKER' : 'RECRUITER'
              if (userStore.roles.includes(defaultRole)) {
                userStore.setCurrentRole(defaultRole)
              } else {
                // 如果默认角色不在可用角色列表中，使用第一个可用角色
                userStore.setCurrentRole(userStore.roles[0])
              }
            }
          }
          
          console.log('LoginModel - 用户信息已更新:', {
            userInfo: userStore.userInfo,
            roles: userStore.roles,
            currentRole: userStore.currentRole,
            permissions: userStore.permissions
          })
          
          // 确保 userInfo 不为 null（双重保险）
          if (!userStore.userInfo || Object.keys(userStore.userInfo).length === 0) {
            console.warn('LoginModel - 用户信息设置失败，尝试重新设置')
            userStore.setInfo({
              ...res.data.user,
              token: currentUserInfo.token,
              roles: res.data.roles || [],
              permissions: res.data.permissions || []
            })
          }
          
          // 验证登录状态
          console.log('LoginModel - 登录状态验证:', {
            userInfo: userStore.userInfo,
            hasUserInfo: !!userStore.userInfo,
            userInfoKeys: userStore.userInfo ? Object.keys(userStore.userInfo) : [],
            isLoggedIn: !!userStore.userInfo && Object.keys(userStore.userInfo).length > 0
          })
        }

        emit('update:modelValue', false)
        
        // 等待用户信息更新完成
        await nextTick()
        
        // 基于后端返回的 currentRole 和用户选择的登录入口类型进行跳转
        const currentRole = userStore.currentRole?.toUpperCase() || ''
        const isRecruiter = currentRole === 'RECRUITER' || currentRole === 'ROLE_RECRUITER'
        const isJobseeker = currentRole === 'JOBSEEKER' || currentRole === 'ROLE_JOBSEEKER'
        const isUser = currentRole === 'USER' || currentRole === 'ROLE_USER'
        
        console.log('LoginModel - 登录后跳转:', {
          activeTab: activeTab.value,
          currentRole: currentRole,
          isRecruiter,
          isJobseeker,
          isUser
        })
        
        // 企业端跳转（招聘者角色，或USER角色但用户选择了"我要招人"）
        if (isRecruiter || (isUser && activeTab.value === 'recruiter')) {
          router.push({
            path: '/compsystem/home',
            query: {
              ...route.query,
              refresh: Math.random().toString(36).substring(7)
            }
          }).then(() => {
            stopPolling()
            if (route.query.refresh) {
              const query = { ...route.query };
              delete query.refresh;
              closeModal()
              router.replace({ ...route, query });
            }
            emit("getInfo", userStore)
          });
        } 
        // 用户端跳转（求职者角色，或USER角色但用户选择了"我要找工作"，或其他角色）
        else if (isJobseeker || (isUser && activeTab.value === 'jobseeker') || (!isRecruiter && !isUser)) {
          stopPolling()
          // 根据 status prop 决定跳转到哪个页面
          if (props.status == 0) {
            router.push({
              path: '/position',
              query: {
                ...route.query,
                refresh: Math.random().toString(36).substring(7)
              }
            }).then(() => {
              if (route.query.refresh) {
                const query = { ...route.query };
                delete query.refresh;
                closeModal()
                router.replace({ ...route, query });
              }
              emit("getInfo", userStore)
            });
          } else if (props.status == 2) {
            router.push({
              path: '/together',
              query: {
                ...route.query,
                refresh: Math.random().toString(36).substring(7)
              }
            }).then(() => {
              if (route.query.refresh) {
                const query = { ...route.query };
                delete query.refresh;
                closeModal()
                router.replace({ ...route, query });
              }
              emit("getInfo", userStore)
            });
          } else if (props.status == 3) {
            router.push({
              path: '/square',
              query: {
                ...route.query,
                refresh: Math.random().toString(36).substring(7)
              }
            }).then(() => {
              if (route.query.refresh) {
                const query = { ...route.query };
                delete query.refresh;
                closeModal()
                router.replace({ ...route, query });
              }
              emit("getInfo", userStore)
            });
          }
        }

      })
          
      }
 })
        stopPolling()
       //  handleScanLoginSuccess(ress)
      } else if (ress.status === 'NEED_BIND') {
        // 需要绑定手机号
        console.log('新用户需要绑定手机号') 
        stopPolling()
        handleNeedBind(ress)
      }
    }catch (error) {
      console.error('轮询出错', error)
      // 出错也可以选择停止轮询
    }
      }, 1500)
}

  // 停止轮询
const stopPolling = () => {
  if (pollingTimer.value) {
    clearInterval(pollingTimer.value)
    pollingTimer.value = null
    console.log('stop')
  }
}

// 处理需要绑定手机号
const handleNeedBind = (data) => {
  phoneCode.value = true
  open.value = false
  // 这里可以显示绑定手机号的界面
  // 暂时先停止轮询，显示提示
  stopPolling()
  ElMessage.warning({ message: '首次登录请绑定手机号' })
  
  // 可以在这里切换显示绑定手机号的表单
  // 或者调用手机号绑定接口
}

const usePassword = ref(false)

const emit = defineEmits(['update:modelValue', "getInfo"])

// 关闭模态框
const closeModal = async() => {
  await stopPolling()
  emit('update:modelValue', false)
}

const toggelLoginType = async() => {
  open.value=!open.value
  if(open.value==true){
  await stopPolling()
  }else{
    await getQrcode()
  }
}


// 登录类型切换（优化文案：求职者登录 / 企业登录）
const activeTab = ref('jobseeker')
const sliderStyle = computed(() => ({
  transform: `translateX(${activeTab.value == 'jobseeker' ? 0 : 1 * 100}%)`
}))

watch(
  () => props.status,
  (newStatus) => {
    // 根据状态执行相应的业务逻辑
   newStatus === 1 ? activeTab.value = 'recruiter' : activeTab.value = 'jobseeker'

  },
  { immediate: true } // 组件创建时立即执行一次
)

// 表单数据
const phone = ref('')
const code = ref('')
const password = ref('')
const agreed = ref(false)
const codeText = ref('获取验证码')
const canGetCode = ref(true)


// 基础校验
watch(phone, (newVal, oldVal) => {
  if (isNaN(newVal)) {
    phone.value = oldVal
  }
})
watch(code, (newVal, oldVal) => {
  if (isNaN(newVal)) {
    code.value = oldVal
  }
})

// 计算属性
const canLogin = computed(() => {
  if (usePassword.value) {
    return phone.value && password.value && agreed.value
  } else {
    return phone.value && code.value && agreed.value
  }
})

// 获取验证码
const getCode = () => {

  if (!phone.value || !canGetCode.value) return
  if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(phone.value)) {
    ElMessage.error({ message: '手机号格式有误' })
    return
  }
    // 立即上锁
    isGettingCode = true
  canGetCode.value = false
  codeText.value = '发送中...'
 
  SetPhoneCodeAPI({ phone: phone.value }).then(res => {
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
        isGettingCode = false
        
      }
    }, 1000)
    
  }).catch(error => {
    // 请求失败时重置状态
    canGetCode.value = true
    codeText.value = '获取验证码'
    isGettingCode = false  // 解锁
    
    ElMessage.error({ message: '验证码发送失败，请重试' })
  }) 


}

// 获取绑定手机登录验证码
const getCode1 = () => {

if (!phone.value || !canGetCode.value) return
if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(phone.value)) {
  ElMessage.error({ message: '手机号格式有误' })
  return
}
  // 立即上锁
  isGettingCode = true
canGetCode.value = false
codeText.value = '发送中...'

GetBindCodeAPI({ phone: phone.value }).then(res => {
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
      isGettingCode = false
      
    }
  }, 1000)
  
}).catch(error => {
  // 请求失败时重置状态
  canGetCode.value = true
  codeText.value = '获取验证码'
  isGettingCode = false  // 解锁
  
  ElMessage.error({ message: '验证码发送失败，请重试' })
}) 


}

const userStore = useUserStore()

const router = useRouter()
const route = useRoute()
const subLogin = () => {
  stopPolling()
  console.log("st", props.status)
  if (usePassword.value) {
    if (!phone.value || !password.value) return
  } else {
    if (!phone.value || !code.value) return
  }

  if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(phone.value)) {
    ElMessage.error({ message: '手机号格式有误' })
    return
  }


  if (!usePassword.value) {
    // 手机验证码登录用户（传递登录入口类型）
    LoginByPhoneCodeAPI({ 
      phone: phone.value, 
      code: code.value, 
      userType: activeTab.value  // 传递用户选择的登录入口类型
    }).then(async (res) => {
      ElMessage.success({ message: res.message })
      // 保存 access_token 和 refresh_token
      userStore.setInfo({ 
        token: res.data?.access_token,
        refresh_token: res.data?.refresh_token
      })
      // 获取用户信息详情
      if(userStore.userInfo){
      GetUserDetailAPI().then(async (res) => {
        // 后端返回的数据结构: { user: {...}, roles: [...], permissions: [...] }
        // 需要正确合并数据，保留 roles 和 permissions
        if (res.data) {
          // 确保 userInfo 是一个对象，如果为 null 则初始化为空对象
          const currentUserInfo = userStore.userInfo || {}
          
          // 合并用户信息，确保 token 被保留
          userStore.setInfo({ 
            ...currentUserInfo,
            ...res.data.user,
            token: currentUserInfo.token || res.data.token, // 保留 token
            roles: res.data.roles || [],
            permissions: res.data.permissions || []
          })
          
          // 如果currentRole为空，尝试从用户信息中获取或设置默认值
          if (!userStore.currentRole && userStore.roles && userStore.roles.length > 0) {
            // 优先使用用户信息中的currentRole
            if (res.data.user?.currentRole) {
              userStore.setCurrentRole(res.data.user.currentRole)
            } else if (res.data.currentRole) {
              userStore.setCurrentRole(res.data.currentRole)
            } else {
              // 如果没有，根据登录类型设置默认角色
              const defaultRole = activeTab.value === 'jobseeker' ? 'JOBSEEKER' : 'RECRUITER'
              if (userStore.roles.includes(defaultRole)) {
                userStore.setCurrentRole(defaultRole)
              } else {
                // 如果默认角色不在可用角色列表中，使用第一个可用角色
                userStore.setCurrentRole(userStore.roles[0])
              }
            }
          }
          
          // 确保 userInfo 不为 null（双重保险）
          if (!userStore.userInfo || Object.keys(userStore.userInfo).length === 0) {
            console.warn('LoginModel - 用户信息设置失败，尝试重新设置')
            userStore.setInfo({
              ...res.data.user,
              token: currentUserInfo.token,
              roles: res.data.roles || [],
              permissions: res.data.permissions || []
            })
          }
          
          // 验证登录状态
        }
        phone.value = ''
        code.value = ''
        emit('update:modelValue', false)
        
        // 等待用户信息更新完成
        await nextTick()
        
        // 基于后端返回的 currentRole 和用户选择的登录入口类型进行跳转
        const currentRole = userStore.currentRole?.toUpperCase() || ''
        const isRecruiter = currentRole === 'RECRUITER' || currentRole === 'ROLE_RECRUITER'
        const isJobseeker = currentRole === 'JOBSEEKER' || currentRole === 'ROLE_JOBSEEKER'
        const isUser = currentRole === 'USER' || currentRole === 'ROLE_USER'
        
        // 企业端跳转（招聘者角色，或USER角色但用户选择了"我要招人"）
        if (isRecruiter || (isUser && activeTab.value === 'recruiter')) {
          router.push({
            path: '/compsystem/home',
            query: {
              ...route.query,
              refresh: Math.random().toString(36).substring(7)
            }
          }).then(() => {
            stopPolling()
            if (route.query.refresh) {
              const query = { ...route.query };
              delete query.refresh;
              closeModal()
              router.replace({ ...route, query });
            }
            emit("getInfo", userStore)
          });
        } 
        // 用户端跳转（求职者角色，或USER角色但用户选择了"我要找工作"，或其他角色）
        else if (isJobseeker || (isUser && activeTab.value === 'jobseeker') || (!isRecruiter && !isUser)) {
          stopPolling()
          // 根据 status prop 决定跳转到哪个页面
          if (props.status == 0) {
            router.push({
              path: '/position',
              query: {
                ...route.query,
                refresh: Math.random().toString(36).substring(7)
              }
            }).then(() => {
              if (route.query.refresh) {
                const query = { ...route.query };
                delete query.refresh;
                closeModal()
                router.replace({ ...route, query });
              }
              emit("getInfo", userStore)
            });
          } else if (props.status == 2) {
            router.push({
              path: '/together',
              query: {
                ...route.query,
                refresh: Math.random().toString(36).substring(7)
              }
            }).then(() => {
              if (route.query.refresh) {
                const query = { ...route.query };
                delete query.refresh;
                closeModal()
                router.replace({ ...route, query });
              }
              emit("getInfo", userStore)
            });
          } else if (props.status == 3) {
            router.push({
              path: '/square',
              query: {
                ...route.query,
                refresh: Math.random().toString(36).substring(7)
              }
            }).then(() => {
              if (route.query.refresh) {
                const query = { ...route.query };
                delete query.refresh;
                closeModal()
                router.replace({ ...route, query });
              }
              emit("getInfo", userStore)
            });
          }
        }

      })
          
      }
 }) 
  } else {
    // 密码登录（传递登录入口类型）
    LoginByPasswordCodeAPI({ 
      phone: phone.value, 
      password: password.value, 
      userType: activeTab.value  // 传递用户选择的登录入口类型
    }).then((res) => {
      stopPolling()
      ElMessage.success({ message: res.message })
      // 保存 access_token 和 refresh_token
      userStore.setInfo({ 
        token: res.data?.access_token,
        refresh_token: res.data?.refresh_token
      })

      // 获取用户信息详情
      if(userStore.userInfo){
        GetUserDetailAPI().then(async (res) => {
          // 后端返回的数据结构: { user: {...}, roles: [...], permissions: [...] }
          // 需要正确合并数据，保留 roles 和 permissions
          if (res.data) {
            // 确保 userInfo 是一个对象，如果为 null 则初始化为空对象
            const currentUserInfo = userStore.userInfo || {}
            
            // 合并用户信息，确保 token 被保留
            userStore.setInfo({ 
              ...currentUserInfo,
              ...res.data.user,
              token: currentUserInfo.token || res.data.token, // 保留 token
              roles: res.data.roles || [],
              permissions: res.data.permissions || []
            })
            
            // 如果currentRole为空，尝试从用户信息中获取或设置默认值
            if (!userStore.currentRole && userStore.roles && userStore.roles.length > 0) {
              // 优先使用用户信息中的currentRole
              if (res.data.user?.currentRole) {
                userStore.setCurrentRole(res.data.user.currentRole)
              } else if (res.data.currentRole) {
                userStore.setCurrentRole(res.data.currentRole)
              } else {
                // 如果没有，根据登录类型设置默认角色
                const defaultRole = activeTab.value === 'jobseeker' ? 'JOBSEEKER' : 'RECRUITER'
                if (userStore.roles.includes(defaultRole)) {
                  userStore.setCurrentRole(defaultRole)
                } else {
                  // 如果默认角色不在可用角色列表中，使用第一个可用角色
                  userStore.setCurrentRole(userStore.roles[0])
                }
              }
            }
            
            // 确保 userInfo 不为 null（双重保险）
            if (!userStore.userInfo || Object.keys(userStore.userInfo).length === 0) {
              console.warn('LoginModel - 用户信息设置失败，尝试重新设置')
              userStore.setInfo({
                ...res.data.user,
                token: currentUserInfo.token,
                roles: res.data.roles || [],
                permissions: res.data.permissions || []
              })
            }
            
            // 验证登录状态
          }
          phone.value = ''
          password.value = ''
          emit('update:modelValue', false)
          stopPolling()          
          // 等待用户信息更新完成
          await nextTick()
          // 刷新路由
          if(activeTab.value == 'jobseeker'){
            stopPolling()
            if(props.status == 0){
              router.push({
                path: '/position',
                query: {
                  ...route.query,
                  refresh: Math.random().toString(36).substring(7)
                }
              }).then(() => {
                if (route.query.refresh) {
                  const query = { ...route.query };
                  delete query.refresh;
                  closeModal()
                  router.replace({ ...route, query });
                }
                emit("getInfo", userStore)
              });            
            }else if(props.status == 2){
              router.push({
                path: '/user',
                query: {
                  ...route.query,
                  refresh: Math.random().toString(36).substring(7)
                }
              }).then(() => {
                if (route.query.refresh) {
                  const query = { ...route.query };
                  delete query.refresh;
                  closeModal()
                  router.replace({ ...route, query });
                }
                emit("getInfo", userStore)
              });            
            }else if(props.status == 3){
              router.push({
                path: '/square',
                query: {
                  ...route.query,
                  refresh: Math.random().toString(36).substring(7)
                }
              }).then(() => {
                if (route.query.refresh) {
                  const query = { ...route.query };
                  delete query.refresh;
                  closeModal()
                  router.replace({ ...route, query });
                }
                emit("getInfo", userStore)
              });            
            }

          }
          //跳转企业端
          if(activeTab.value == 'recruiter'){
            // 刷新路由
          
          // 基于后端返回的 currentRole 和用户选择的登录入口类型进行跳转
          const currentRole = userStore.currentRole?.toUpperCase() || ''
          const isRecruiter = currentRole === 'RECRUITER' || currentRole === 'ROLE_RECRUITER'
          const isJobseeker = currentRole === 'JOBSEEKER' || currentRole === 'ROLE_JOBSEEKER'
          const isUser = currentRole === 'USER' || currentRole === 'ROLE_USER'
          
          console.log('LoginModel - 密码登录后跳转:', {
            activeTab: activeTab.value,
            currentRole: currentRole,
            isRecruiter,
            isJobseeker,
            isUser
          })
          
          // 企业端跳转（招聘者角色，或USER角色但用户选择了"我要招人"）
          if (isRecruiter || (isUser && activeTab.value === 'recruiter')) {
            
            router.push({
              path: '/compsystem/home',
              query: {
                ...route.query,
                refresh: Math.random().toString(36).substring(7)
              }
            }).then(() => {
              stopPolling()
              if (route.query.refresh) {
                const query = { ...route.query };
                delete query.refresh;
                closeModal()
                router.replace({ ...route, query });
              }
              stopPolling()
              emit("getInfo", userStore)
            });
          } 
          // 用户端跳转（求职者角色，或USER角色但用户选择了"我要找工作"，或其他角色）
          else if (isJobseeker || (isUser && activeTab.value === 'jobseeker') || (!isRecruiter && !isUser)) {
        
            // 根据 status prop 决定跳转到哪个页面
            if (props.status == 0) {
              router.push({
                path: '/position',
                query: {
                  ...route.query,
                  refresh: Math.random().toString(36).substring(7)
                }
              }).then(() => {
                stopPolling()
                if (route.query.refresh) {
                  const query = { ...route.query };
                  delete query.refresh;
                  closeModal()
                  router.replace({ ...route, query });
                }
                emit("getInfo", userStore)
              });
            } else if (props.status == 2) {
            
              router.push({
                path: '/together',
                query: {
                  ...route.query,
                  refresh: Math.random().toString(36).substring(7)
                }
              }).then(() => {
                stopPolling()
                if (route.query.refresh) {
                  const query = { ...route.query };
                  delete query.refresh;
                  closeModal()
                  router.replace({ ...route, query });
                }
                emit("getInfo", userStore)
              });
            } else if (props.status == 3) {
              router.push({
                path: '/square',
                query: {
                  ...route.query,
                  refresh: Math.random().toString(36).substring(7)
                }
              }).then(() => {
                stopPolling()
                if (route.query.refresh) {
                  const query = { ...route.query };
                  delete query.refresh;
                  closeModal()
                  router.replace({ ...route, query });
                }
                emit("getInfo", userStore)
              });
            }
          }
        }
        })        
      }

    })
  }
}
</script>

<style lang="scss" scoped>
/* 遮罩层样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
a{
  color:#333;
}
a:hover{
  display: inline-block;
  border-bottom: 2px solid #333;
  padding-bottom: 1px;    
  line-height: 1;       
}
/* 模态框容器 */
.modal-container {
  position: relative;
  background-color: white;
  border-radius: 16px;
  width: 840px;
  height:520px;
  max-width: 90%;
  /* max-height: 90vh; */
  overflow-y: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

/* 关闭按钮 */
.close-btn {
  position: absolute;
  top: 24px;
  right: 24px;
  background: none;
  border: none;
  cursor: pointer;
  color: #999;
  transition: color 0.2s;
}

.close-btn:hover {
  color: #333;
}

/* 内容区域 */
/*.model-content {
  padding: 50px;
}*/

.loginBox {
  width: 100%;
}

.top {
  display: flex;
  gap: 40px;
}

.left {
  flex: 0.5;
}

.right {
  flex: 1;
  position:relative;
    .icon{
      img{
        width:76px;
        height:76px;
        position:absolute;
        top:8px;
        left:-31px
      }    
    }

}
.qr{
  position: relative;
  .content{
    position:absolute;
    top:78px;
    left:0px;
  }
  .content1{
    width:382px;
    position:absolute;
    top:78px;
    left:0px;

    .bind{
      display:flex;
      justify-content: flex-start;
      align-items: center;
      margin-bottom: 20px;
    
      img{
        width:28px;
        height:28px;
      }
      h3{
        margin-bottom: 0 !important;
      }
    }
  }
  p{
    font-size:14px;
    margin-top:24px;
  }
  p.small-title{
    position:absolute;
    top:0px;
    left:20px;
    width:103px;
    height:28px;
    font-size: 14px;
    color:#666666;
    text-align: center;
    line-height: 28px;
    background-size: cover;
    background-image: url('@/assets/images/气泡框2.png');
  }
}
.left {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
 /* text-align: center;*/
  padding: 70px;
  border-right: 1px solid #f2f2f2;
  background-color: #f8f6f1;
  height:520px;
}

.left h3 {
  font-size: 22px;
  color: #333;
  font-weight: 800;
  margin-bottom: 40px;
}


.left span {
  font-size: 14px;
  color: #999;
}

.right {
  
  height:520px;
}

.right h3 {
  font-size: 32px;
  color: #333;
 
  font-weight: 800;
  margin-bottom: 20px;
}

.loginType {
  display: flex;
  background-color: #f2f2f2;
  position: relative;
  margin-bottom: 15px;
  border-radius: 5px;
  border-bottom: 1px solid #eee;
}

.loginType div {
  flex: 1;
  text-align: center;
  padding: 10px 0;
  cursor: pointer;
  color: #252525;
  transition: all 0.3s;
  position: relative;
}

.loginType .slider~div {
  font-weight: 800;
}

.loginType div.active {
  background: var(--background-golden);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-weight: bold;
}

div.slider {
  position: absolute;
  bottom: 3px;
  left: 5px;
  width: 48%;
  height: 35px;
  z-index: 0;
  border-radius: 5px;
  background-color: #fff;
  transition: transform 0.3s;
}

.phone,
.code {
  position: relative;
  margin-bottom: 15px;
}

.phone input,
.code input {
  width: 100%;
  max-width: 352px;
  padding: 12px 17px;
  border: none;
  border-radius: 4px;
  background-color: #f2f2f2;
  font-size: 16px;
  outline: none;
  transition: border-color 0.3s;
}

.phone input:focus,
.code input:focus {
  border-color: #1890ff;
}

.clear-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  cursor: pointer;
  color: #ccc;
}

.clear-icon:hover {
  color: #999;
}

.code {
  display: flex;
  gap: 10px;
}

.code input {
  flex: 1;
}

.get-code {
  position: absolute;
  right: 0;
  top: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 130px;
  font-size: 16px;
  height: 100%;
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

.readme {
  display: flex;
  align-items: center;
  margin: 20px 0;
  font-size: 12px;
  color: #666;
}

.readme input {
  margin-right: 8px;
}

.readme label {
  cursor: pointer;
}

.login-btn {
  width: 100%;
  padding: 12px;
  background: var(--background-golden);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
}

.login-btn:hover {
  opacity: .9;
}

.login-btn:disabled {
  background: #666666;
  cursor: not-allowed;
}

.modelFooter {
  user-select: none;
  display: flex;
  flex-direction: column;
  gap:40px;
}

.modelFooter * {
  user-select: none;
  -webkit-user-drag: none;
}

.modelFooter .item {
  display: flex;
  width:228px;
  height: 79px;
  align-items:center;
  gap: 8px;
  color: #666666;
}

.readme input[type="checkbox"] {
  appearance: none;
  /* 隐藏默认样式 */
  -webkit-appearance: none;
  background-position: center center;
  width: 16px;
  height: 16px;
  border: 2px solid #ccc;
  /* border-radius: 4px; */
  cursor: pointer;
  transition: all 0.2s;

}

.readme input[type="checkbox"]:checked {
  border-color: transparent;
  background-image: url(@/assets/images/单选-选择@2x.png);
  background-position: center center;
  background-size: 150% 150%;
  background-repeat: no-repeat;
}

.readme input[type="checkbox"]:checked::after {
  content: "✓";
  color: white;
  position: absolute;
  left: 4px;
  top: 0;
  font-size: 14px;
}

.modelFooter .item .text .title {
  font-size: 18px;
  font-weight:bold;
}

.modelFooter .item .text span {
  font-size: 14px;
  color:#363636;
}
</style>
