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
              <span>首次验证通过即注册和光通账号</span> -->
            </div>
            <div class="right">

              <div class="qr" v-if="open==false && phoneCode == false">
                <div class="icon" @click="toggelLoginType">
                  <img src="@/assets/images/手机号登录 icon.png" />
                  <p class="small-title">手机号登录</p>
                </div>
                <div  class="content">
                <h3>微信扫码登录</h3>
                
                <!-- 登录类型选择 -->
                <div class="loginType1" >
                  <div class="slider" :style="sliderStyle"></div>
                  <div :class="{ active: activeTab === 'jobseeker' }" @click="handleLoginTypeChange('jobseeker')">求职者登录</div>
                  <div :class="{ active: activeTab === 'recruiter' }" @click="handleLoginTypeChange('recruiter')">企业登录</div>
                </div>
                <div class="qrode">
                <div class="qrcode-container">
                  <img class="wechat" :src="qrcode" alt="微信二维码" />
                </div>
                <!-- 刷新按钮放在图片下方 -->
                <button 
                  @click="handleRefreshQrcode" 
                  class="refresh-qrcode-btn-bottom"
                  :disabled="isRefreshingQrcode"
                  title="刷新二维码"
                >
                  <svg v-if="!isRefreshingQrcode" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 4V10H7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M23 20V14H17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14L18.36 18.36A9 9 0 0 1 3.51 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <span v-else class="loading-spinner"></span>
                  <span class="refresh">刷新二维码</span>
                </button>
                <p>首次验证通过即注册和光通账号</p>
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
                <el-form :model="form" :rules="rules" ref="formRef"> 
                <el-form-item class="phone" prop="phone">
                  <input v-model="form.phone" type="text" placeholder="请输入手机号">
                  <svg v-if="form.phone" @click="form.phone = ''" class="clear-icon" viewBox="0 0 24 24" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  </svg>
                </el-form-item>
                <el-form-item class="code" v-show="!usePassword" prop="code">
                  <input v-model="form.code" type="text" placeholder="请输入验证码">
                  <button class="get-code" @click="getCode1" :disabled="!canGetCode">{{ codeText }}</button>
                </el-form-item>
                </el-form>
                <div class="readme">
                  <input type="checkbox" v-model="agreed" id="agreeCheck" @change="changeBox">
                  <label for="agreeCheck">已阅读并同意
                    <router-link to="/home/privacy" target="_blank"> 《隐私政策》</router-link>
                  <router-link to="/home/service" target="_blank">《服务协议》</router-link> 
                  </label>

                </div>
                <button class="login-btn" @click="subLogin1">登录</button> 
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
              <el-form :model="form" :rules="rules" ref="formRef">             
                <el-form-item class="phone" prop="phone">
                  <input v-model="form.phone" type="text" placeholder="请输入手机号">
                  <svg v-if="phone" @click="phone = ''" class="clear-icon" viewBox="0 0 24 24" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  </svg>
                </el-form-item>
                <el-form-item class="code" v-show="!usePassword" prop="code">
                  <input v-model="form.code" type="text" placeholder="请输入验证码">
                  <button class="get-code" @click="getCode" :disabled="!canGetCode">{{ codeText }}</button>
                </el-form-item>
                <div class="phone" v-show="usePassword">
                  <input v-model="password" type="password" placeholder="请输入密码">
                </div>
                </el-form>
                <div class="readme">
                  <input type="checkbox" v-model="agreed" id="agreeCheck" @change="changeBox">
                  <label for="agreeCheck">已阅读并同意
                    <router-link to="/home/privacy" target="_blank"> 《隐私政策》</router-link>
                  <router-link to="/home/service" target="_blank">《服务协议》</router-link> 
                  </label>
                  <span class="uselink" v-show="passwordLoginEnabled && !usePassword" @click="usePassword = true"
                    style="font-size: 10px;margin-left: 12px;">切换为密码登录</span>
                  <span class="uselink" v-show="passwordLoginEnabled && usePassword" @click="usePassword = false"
                    style="font-size: 10px;margin-left: 2px;">切换为手机号登录</span>
                </div>
              
                <button class="login-btn" @click="subLogin">登录/注册</button>                
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>

    </div>
    <PromptModel v-model="openModel" @close="close">

    <template #title>
        <div class="delbox">
            <div class="phone">
              请阅读并同意和光通<router-link to="/home/service" target="_blank">《用户协议》</router-link> 
              <router-link to="/home/privacy" target="_blank"> 《隐私政策》</router-link>，<br>允许和光通统一管理本人账号信息
            </div>

            <div class="btnBox">
                <div class="btn goldenBorder close" @click="openModel = false">
                    <span>拒绝</span>
                </div>
                <div class="btn suss" @click="submit">
                    <span>同意</span>
                </div>
            </div>
        </div>
    </template>
    </PromptModel>
  </div>

</template>

<script setup>
import { GetUserDetailAPI, LoginByPasswordCodeAPI, LoginByPhoneCodeAPI,
   SetPhoneCodeAPI,getQrcodeAPI, getCheckScanAPI, GetBindCodeAPI, GetBindAPI, GetScanLoginAPI, GetPasswordLoginEnabledAPI } from '@/apis/user'
import { useUserStore } from '@/stores/user'
import { ref, computed, onMounted, onUnmounted, watch, nextTick, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
let isGettingCode = false 
import PromptModel from '@/components/PromptModel_white1.vue'
const isScanSuccess = ref(false)
const pollingTimer = ref(null) 
const flag = ref(false)
const open = ref(false)
const openModel = ref(false)
const phoneCode = ref(false)
const pollingActive = ref(false)
const formRef = ref()
const qrcode = ref('data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA')
const sceneId = ref('')
const sceneId1 = ref('')
const isRefreshingQrcode = ref(false) // 刷新二维码的加载状态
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

const form = reactive({
  phone:'',
  code:''
})

// 表单校验
const rules = reactive({
    phone: [
        { required: true, message: '请输入手机号', trigger: 'blur' },
        {
            pattern: /^(13[0-9]|14[014-9]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/,
            message: '请输入正确的11位手机号',
            trigger: 'blur'
        }
    ],
    code:[
      { required: true, message: '请输入验证码', trigger: 'blur' },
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

const changeBox = (e) => {
    console.log("多选", e, agreed)
}

onMounted(async()=>{

  // 组件挂载时获取二维码
  try {
  await getQrcode()
  } catch (error) {
    console.error('初始化二维码失败:', error)
    // 初始化失败时，可以显示错误提示，但不阻止组件渲染
  }
  
  // 获取密码登录是否开启的配置
  try {
    const res = await GetPasswordLoginEnabledAPI()
    const data = res.data || res
    if (data && data.enabled !== undefined) {
      passwordLoginEnabled.value = data.enabled
    }
  } catch (error) {
    console.error('获取密码登录配置失败:', error)
    // 如果获取失败，默认使用 false（不开启状态）
    passwordLoginEnabled.value = false
  }
})
onUnmounted(() => {
  if (pollingTimer.value) {
    clearInterval(pollingTimer.value)
    pollingTimer.value = null
    console.log('组件销毁，定时器已清除')
  }
})
//获取二维码
const getQrcode = async(showSuccessMessage = true) => {
  try {
    const oldSceneId = sceneId.value
    
    // 如果已有轮询在进行，先停止
    if (pollingTimer.value) {
      console.log('停止旧轮询，准备生成新二维码 - 旧 sceneId:', oldSceneId)
      stopPolling()
    }
    
    // 传递当前选择的登录类型
    const res = await getQrcodeAPI(activeTab.value)
    
    // 适配 UnifyResponseVO 响应结构：{ code: 200, success: true, data: { sceneId, qrImgUrl, expireSeconds } }
    const qrData = res.data || res // 兼容旧格式，优先使用 data
    if (!qrData || !qrData.sceneId || !qrData.qrImgUrl) {
      throw new Error('二维码生成失败：返回数据无效')
    }
    
    // 更新二维码和场景ID（每次生成都是新的UUID，确保唯一性）
    const newSceneId = qrData.sceneId
    qrcode.value = qrData.qrImgUrl
    sceneId.value = newSceneId
    // 重置绑定用的sceneId，但立即设置为新的 sceneId，确保后续绑定能使用正确的 sceneId
    sceneId1.value = newSceneId
    
    console.log('二维码已刷新:', {
      oldSceneId: oldSceneId,
      newSceneId: newSceneId,
      qrImgUrl: qrData.qrImgUrl
    })
    
    // 如果是从旧二维码刷新，重置绑定状态
    if (oldSceneId && oldSceneId !== newSceneId) {
      phoneCode.value = false
      phone.value = ''
      code.value = ''
      console.log('已重置绑定状态（二维码已刷新）')
    }
    
     // 开始轮询
     startPolling()
    
    if (showSuccessMessage) {
   //   ElMessage.success({ message: '二维码已刷新，请重新扫码', duration: 2000 })
    }
  } catch (error) {
    console.error('获取二维码失败:', error)
    ElMessage.error({ message: error?.message || '二维码生成失败，请稍后重试', duration: 3000 })
    
    // 如果获取失败，尝试重新获取（最多重试3次）
    // 注意：这里不自动重试，让用户手动刷新或等待轮询检测到过期后自动刷新
  }
}

// 手动刷新二维码
const handleRefreshQrcode = async() => {
  if (isRefreshingQrcode.value) {
    return // 防止重复点击
  }
  
  try {
    isRefreshingQrcode.value = true
    await getQrcode(true) // 显示成功提示
  } catch (error) {
    console.error('手动刷新二维码失败:', error)
  } finally {
    isRefreshingQrcode.value = false
  }
}

// 处理登录类型切换（二维码登录）
const handleLoginTypeChange = async(newType) => {
  if (activeTab.value === newType) {
    return // 如果类型没有变化，不处理
  }
  
  activeTab.value = newType
  console.log('登录类型已切换:', newType)
  
  // 切换登录类型时重新生成二维码，确保二维码关联正确的 userType
  try {
    await getQrcode(false) // 不显示成功提示，避免干扰用户体验
  } catch (error) {
    console.error('切换登录类型后生成二维码失败:', error)
    ElMessage.error({ message: '二维码生成失败，请稍后重试', duration: 2000 })
  }
}

const subLogin1 = async() => {

  await validateForm()
  if(agreed.value==false){
    openModel.value = true
    return
  }
  // 确保使用正确的 sceneId：优先使用 sceneId1（扫码后更新的），如果为空则使用当前的 sceneId
  // 这样可以确保刷新二维码后，新的 sceneId 能正确传递到绑定接口
  const bindSceneId = sceneId1.value || sceneId.value
  if (!bindSceneId) {
    ElMessage.error({ message: '二维码信息丢失，请重新扫码', duration: 3000 })
    return
  }
  
  console.log('绑定手机号 - 使用的 sceneId:', bindSceneId, 'sceneId1:', sceneId1.value, 'sceneId:', sceneId.value)
  console.log('绑定手机号 - 当前状态 - phoneCode:', phoneCode.value, 'open:', open.value)
  
  GetBindAPI({ 
      phone: form.phone, 
      code: form.code, 
      sceneId: bindSceneId, 
      userType: activeTab.value  // 传递用户选择的登录入口类型
    }).then(async (res) => {
      console.log('绑定手机号响应:', res)
      
      // ✅ 检查是否成功：响应拦截器返回的是 UnifyResponseVO 格式 { code: 200, message: "...", data: {...} }
      // 如果 code 不是 200，说明有错误
      if (res.code !== undefined && res.code !== 200) {
        // 处理业务错误码
        const errorData = res.data || {}
        const errorCode = errorData.code || res.code
        const errorMessage = res.message || errorData.message || '绑定失败，请重试'
        
        if (errorCode === 'QR_EXPIRED') {
          // 二维码过期，重新生成
          ElMessage.warning({ message: errorMessage || '二维码已过期，正在重新生成...', duration: 2000 })
          await getQrcode()
          phoneCode.value = false // 关闭绑定界面，等待用户重新扫码
          return
        } else if (errorCode === 'NOT_SCANNED') {
          // 用户尚未扫码
          ElMessage.warning({ message: errorMessage || '请先扫描二维码完成扫码操作', duration: 3000 })
          // 不关闭绑定界面，继续轮询等待扫码完成
          if (!pollingTimer.value) {
            startPolling()
          }
          return
        } else {
          // 其他错误
          ElMessage.error({ message: errorMessage, duration: 3000 })
          return
        }
      }
      
      ElMessage.success({ message: res.message || '登录成功' })
      
      // ✅ 从 data 中获取 token（响应拦截器返回的是 UnifyResponseVO 格式）
      // 数据结构: { code: 200, message: "...", data: { access_token: "...", refresh_token: "...", userInfo: {...}, token: "..." } }
      const responseData = res.data || res
      const token = responseData.access_token || responseData.token || res.token
      console.log('绑定成功 - 保存token:', { token, responseData, res, hasUserInfo: !!responseData.userInfo })
      
      if (!token) {
        console.error('绑定成功但未获取到token:', res)
        ElMessage.error({ message: '登录失败：未获取到token', duration: 3000 })
        return
      }
      
      // 先设置 token，这样后续的 GetUserDetailAPI 请求才能带上认证信息
      userStore.setInfo({ 
        token: token,
        refresh_token: responseData.refresh_token || res.refresh_token // refresh_token 可能不存在
      })
      
      // ✅ 如果后端返回了 userInfo，先设置用户信息（这样即使 GetUserDetailAPI 失败，用户也能登录）
      // userInfo 在 data.userInfo.user 中
      if (responseData.userInfo?.user) {
        console.log('绑定成功 - 设置用户信息:', responseData.userInfo.user)
        const currentUserInfo = userStore.userInfo || {}
        userStore.setInfo({
          ...currentUserInfo,
          ...responseData.userInfo.user,
          token: token // 确保 token 被保留
        })
        
        // ✅ 如果 userInfo 中有 currentRole，设置当前角色
        if (responseData.userInfo.user.currentRole) {
          userStore.setCurrentRole(responseData.userInfo.user.currentRole)
        }
      }
      
      // 获取用户信息详情（需要token，所以先设置token）
      // 注意：即使 res.userInfo 存在，也尝试获取完整信息（包含 roles 和 permissions）
      GetUserDetailAPI().then(async (detailRes) => {
        console.log('LoginModel - 获取用户信息:', detailRes);
        // 后端返回的数据结构: { data: { user: {...}, roles: [...], permissions: [...] } }
        // 需要正确合并数据，保留 roles 和 permissions
        const detailData = detailRes.data || detailRes // 兼容不同的响应格式
        if (detailData) {
          // 确保 userInfo 是一个对象，如果为 null 则初始化为空对象
          const currentUserInfo = userStore.userInfo || {}
          
          // 合并用户信息，确保 token 被保留
          userStore.setInfo({ 
            ...currentUserInfo,
            ...(detailData.user || {}),
            token: currentUserInfo.token || detailData.token || token, // 保留 token
            roles: detailData.roles || [],
            permissions: detailData.permissions || []
          })
          
          // 如果currentRole为空，尝试从用户信息中获取或设置默认值
          if (!userStore.currentRole && userStore.roles && userStore.roles.length > 0) {
            // 优先使用用户信息中的currentRole
            if (detailData.user?.currentRole) {
              userStore.setCurrentRole(detailData.user.currentRole)
            } else if (detailData.currentRole) {
              userStore.setCurrentRole(detailData.currentRole)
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
              ...(detailData?.user || {}),
              token: currentUserInfo.token || token,
              roles: detailData?.roles || [],
              permissions: detailData?.permissions || []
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
        
        // ✅ 无论 detailData 是否存在，都要执行跳转逻辑
        // 清理表单和关闭弹窗
        phone.value = ''
        code.value = ''
        emit('update:modelValue', false)
        
        // 等待用户信息更新完成
        await nextTick()
        
        // 基于后端返回的 currentRole 和用户选择的登录入口类型进行跳转
        // ✅ 优先使用 userStore 中的 currentRole，如果没有则从 responseData.userInfo.user.currentRole 获取
        let currentRole = userStore.currentRole?.toUpperCase() || ''
        if (!currentRole && responseData.userInfo?.user?.currentRole) {
          currentRole = responseData.userInfo.user.currentRole.toUpperCase()
          userStore.setCurrentRole(responseData.userInfo.user.currentRole)
        }
        
        // ✅ 如果 currentRole 为空，根据 userType 和 activeTab 设置默认角色
        if (!currentRole) {
          if (responseData.userInfo?.user?.userType === 'recruiter' || activeTab.value === 'recruiter') {
            // 如果用户类型是 recruiter 或用户选择了企业登录，尝试设置为 RECRUITER
            if (userStore.roles && userStore.roles.includes('RECRUITER')) {
              currentRole = 'RECRUITER'
              userStore.setCurrentRole('RECRUITER')
            }
          } else {
            // 否则设置为 JOBSEEKER
            if (userStore.roles && userStore.roles.includes('JOBSEEKER')) {
              currentRole = 'JOBSEEKER'
              userStore.setCurrentRole('JOBSEEKER')
            }
          }
        }
        
        const isRecruiter = currentRole === 'RECRUITER' || currentRole === 'ROLE_RECRUITER'
        const isJobseeker = currentRole === 'JOBSEEKER' || currentRole === 'ROLE_JOBSEEKER'
        const isUser = currentRole === 'USER' || currentRole === 'ROLE_USER'
        
        // ✅ 获取用户选择的登录类型（优先使用后端返回的 userType，否则使用 activeTab）
        const userType = responseData.userInfo?.user?.userType || activeTab.value
        
        console.log('LoginModel - 绑定手机号登录后跳转:', {
          activeTab: activeTab.value,
          userType: userType,
          currentRole: currentRole,
          userStoreCurrentRole: userStore.currentRole,
          isRecruiter,
          isJobseeker,
          isUser,
          status: props.status,
          userInfo: userStore.userInfo,
          roles: userStore.roles
        })
        
        // ✅ 企业端跳转：优先考虑用户选择的登录类型（userType 或 activeTab）
        // 如果用户选择了企业登录（userType === 'recruiter' 或 activeTab === 'recruiter'），跳转到企业端
        // const shouldGoToRecruiter = userType === 'recruiter' || activeTab.value === 'recruiter' || isRecruiter || (isUser && activeTab.value === 'recruiter')
        const shouldGoToRecruiter =  activeTab.value === 'recruiter'
        
        if (shouldGoToRecruiter) {
          console.log('✅ 跳转到企业端:', { userType, activeTab: activeTab.value, isRecruiter, currentRole })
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
        // ✅ 用户端跳转：如果用户选择了求职者登录，或角色是求职者
        else {
          console.log('✅ 跳转到用户端:', { userType, activeTab: activeTab.value, isJobseeker, currentRole })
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
          } else {
            // ✅ 添加默认跳转逻辑（如果 status 不是 0、2、3，默认跳转到职位列表页）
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
          }
        }
      }).catch((error) => {
        console.error('获取用户信息失败:', error)
        // ✅ 如果获取用户信息失败，但已经有 userInfo（从绑定接口返回），仍然可以继续登录流程
        if (userStore.userInfo && userStore.token) {
          console.warn('GetUserDetailAPI 失败，但已有用户信息，继续登录流程')
          
          // 清理表单和关闭弹窗
          phone.value = ''
          code.value = ''
          emit('update:modelValue', false)
          
          // 等待用户信息更新完成
          nextTick().then(() => {
            // ✅ 优先使用 responseData.userInfo.user 中的信息
            const userType = responseData.userInfo?.user?.userType || activeTab.value
            let currentRole = userStore.currentRole?.toUpperCase() || ''
            
            // 如果 currentRole 为空，从 responseData.userInfo.user.currentRole 获取
            if (!currentRole && responseData.userInfo?.user?.currentRole) {
              currentRole = responseData.userInfo.user.currentRole.toUpperCase()
              userStore.setCurrentRole(responseData.userInfo.user.currentRole)
            }
            
            const isRecruiter = currentRole === 'RECRUITER' || currentRole === 'ROLE_RECRUITER'
            const isJobseeker = currentRole === 'JOBSEEKER' || currentRole === 'ROLE_JOBSEEKER'
            const isUser = currentRole === 'USER' || currentRole === 'ROLE_USER'
            
            console.log('GetUserDetailAPI 失败后的跳转判断:', {
              userType,
              activeTab: activeTab.value,
              currentRole,
              isRecruiter,
              isJobseeker,
              isUser
            })
            
            // ✅ 优先考虑用户选择的登录类型（userType 或 activeTab）
            const shouldGoToRecruiter = userType === 'recruiter' || activeTab.value === 'recruiter' || isRecruiter || (isUser && activeTab.value === 'recruiter')
            
            if (shouldGoToRecruiter) {
              console.log('✅ GetUserDetailAPI 失败后跳转到企业端')
              router.push({ path: '/compsystem/home' })
            } else {
              console.log('✅ GetUserDetailAPI 失败后跳转到用户端')
              // 根据 status prop 决定跳转到哪个页面
              if (props.status == 0) {
                router.push({ path: '/position' })
              } else if (props.status == 2) {
                router.push({ path: '/together' })
              } else if (props.status == 3) {
                router.push({ path: '/square' })
              } else {
                router.push({ path: '/position' })
              }
            }
            emit("getInfo", userStore)
          })
        } else {
          ElMessage.error({ message: '获取用户信息失败，请重试', duration: 3000 })
        }
      })
    }).catch(async (error) => {
      console.error('绑定手机号失败:', error)
      
      // 检查错误类型
      // 错误可能来自响应拦截器，检查 error.response.data 或 error.response
      // 注意：响应拦截器会将业务码错误转换为 Error 对象，需要从 error.response.data 中获取 code
      const errorData = error?.response?.data || error?.response || error || {}
      // 优先使用 errorData.code（业务错误码，如 'QR_EXPIRED', 'NOT_SCANNED'）
      // 如果没有，则使用 errorData.status（HTTP状态码或业务码数字）
      const errorCode = errorData.code || (typeof errorData.status === 'string' ? errorData.status : null) || errorData.status
      const errorMessage = errorData.message || error?.message || '绑定失败，请重试'
      
      console.log('绑定手机号错误详情:', {
        error,
        errorData,
        errorCode,
        errorMessage,
        responseData: error?.response?.data,
        bindSceneId: bindSceneId,
        sceneId: sceneId.value,
        sceneId1: sceneId1.value
      })
      
      if (errorCode === 'QR_EXPIRED') {
        // 二维码已过期
        console.log('绑定失败 - QR_EXPIRED，当前 sceneId:', sceneId.value, 'sceneId1:', sceneId1.value, '使用的 bindSceneId:', bindSceneId)
        ElMessage.warning({ message: errorMessage || '二维码已过期，正在重新生成...', duration: 2000 })
        // 重新生成二维码
        await getQrcode()
        // 关闭绑定界面，等待用户重新扫码
        phoneCode.value = false
        phone.value = ''
        code.value = ''
      } else if (errorCode === 'NOT_SCANNED') {
        // 用户尚未扫码（可能是微信回调延迟，或者用户直接尝试绑定）
        console.log('绑定失败 - NOT_SCANNED，当前 sceneId:', sceneId.value, 'sceneId1:', sceneId1.value, '使用的 bindSceneId:', bindSceneId)
        ElMessage.warning({ message: errorMessage || '请先扫描二维码完成扫码操作', duration: 3000 })
        // 不关闭绑定界面，提示用户先扫码
        // 可以继续轮询等待扫码完成
        if (!pollingTimer.value) {
          startPolling()
        }
      } else {
        // 其他错误
        ElMessage.error({ message: errorMessage, duration: 3000 })
      }
 })
}

//绑定手机号返回 
const goback = () => {
  phoneCode.value = false
  open.value = false
}

// 开始轮询检查扫码状态
// const startPolling = async () => {
//   // 先停止旧的，防止多重开启
//   //stopPolling()
//   pollingActive.value = true
  
//   // 定义递归执行函数
//   const pollLoop = async () => {
//     // 每次执行前检查开关，如果已被关闭（比如用户切换了登录方式或已登录），直接退出
//     if (!pollingActive.value || !open.value) return
    
//     try {
//       // 发起请求
//       const ress = await getCheckScanAPI(sceneId.value)
      
//       // 请求回来后，再次检查开关！这步至关重要，防止请求期间用户已登录或离开
//       if (!pollingActive.value || !open.value) return

//       if (ress.sceneId && ress.sceneId != '') {
//         sceneId1.value = ress.sceneId
//       }

//       // 状态判断
//       if (ress.status === 'EXPIRED') {
//         // 过期逻辑：停止当前轮询，获取新码
//         stopPolling() 
//         await getQrcode() // getQrcode 里面会重新触发 startPolling
//         return // 退出当前循环
//       } else if (ress.status === 'SCANNED') {
//         console.log('用户已扫码')
//         // 扫码后继续轮询等待确认，安排下一次
//         pollingTimer.value = setInterval(pollLoop, 1500)
//       } else if (ress.status === 'LOGIN_SUCCESS') {
//         // --- 登录成功逻辑 ---
//         console.log('扫码成功，停止轮询')
//         stopPolling() // 立即停止，不再安排下一次
        
//         // 执行登录API
//         GetScanLoginAPI({
//           sceneId: sceneId.value,
//         }).then(async (res) => {
//              // ... (这里保留你原本的登录成功处理代码，不需要变动) ...
//              // 注意：原本代码里的 stopPolling() 可以删掉，因为上面已经停了，但留着也没事
//         }).catch(err => {
//              // 如果登录接口报错，可能需要恢复轮询或者提示用户
//              console.error(err)
//              ElMessage.error('登录失败，请重新扫码')
//              //以此处业务逻辑为准，是否需要重启轮询
//         })
//       } else if (ress.status === 'NEED_BIND') {
//         stopPolling()
//         handleNeedBind(ress)
//       } else {
//         // 其他状态（如等待中），继续轮询
//         pollingTimer.value = setTimeout(pollLoop, 1500)
//       }
//     } catch (error) {
//       console.error('轮询出错', error)
//       // 出错后通常继续轮询（网络抖动），或者你可以选择停止
//       if (pollingActive.value) {
//         pollingTimer.value = setTimeout(pollLoop, 1500)
//       }
//     }
//   }

//   // 启动第一次执行
//   pollLoop()
// }

const startPolling = () => {
 
    // 如果已经有轮询在运行，先停止它
    if (pollingTimer.value) {
      stopPolling()
      return
    }
      pollingTimer.value = setInterval(async()=>{
        console.log('pollingActive',pollingActive)
       // clearInterval(pollingTimer.value)
        try {
          // 检查轮询是否应该继续（在请求前检查，避免不必要的请求）
          if (open.value == true || !pollingTimer.value) {
            stopPolling()
            return
          }
          console.log('openn', open, phoneCode)
          if (open.value == false && phoneCode.value == true) {
            stopPolling()
            pollingTimer.value = null
            console.warn('轮询停止: 已扫码')
            return
          }
          
          // 检查sceneId是否存在
          if (!sceneId.value) {
            console.warn('轮询停止: sceneId为空')
            stopPolling()
            return
          }
          
        const currentSceneId = sceneId.value
        console.log('轮询检查 - 当前 sceneId:', currentSceneId)
        
        const ress = await getCheckScanAPI(currentSceneId)
        console.log('ress:', ress)
        // 适配 UnifyResponseVO 响应结构：{ code: 200, success: true, data: { status, sceneId, token } }
        // 兼容旧格式，优先使用 data，如果不存在则使用整个响应对象
        if(ress){
            const scanData = ress?.data || ress
            
            // 再次检查轮询是否应该继续（请求后检查，避免处理已停止的轮询结果）
            if (!pollingTimer.value || open.value === true) {
              console.log('轮询已停止或open为true，跳过处理')
              return
            }
            
            // 检查sceneId是否在轮询过程中发生了变化（可能用户刷新了二维码）
            if (sceneId.value !== currentSceneId) {
              console.warn('轮询过程中 sceneId 已变化，停止当前轮询 - 旧:', currentSceneId, '新:', sceneId.value)
              stopPolling()
              return
            }
            
            // 更新 sceneId1：确保刷新二维码后，新的 sceneId 能正确传递到绑定接口
            // 策略：优先使用后端返回的 sceneId，如果没有则使用当前轮询的 sceneId
            // 这样可以确保无论后端返回什么状态，sceneId1 都能正确更新
            if(scanData.sceneId && scanData.sceneId!=''){
              sceneId1.value = scanData.sceneId
            } else if (sceneId.value) {
              // 如果后端没有返回 sceneId，使用当前轮询的 sceneId
              // 这样可以确保刷新二维码后，即使后端还没返回扫码状态，sceneId1 也能正确更新
              sceneId1.value = sceneId.value
            }
            
            console.log('轮询响应:', {
              status: scanData.status,
              sceneId: scanData.sceneId,
              currentSceneId: currentSceneId,
              sceneId1: sceneId1.value,
              message: scanData.message || ress.message
            })
                    // 根据后端返回的状态处理
            if (scanData.status === 'EXPIRED') {
              // 二维码过期，重新获取
              ElMessage.warning({ message: '二维码已过期，正在重新生成...', duration: 2000 })
              stopPolling()
              // 延迟一下再重新获取，避免频繁请求
              await new Promise(resolve => setTimeout(resolve, 500))
              try {
              await getQrcode()
                // getQrcode 内部会重新启动轮询
              } catch (error) {
                console.error('重新生成二维码失败:', error)
                // 如果重新生成失败，等待一段时间后继续轮询（使用旧的sceneId）
                // 这样如果二维码还没真正过期，可以继续使用
                await new Promise(resolve => setTimeout(resolve, 2000))
                if (!pollingTimer.value) {
                  startPolling()
                }
              }
            } else if (scanData.status === 'SCANNED') {
              // 用户已扫码
              console.log('用户已扫码，openId:', scanData.openId)
              // 这里可以显示"已扫码，请确认登录"的提示
              ElMessage.success({ message: '扫码成功，正在登录...' })
              // 确保 sceneId1 已更新
              if(scanData.sceneId && scanData.sceneId!=''){
                sceneId1.value = scanData.sceneId
              } else if (sceneId.value && sceneId.value !== sceneId1.value) {
                sceneId1.value = sceneId.value
              }
              // 继续轮询等待最终结果
            } else if (scanData.status === 'LOGIN_SUCCESS') {
              // 扫码登录成功（老用户直接登录）
              // 注意：checkScan 已经通过 processLoginSuccess 生成了JWT token，记录了日志，激活了角色
              // 这里直接使用返回的 token，不需要再调用 GetScanLoginAPI（避免重复请求）
              console.log('微信扫码登录成功（老用户）:', scanData)
              
              // ✅ 立即停止轮询，避免继续调用接口
              stopPolling()
              
              // ✅ 立即返回，避免继续执行轮询循环中的后续代码
              // 将登录处理逻辑移到异步执行，确保轮询已完全停止
              setTimeout(() => {
                handleScanLoginSuccess(scanData)
              }, 0)
              return // ✅ 立即返回，停止当前轮询循环，避免继续调用 check-scan 接口
            } else if (scanData.status === 'NEED_BIND') {
              // 需要绑定手机号
              console.log('新用户需要绑定手机号，响应数据:', scanData)
              console.log('当前 sceneId 状态 - sceneId:', sceneId.value, 'sceneId1:', sceneId1.value)
              
              // 先停止轮询，避免重复处理
              stopPolling()
              
              // 确保 sceneId1 已更新（在调用 handleNeedBind 之前更新）
              if(scanData.sceneId && scanData.sceneId!=''){
                sceneId1.value = scanData.sceneId
                console.log('NEED_BIND - 更新 sceneId1 为:', sceneId1.value)
              } else if (sceneId.value) {
                sceneId1.value = sceneId.value
                console.log('NEED_BIND - 使用当前 sceneId 更新 sceneId1 为:', sceneId1.value)
              }
              
              // 调用处理函数（handleNeedBind 内部也会停止轮询，但这里已经停止了，所以是安全的）
              handleNeedBind(scanData)
            }
        }else{
          console.log('过期')
          await getQrcode()
        }

      }catch (error) {
        console.error('轮询出错', error)
        // 如果是网络错误或服务器错误，继续轮询
        // 如果是其他错误，可以选择停止轮询或继续
        // 这里选择继续轮询，避免因临时网络问题导致轮询停止
        if (error?.code === 'ECONNABORTED' || error?.message?.includes('timeout')) {
          console.warn('轮询请求超时，继续轮询...')
        }
      }
        }, 1500)

}

  // 停止轮询
const stopPolling = () => {
  pollingActive.value = false
  if (pollingTimer.value) {
    clearInterval(pollingTimer.value)
    pollingTimer.value = null
    console.log('✅ 轮询已停止')
  }
}

// 关闭模态框
const closeModal = async() => {
  console.log('关闭模态框')
   stopPolling()
   pollingActive.value = false // 标记轮询为非活跃状态
  
  // 2. 重置所有响应式状态（避免下次打开异常）
  open.value = false
  phoneCode.value = false
  phone.value = ''
  code.value = ''
  password.value = ''
  agreed.value = false
  codeText.value = '获取验证码'
  canGetCode.value = true
  isGettingCode = false
  isRefreshingQrcode.value = false
  
  // 3. 强制关闭模态框（触发父组件 v-model 更新）
  emit('update:modelValue', false)
  
  // 4. 等待 DOM 更新，确保模态框完全隐藏
  await nextTick()
  console.log('关闭模态框 - 资源清理完成')
}

// 处理扫码登录成功（老用户）
const handleScanLoginSuccess = async (scanData) => {
  try {
    // 从 checkScan 响应中获取 token
    // 注意：checkScan 已经通过 processLoginSuccess 生成了JWT token，这里直接使用
    const token = scanData.token
    console.log('扫码登录成功 - 保存token:', { token, hasToken: !!token })
    
    if (!token) {
      console.error('扫码登录成功但未获取到token:', scanData)
      ElMessage.error({ message: '登录失败：未获取到token', duration: 3000 })
      // 如果 token 不存在，尝试调用 scanLogin 接口作为备用方案
      // 注意：正常情况下 checkScan 应该总是返回 token，这种情况不应该发生
      GetScanLoginAPI({ 
        sceneId: sceneId.value, 
        userType: activeTab.value
      }).then(async (res) => {
        const fallbackToken = res.token || res.data?.token || res.data?.access_token
        if (fallbackToken) {
          // 使用备用方案获取的 token，继续执行登录流程
          userStore.setInfo({ token: fallbackToken })
          // 如果后端返回了 userInfo，先设置用户信息
          if (res.userInfo) {
            const currentUserInfo = userStore.userInfo || {}
            userStore.setInfo({ 
              ...currentUserInfo,
              ...res.userInfo,
              token: fallbackToken
            })
          }
          // 获取用户信息详情（复用正常流程的逻辑）
          GetUserDetailAPI().then(async (detailRes) => {
            if (detailRes.data) {
              const currentUserInfo = userStore.userInfo || {}
              userStore.setInfo({ 
                ...currentUserInfo,
                ...detailRes.data.user,
                token: fallbackToken,
                roles: detailRes.data.roles || [],
                permissions: detailRes.data.permissions || []
              })
            }
            // 清理表单和关闭弹窗
            phone.value = ''
            code.value = ''
            emit('update:modelValue', false)
            await nextTick()
            // 跳转逻辑会在下面统一处理（代码继续执行）
          }).catch(async (error) => {
            console.error('获取用户信息失败:', error)
            if (userStore.token) {
              phone.value = ''
              code.value = ''
              emit('update:modelValue', false)
              await nextTick()
              // 跳转逻辑会在下面统一处理（代码继续执行）
            }
          })
        } else {
          ElMessage.error({ message: '登录失败：无法获取token', duration: 3000 })
        }
      }).catch((error) => {
        console.error('备用登录方案失败:', error)
        ElMessage.error({ message: '登录失败，请重试', duration: 3000 })
      })
      return
    }
    
    // 先设置 token，这样后续的 GetUserDetailAPI 请求才能带上认证信息
    userStore.setInfo({ 
      token: token
    })
    
    // 获取用户信息详情（checkScan 不返回 userInfo，需要通过 GetUserDetailAPI 获取）
    // 注意：这里复用其他登录方式的逻辑
    GetUserDetailAPI().then(async (detailRes) => {
      console.log('LoginModel - 获取用户信息:', detailRes);
      // 后端返回的数据结构: { user: {...}, roles: [...], permissions: [...] }
      // 需要正确合并数据，保留 roles 和 permissions
      if (detailRes.data) {
        // 确保 userInfo 是一个对象，如果为 null 则初始化为空对象
        const currentUserInfo = userStore.userInfo || {}
        
        // 合并用户信息，确保 token 被保留
        userStore.setInfo({ 
          ...currentUserInfo,
          ...detailRes.data.user,
          token: currentUserInfo.token || detailRes.data.token || token, // 保留 token
          roles: detailRes.data.roles || [],
          permissions: detailRes.data.permissions || []
        })
        
        // 如果currentRole为空，尝试从用户信息中获取或设置默认值
        if (!userStore.currentRole && userStore.roles && userStore.roles.length > 0) {
          // 优先使用用户信息中的currentRole
          if (detailRes.data.user?.currentRole) {
            userStore.setCurrentRole(detailRes.data.user.currentRole)
          } else if (detailRes.data.currentRole) {
            userStore.setCurrentRole(detailRes.data.currentRole)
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
            ...(detailRes.data?.user || {}),
            token: currentUserInfo.token || token,
            roles: detailRes.data?.roles || [],
            permissions: detailRes.data?.permissions || []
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

      // 清理表单和关闭弹窗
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
      if (activeTab.value === 'recruiter') {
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
      else if ( activeTab.value === 'jobseeker') {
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
        } else {
          // 默认跳转到职位列表页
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
        }
      }
    }).catch(async (error) => {
      console.error('获取用户信息失败:', error)
      // 即使获取用户信息失败，如果 token 存在，也尝试跳转
      if (userStore.token) {
        phone.value = ''
        code.value = ''
        emit('update:modelValue', false)
        await nextTick()
        
        // 根据登录类型跳转
        if (activeTab.value === 'recruiter') {
          router.push({ path: '/compsystem/home' })
        } else {
          router.push({ path: '/position' })
        }
      } else {
        ElMessage.error({ message: '登录失败：无法获取用户信息', duration: 3000 })
      }
    })
  } catch (error) {
    console.error('处理扫码登录成功时发生错误:', error)
    ElMessage.error({ message: '登录处理失败，请重试', duration: 3000 })
  }
}

// 处理需要绑定手机号
const handleNeedBind = (data) => {
  console.log('handleNeedBind 被调用，data:', data)
  console.log('当前状态 - open:', open.value, 'phoneCode:', phoneCode.value, 'sceneId:', sceneId.value, 'sceneId1:', sceneId1.value)
  
  // 确保 open 为 false（隐藏二维码，显示绑定界面）
  open.value = false
  // 设置 phoneCode 为 true（显示绑定手机号界面）
  phoneCode.value = true
  
  console.log('更新后状态 - open:', open.value, 'phoneCode:', phoneCode.value)
  stopPolling()
  // 注意：轮询已经在调用此函数之前停止了，这里不需要再次停止
  
  // 显示提示信息
  ElMessage.success({ message: '扫码成功，请绑定手机号完成登录', duration: 3000 })
  
  // 确保 sceneId1 已更新（如果 data 中有 sceneId）
  // 注意：sceneId1 已经在调用此函数之前更新了，这里再次确认
  if (data && data.sceneId && data.sceneId !== sceneId1.value) {
    sceneId1.value = data.sceneId
    console.log('handleNeedBind - 更新 sceneId1:', sceneId1.value)
  }
  
  // 强制触发 Vue 的响应式更新（确保页面能正确显示）
  nextTick(() => {
    console.log('handleNeedBind - nextTick 后状态 - open:', open.value, 'phoneCode:', phoneCode.value)
  })
}

const usePassword = ref(false)
// 密码登录是否开启（从系统配置获取）
const passwordLoginEnabled = ref(false)

const emit = defineEmits(['update:modelValue', "getInfo"])



const toggelLoginType = async() => {
  form.phone=''
  form.code=''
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
  console.log('formm', form)
  if (!form.phone || !canGetCode.value) return
  if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(form.phone)) {
    ElMessage.error({ message: '手机号格式有误' })
    return
  }
    // 立即上锁
    isGettingCode = true
  canGetCode.value = false
  codeText.value = '发送中...'
 
  SetPhoneCodeAPI({ phone: form.phone }).then(res => {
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
console.log('formm', form)
if (!form.phone || !canGetCode.value) return
if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(form.phone)) {
  ElMessage.error({ message: '手机号格式有误' })
  return
}
  // 立即上锁
  isGettingCode = true
canGetCode.value = false
codeText.value = '发送中...'

GetBindCodeAPI({ phone: form.phone }).then(res => {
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

//关闭用户服务提示窗
const close = () => {
  openModel.value = false;
  
}

//同意后关闭用户服务提示窗
const submit = () => {
  openModel.value = false;
  agreed.value=true
}

const userStore = useUserStore()

const router = useRouter()
const route = useRoute()
const subLogin = async() => {
  if(form.code==''){
    form.code='123456'
  }
  await validateForm()
  stopPolling()
  console.log("st", props.status)
  if(agreed.value==false){
    openModel.value = true
    return
  }

  if (usePassword.value) {
    if (!form.phone || !password.value) return
  } else {
    if (!form.phone || !form.code) return
  }

  if (!/^1(3\d|4[5-9]|5[0-35-9]|6[2567]|7[0-8]|8\d|9[0-35-9])\d{8}$/.test(form.phone)) {
    ElMessage.error({ message: '手机号格式有误' })
    return
  }

  console.log('987')
  if (!usePassword.value) {
    console.log('98887')
    // 手机验证码登录用户（传递登录入口类型）
    LoginByPhoneCodeAPI({ 
      phone: form.phone, 
      code: form.code, 
      userType: activeTab.value  // 传递用户选择的登录入口类型
    }).then(async (res) => {
      ElMessage.success({ message: res.message })
      
      // 注意：手机验证码登录接口返回 UnifyResponseVO，结构是 { code: 200, data: { access_token: "...", refresh_token: "..." } }
      const token = res.data?.access_token || res.data?.token || res.token
      console.log('手机验证码登录成功 - 保存token:', { token, res })
      
      if (!token) {
        console.error('手机验证码登录成功但未获取到token:', res)
        ElMessage.error({ message: '登录失败：未获取到token', duration: 3000 })
        return
      }
      
      // 先设置 token，这样后续的 GetUserDetailAPI 请求才能带上认证信息
      userStore.setInfo({ 
        token: token,
        refresh_token: res.data?.refresh_token || res.refresh_token
      })
      
      // 获取用户信息详情（需要token，所以先设置token）
      // 注意：总是调用 GetUserDetailAPI，不判断 userStore.userInfo（因为刚设置token时userInfo可能还是空的）
      GetUserDetailAPI().then(async (detailRes) => {
        // 后端返回的数据结构: { user: {...}, roles: [...], permissions: [...] }
        // 需要正确合并数据，保留 roles 和 permissions
        if (detailRes.data) {
          // 确保 userInfo 是一个对象，如果为 null 则初始化为空对象
          const currentUserInfo = userStore.userInfo || {}
          
          // 合并用户信息，确保 token 被保留
          userStore.setInfo({ 
            ...currentUserInfo,
            ...detailRes.data.user,
            token: currentUserInfo.token || detailRes.data.token || token, // 保留 token
            roles: detailRes.data.roles || [],
            permissions: detailRes.data.permissions || []
          })
          
          // 如果currentRole为空，尝试从用户信息中获取或设置默认值
          if (!userStore.currentRole && userStore.roles && userStore.roles.length > 0) {
            // 优先使用用户信息中的currentRole
            if (detailRes.data.user?.currentRole) {
              userStore.setCurrentRole(detailRes.data.user.currentRole)
            } else if (detailRes.data.currentRole) {
              userStore.setCurrentRole(detailRes.data.currentRole)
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
              ...(detailRes.data?.user || {}),
              token: currentUserInfo.token || token,
              roles: detailRes.data?.roles || [],
              permissions: detailRes.data?.permissions || []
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
        
        // 清理表单和关闭弹窗
        phone.value = ''
        code.value = ''
        emit('update:modelValue', false)
        
        // 等待用户信息更新完成
        await nextTick()
        
        // 基于后端返回的 currentRole 和用户选择的登录入口类型进行跳转
        // const currentRole = userStore.currentRole?.toUpperCase() || ''
        // const isRecruiter = currentRole === 'RECRUITER' || currentRole === 'ROLE_RECRUITER'
        // const isJobseeker = currentRole === 'JOBSEEKER' || currentRole === 'ROLE_JOBSEEKER'
        // const isUser = currentRole === 'USER' || currentRole === 'ROLE_USER'
        
        // 企业端跳转（招聘者角色，或USER角色但用户选择了"我要招人"）
        if ( activeTab.value === 'recruiter') {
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
        // ✅ 用户端跳转：如果用户选择了求职者登录，或角色是求职者
        else {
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
      }).catch(async (error) => {
        console.error('LoginModel - 获取用户信息失败:', error)
        // 如果 token 已经设置，允许登录继续（使用已设置的基本信息）
        if (userStore.token) {
          console.warn('LoginModel - token已设置，允许登录继续')
          // 清理表单和关闭弹窗
          phone.value = ''
          code.value = ''
          emit('update:modelValue', false)
          // 跳转逻辑（使用已有的 userInfo，如果有的话）
          await nextTick()
          // const currentRole = userStore.currentRole?.toUpperCase() || ''
          // const isRecruiter = currentRole === 'RECRUITER' || currentRole === 'ROLE_RECRUITER'
          // const isJobseeker = currentRole === 'JOBSEEKER' || currentRole === 'ROLE_JOBSEEKER'
          // const isUser = currentRole === 'USER' || currentRole === 'ROLE_USER'
          if (activeTab.value === 'recruiter') {
            router.push({ path: '/compsystem/home' })
          } else if ( activeTab.value === 'jobseeker' || (!isRecruiter && !isUser)) {
            if (props.status == 0) router.push({ path: '/position' })
            else if (props.status == 2) router.push({ path: '/together' })
            else if (props.status == 3) router.push({ path: '/square' })
          }
        } else {
          ElMessage.error({ message: '获取用户信息失败，请重试', duration: 3000 })
        }
      })
    }).catch((error) => {
      console.error('LoginModel - 手机验证码登录失败:', error)
      ElMessage.error({ message: error.message || '登录失败，请重试', duration: 3000 })
 }) 
  } else {
    form.code = '123456'
    // 密码登录（传递登录入口类型）
    LoginByPasswordCodeAPI({ 
      phone: form.phone, 
      password: password.value, 
      userType: activeTab.value  // 传递用户选择的登录入口类型
    }).then(async (res) => {
      stopPolling()
      ElMessage.success({ message: res.message })
     localStorage.setItem("timers", true)
      // 注意：密码登录接口返回 UnifyResponseVO，结构是 { code: 200, data: { access_token: "...", refresh_token: "..." } }
      const token = res.data?.access_token || res.data?.token || res.token
      console.log('密码登录成功 - 保存token:', { token, res })
      
      if (!token) {
        console.error('密码登录成功但未获取到token:', res)
        ElMessage.error({ message: '登录失败：未获取到token', duration: 3000 })
        return
      }
      
      // 先设置 token，这样后续的 GetUserDetailAPI 请求才能带上认证信息
      userStore.setInfo({ 
        token: token,
        refresh_token: res.data?.refresh_token || res.refresh_token
      })

      // 获取用户信息详情（需要token，所以先设置token）
      // 注意：总是调用 GetUserDetailAPI，不判断 userStore.userInfo（因为刚设置token时userInfo可能还是空的）
      GetUserDetailAPI().then(async (detailRes) => {
          // 后端返回的数据结构: { user: {...}, roles: [...], permissions: [...] }
          // 需要正确合并数据，保留 roles 和 permissions
        if (detailRes.data) {
            // 确保 userInfo 是一个对象，如果为 null 则初始化为空对象
            const currentUserInfo = userStore.userInfo || {}
            
            // 合并用户信息，确保 token 被保留
            userStore.setInfo({ 
              ...currentUserInfo,
            ...detailRes.data.user,
            token: currentUserInfo.token || detailRes.data.token || token, // 保留 token
            roles: detailRes.data.roles || [],
            permissions: detailRes.data.permissions || []
            })
            
            // 如果currentRole为空，尝试从用户信息中获取或设置默认值
            if (!userStore.currentRole && userStore.roles && userStore.roles.length > 0) {
              // 优先使用用户信息中的currentRole
            if (detailRes.data.user?.currentRole) {
              userStore.setCurrentRole(detailRes.data.user.currentRole)
            } else if (detailRes.data.currentRole) {
              userStore.setCurrentRole(detailRes.data.currentRole)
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
              ...(detailRes.data?.user || {}),
              token: currentUserInfo.token || token,
              roles: detailRes.data?.roles || [],
              permissions: detailRes.data?.permissions || []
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
        
        // 清理表单和关闭弹窗
          phone.value = ''
          password.value = ''
          emit('update:modelValue', false)
        
          // 等待用户信息更新完成
          await nextTick()
          
          // 基于后端返回的 currentRole 和用户选择的登录入口类型进行跳转
          // const currentRole = userStore.currentRole?.toUpperCase() || ''
          // const isRecruiter = currentRole === 'RECRUITER' || currentRole === 'ROLE_RECRUITER'
          // const isJobseeker = currentRole === 'JOBSEEKER' || currentRole === 'ROLE_JOBSEEKER'
          // const isUser = currentRole === 'USER' || currentRole === 'ROLE_USER'
          
          // 企业端跳转（招聘者角色，或USER角色但用户选择了"我要招人"）
          if (activeTab.value === 'recruiter') {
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
          else if (activeTab.value === 'jobseeker' || (!isRecruiter && !isUser)) {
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
      }).catch((error) => {
        console.error('LoginModel - 获取用户信息失败:', error)
        // 如果 token 已经设置，允许登录继续（使用已设置的基本信息）
        if (userStore.token) {
          console.warn('LoginModel - token已设置，允许登录继续')
          // 清理表单和关闭弹窗
          phone.value = ''
          password.value = ''
          emit('update:modelValue', false)
          // 跳转逻辑（使用已有的 userInfo，如果有的话）
          nextTick().then(() => {
            // const currentRole = userStore.currentRole?.toUpperCase() || ''
            // const isRecruiter = currentRole === 'RECRUITER' || currentRole === 'ROLE_RECRUITER'
            // const isJobseeker = currentRole === 'JOBSEEKER' || currentRole === 'ROLE_JOBSEEKER'
            // const isUser = currentRole === 'USER' || currentRole === 'ROLE_USER'
            if (activeTab.value === 'recruiter') {
              router.push({ path: '/compsystem/home' })
            } else if (isJobseeker || (isUser && activeTab.value === 'jobseeker') || (!isRecruiter && !isUser)) {
              if (props.status == 0) router.push({ path: '/position' })
              else if (props.status == 2) router.push({ path: '/user' })
              else if (props.status == 3) router.push({ path: '/square' })
            }
            emit("getInfo", userStore)
          })
        } else {
          ElMessage.error({ message: '获取用户信息失败，请重试', duration: 3000 })
        }
      })
    }).catch((error) => {
      console.error('LoginModel - 密码登录失败:', error)
      ElMessage.error({ message: error.message || '登录失败，请重试', duration: 3000 })
    })
  }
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
    width:410px;
    .phone{
        font-size: 16px;
        line-height:24px;
        width: 400px;
        a{
          color:#dfbd81;
          font-weight:bold;
          text-decoration: none !important;
          border:none;
          cursor:pointer !important
          
        }
        a:hover {
          cursor: pointer;
          text-decoration: none; /* 鼠标悬停时显示下划线 */
          border:none;
        }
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
    cursor:pointer !important;
  }
  a:hover{
   
    text-decoration: underline;
    padding-bottom: 1px;    
    line-height: 1;       
  }
  /* 模态框容器 */
  .modal-container {
    position: relative;
    background-color: white;
    border-radius: 16px;
    width: 950px;
    height:520px;
    max-width: 90%;
    /* max-height: 90vh; */
    overflow-y: auto;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  }
  
  /* 关闭按钮 */
  .close-btn {
    position: absolute;
    z-index:99999;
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
      width:382px;
      position:absolute;
      top:78px;
      left:0px;

      .loginType1{
        display: flex;
        background-color: #f2f2f2;
        position: relative;
        margin-bottom: 15px;
        border-radius: 5px;
        border-bottom: 1px solid #eee;
        margin-left: 50px; 
        width:302px;
      }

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
      margin-left: 20px;
    }
    p.small-title{
      position:absolute;
      top:0px;
      left:0;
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

  .refresh-qrcode-btn-bottom {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.41667vw 0.83333vw;
    border-radius: 0.3125vw;
    background-color: #f5f5f5;
    border: 1px solid #e0e0e0;
    cursor: pointer;
    transition: all .3s ease;
    font-size: .72917vw;
    color: #666;
    /*margin-left:44px;*/
    margin-bottom: 0.41667vw;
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
  
  .loginType div, .loginType1 div{
    flex: 1;
    text-align: center;
    padding: 10px 0;
    cursor: pointer;
    color: #252525;
    transition: all 0.3s;
    position: relative;
  }
  
  .loginType .slider~div, .loginType1 .slider~div {
    font-weight: 800;
  }
  
  .loginType div.active, .loginType1 div.active {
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

    a{
      font-size: 12px;
    }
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
  .qrode{
    width:402px; 
    text-align:center;

    .qrcode-container{
      img.wechat{
        width:214px; 
        height:214px
      }
    }

  }
  </style>