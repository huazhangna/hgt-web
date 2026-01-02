<template>
    <div class="content-box" ref="baseCtx">
        <!-- 加载状态 -->
        <div v-if="loading" class="loading-container">
            <div style="text-align: center; padding: 40px;">
                <div style="font-size: 16px; color: #666;">加载中...</div>
            </div>
        </div>
        <!-- 错误状态 -->
        <!-- <div v-else-if="error" class="error-container">
            <div style="text-align: center; padding: 40px;">
                <div style="font-size: 16px; color: #f56c6c; margin-bottom: 20px;">{{ error }}</div>
                <button @click="GetResumeInfo" class="retry-btn">重试</button>
            </div>
        </div> -->
        <!-- 正常内容 -->
        <div class="w" v-else-if="userStore.userInfo && ((userStore.userInfo.user?.hasResume == 1) || (userStore.userInfo.hasResume == 1))">
            <div class="nav-menu">
                <div class="title">
                    简历内容
                </div>
                <div class="nav-bar">
                    <a :class="{ item: true, select: selectItem == '_sub' }"
                        @click="jumpTo('_sub')"><span>个人信息</span></a>
                    <a :class="{ item: true, select: selectItem == '_adv' }"
                        @click="jumpTo('_adv')"><span>个人优势</span></a>
                    <a :class="{ item: true, select: selectItem == '_wantJob' }"
                        @click="jumpTo('_wantJob')"><span>期望职位</span></a>
                    <a :class="{ item: true, select: selectItem == '_jobExperience' }"
                        @click="jumpTo('_jobExperience')"><span>工作经历</span></a>
                    <a :class="{ item: true, select: selectItem == '_projectExperience' }"
                        @click="jumpTo('_projectExperience')"><span>项目经历</span></a>
                    <a :class="{ item: true, select: selectItem == '_education' }"
                        @click="jumpTo('_education')"><span>教育经历</span></a>
                    <!-- <a :class="{ item: true, select: selectItem == '_certificate' }"
                        @click="jumpTo('_certificate')"><span>资格证书</span></a>
                    <a :class="{ item: true, select: selectItem == '_custom' }"
                        @click="jumpTo('_custom')"><span>自定义添加</span></a> -->
                </div>
            </div>
            <div class="fill"></div>
            <div class="user-router-box" ref="resumeCtx">
                <div class="user-card">
                    <div class="title">
                        <div class="navText">我的在线简历</div>
                        <div class="tip">
                            <span class="uselink" @click="preview">预览</span>
                            <!-- <span>|</span>
                            <span>导入现有简历</span> -->
                        </div>
                    </div>
                    <div class="content">
                        <UserSubView id="_sub" @update = "update" v-model="userInfo" />
                        <UserAdvView id="_adv" @update = "update" v-model="userAdv" />
                        <UserWantJobView id="_wantJob"  @currentForm="currentForm3" v-model="userWantJob" />
                        <UserJobExperienceView id="_jobExperience" @status="status" @idd="idd" :jobExperienceList="jobExperienceList" @currentForm="currentForm" v-model="jobExperience" />
                        <UserProjectExperienceView id="_projectExperience" @status="status" @idd="idd1" :projectExperienceList="projectExperienceList"  @currentForm="currentForm1" v-model="projectExperience" />
                        <UserEducationalView id="_education"  @status="status" @idd="idd2" :educationalLists="educationalLists" @currentForm="currentForm2" v-model="educationalList" />
                        <!-- <UserCertificateView id="_certificate" v-model="certificateList" />
                        <UserCustomView id="_custom" v-model="userCustomData" /> -->
                    </div>
                </div>
            </div>
            <div class="right-fill"></div>
            <div class="more">
                <AttachedAdd @delResume = 'delResume' v-model="attachList"></AttachedAdd>
                <!-- <PrivacySettings v-model="userInfo"></PrivacySettings> -->
        
                
            </div>
        </div>
        <div class="block" style="height:auto" v-else>
            <div class="image">
                <div class="title">
                    <span></span>
                    <span>
                   完善简历后，将为您进行 1对1<br>人岗匹配
                </span> 
                </div>
                
            </div>
            <h1>您尚未创建在线简历</h1>
            <!-- <p>完善简历后，平台合伙人将为您进行1对1入岗匹配</p> -->
            <button @click="openReaume=true" class="createResume">立即创建简历</button>
            <ReaumeDrawer @success="success" v-model="openReaume"></ReaumeDrawer>
        <!-- <div style="height:600px" v-else-if="!loading && !error">
            <button @click="createRsume" class="createResume">发布在线简历</button>
        </div>
         -->
        </div>
        
        <!-- 上传弹框 - 移到外面，确保在所有情况下都能显示 -->
        <ResumeUploadModal 
        v-for="(item, index) in modalList" 
            :key="item.id || index"
            @fileChange="fileChange"
        @close="handleClose(index)"
        v-model="fileList"
      />
        
        <el-drawer class="roundedDrawer" size="50%" v-model="openDrawer">
            <UserResume></UserResume>
        </el-drawer>
        <FooterView></FooterView>
        <!-- 简历完整度提醒已移除 -->
    </div>
</template>

<script setup>
import { ref, onMounted, reactive, onUnmounted, onBeforeUnmount, provide, toRaw, nextTick } from 'vue';
import UserSubView from './components/UserSubView.vue';
import UserAdvView from './components/UserAdvView.vue';
import UserWantJobView from './components/UserWantJobView.vue';
import UserJobExperienceView from './components/UserJobExperienceView.vue';
import UserProjectExperienceView from './components/UserProjectExperienceView.vue';
import UserEducationalView from './components/UserEducationalView.vue';
import UserCertificateView from './components/UserCertificateView.vue';
import UserResume from './components/UserResumeDraswer.vue';
import ReaumeDrawer from '@/views/Other/Resume/ReaumeDrawer.vue';
import ResumeUploadModal from './components/ResumeUploadModal.vue';
// promptModel 已移除（简历完整度提醒功能已移除）
import { GetResumeAPI, UpdateResumeAPI, 
    saveWorkExperiences, getResumeDetail, 
    delWorkExperiences, saveProjectExperiences, 
    getProjectDetail, delProjectExperiences, 
    saveEducationExperiences, getAllEducations,
     delEducation, UpdatePositionAPI, UploadResume,
     GetAttachListAPI, getDefaultResumeAPI} from '@/apis/user'
import { ElMessage } from 'element-plus'
const state = ref(0)
const openReaume = ref(false)
const openModel = ref(false)
const emit = defineEmits(['jobExperienceList', 'projectExperienceList'])
const userInfo = ref({})
import { useUserStore } from '@/stores/user';
const userStore = useUserStore()
console.log("userStore", userStore)
const userAdv = reactive({
    content : ""
})
const jobExperience = reactive({})
const jobExperienceList = ref([])
const projectExperienceList = ref([])
const projectExperience = ref([])
const educationalList  = ref([])
const educationalLists  = ref([])
const attachList = ref([])
const userWantJob = ref({})
const openDrawer = ref(false)
// 存储所有弹框的实例（数组长度即为弹框数量）
const modalList = ref([]);
// if(userStore){
//     userInfo.value = userStore.userInfo
//         console.log("存在", userStore, userStore.userInfo)
// }
// 简历完整度检查功能已移除

// 状态检查（已简化：不再显示完整度提醒）
const status = (e) => {
    state.value = e
    // 移除完整度提醒功能
}

// goToSection 函数已移除（简历完整度提醒功能已移除）
// 图片素材
import work_1 from '@/assets/images/作品图1@2x.png'
import work_2 from '@/assets/images/作品图2@2x.png'
import work_3 from '@/assets/images/作品图3@2x.png'
import UserCustomView from './components/userCustomView.vue';
import AttachedAdd from './components/AttachedAdd.vue';
import PrivacySettings from './components/PrivacySettings.vue';
import { useRouter } from 'vue-router';

const fileList = ref([]);
const selectItem = ref('')
const jumpIng = ref(false)
let timer = null
let offsetCount = 0;
// 组件挂载状态
const isMounted = ref(false)
// 组件
const baseCtx = ref(null)
const router = useRouter()
// 加载状态
const loading = ref(false)
const uploading = ref(false)
const error = ref(null)
const setRefTo = [
    '_sub',
    '_adv',
    '_wantJob',
    '_jobExperience',
    '_projectExperience',
    '_education',
    // '_certificate',
    // '_custom'
]

const createRsume = () => {
    // 在路由导航前设置卸载标志，防止组件更新
    isMounted.value = false
    router.push('/position')
}

//打开弹框
const openNewModal = () => {
    console.log("打开上传弹框")
    // 检查是否已有弹框打开，避免重复打开
    if (modalList.value.length === 0) {
        modalList.value = [{ id: Date.now() }]; // 用时间戳做唯一标识
        console.log("modalList", modalList.value)
    }
}
provide("openNewModal", openNewModal)
const handleClose = (index) => {
  // 关闭指定索引的弹窗，或关闭所有弹窗
  if (typeof index === 'number') {
    modalList.value.splice(index, 1)
  } else {
    modalList.value = []
  }
  // 关闭弹窗时清空文件列表
  fileList.value = [];
};
// 实现目标跳转（优化：添加DOM元素存在性检查和错误处理，防止组件卸载后执行）
const jumpTo = (id) => {
    
    // 清除之前的定时器
    if (timer) {
        clearTimeout(timer);
        timer = null;
    }
    
    jumpIng.value = true;
    selectItem.value = id;
    
    // 使用setTimeout确保在下一个事件循环中执行
    setTimeout(() => {
        try {
            const element = document.getElementById(id);
            if (element) {
                console.log('找到元素，执行滚动');
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                console.warn('未找到元素:', id);
            }
        } catch (error) {
            console.error('滚动错误:', error);
        } finally {
            // 延迟一点重置状态，避免快速连续点击
            timer = setTimeout(() => {
                jumpIng.value = false;
                timer = null;
            }, 300);
        }
    }, 10); // 10ms延迟确保DOM更新
};
// const jumpTo = (id) => {
//     if (!id) return
    
//     // 检查组件是否已挂载
//     if (!isMounted.value) return
    
//     // 检查 baseCtx 是否存在
//     if (!baseCtx.value) {
//         return
//     }
    
//     // 清除之前的定时器
//     if (timer) {
//         clearTimeout(timer)
//         timer = null
//     }
    
//     jumpIng.value = true
    
//     try {
//         // 使用 nextTick 确保 DOM 已渲染
//         nextTick(() => {
//             try {
//                 // 再次检查组件挂载状态
//                 if (!isMounted.value) {
//                     jumpIng.value = false
//                     return
//                 }
                
//                 // 再次检查 baseCtx（可能在 nextTick 期间被卸载）
//                 if (!baseCtx.value) {
//                     jumpIng.value = false
//                     return
//                 }
                
//                 // 检查组件是否还在挂载状态
//                 if (!baseCtx.value.parentNode && baseCtx.value !== document.body) {
//                     jumpIng.value = false
//                     return
//                 }
                
//                 const dom = document.querySelector(`#${id}`)
//                 if (!dom) {
//                     // 静默处理，不输出警告（可能是路由跳转导致的正常情况）
//                     jumpIng.value = false
//                     return
//                 }
                
//                 // 检查元素是否还在 DOM 中
//                 if (!dom.parentNode) {
//                     jumpIng.value = false
//                     return
//                 }
                
//                 // 再次检查组件挂载状态和 baseCtx 是否仍然有效
//                 if (!isMounted.value || !baseCtx.value || typeof baseCtx.value.scrollTo !== 'function') {
//                     jumpIng.value = false
//                     return
//                 }
                
//                 selectItem.value = id
                
//                 // 计算目标元素相对于滚动容器的位置
//                 const containerRect = baseCtx.value.getBoundingClientRect()
//                 const targetRect = dom.getBoundingClientRect()
//                 const scrollTop = baseCtx.value.scrollTop
//                 const targetTop = scrollTop + (targetRect.top - containerRect.top) - 10
                
//                 baseCtx.value.scrollTo({
//                     top: targetTop,
//                     behavior: 'smooth'
//                 })
                
//                 timer = setTimeout(() => {
//                     if (isMounted.value && jumpIng.value) {
//                         jumpIng.value = false
//                     }
//                     timer = null
//                 }, 800)
//             } catch (error) {
//                 // 静默处理错误，避免在组件卸载时输出错误
//                 jumpIng.value = false
//             }
//         })
//     } catch (error) {
//         // 静默处理错误
//         jumpIng.value = false
//     }
// }
// 获取每个下标的位置区域（优化：添加DOM元素存在性检查和错误处理）
const getDomScrollLocal = (val) => {
    // 检查组件是否已挂载
    if (!isMounted.value) return
    // 检查 baseCtx 是否存在且有效
    if (!baseCtx.value) return
    
    try {
        // 再次检查 baseCtx 是否仍然在 DOM 中
        if (!baseCtx.value.parentNode && baseCtx.value !== document.body) {
            return
        }
        
        const offsetInfo = setRefTo
            .map((keys) => { 
                try {
                    // 再次检查组件挂载状态
                    if (!isMounted.value) return null
                    
                    const element = document.querySelector(`#${keys}`)
                    // 检查元素是否存在且在 DOM 中
                    if (element != null && element.parentNode != null && element.offsetTop != null) {
                        return {
                            name: keys,
                            offset: element.offsetTop
                        }
                    }
                } catch (error) {
                    // 忽略单个元素查询错误
                    return null
                }
                return null
            })
            .filter(item => item !== null) // 过滤掉 null 值
        
        if (offsetInfo.length === 0) return
        
        // 最后一次检查组件挂载状态
        if (!isMounted.value) return
        
        const data = offsetInfo.reverse().find((item) => item && val + 10 > item.offset)
        if (data != null) {
            if (selectItem.value == data.name) return
            selectItem.value = data.name        
        }
    } catch (error) {
        // 静默处理错误，避免影响滚动功能
        if (isMounted.value) {
            console.warn('获取滚动位置失败:', error)
        }
    }
}


// 滚动事件处理函数（用于正确清理，添加错误处理）
const handleScroll = (e) => {
    // 检查组件是否已挂载
    if (!isMounted.value) return
    if (jumpIng.value) return
    
    try {
        // 检查事件目标是否有效
        if (!e || !e.target) return
        
        // 检查 baseCtx 是否仍然有效
        if (!baseCtx.value) return
        
        // 检查元素是否还在 DOM 中
        if (!e.target.parentNode && e.target !== document.body) {
            return
        }
        
        // 再次检查组件挂载状态
        if (!isMounted.value) return
        
        getDomScrollLocal(e.target.scrollTop)
    } catch (error) {
        // 静默处理滚动事件错误
        if (isMounted.value) {
            console.warn('滚动事件处理失败:', error)
        }
    }
}

onMounted(() => {
    if (baseCtx.value) {
        baseCtx.value.addEventListener('scroll', handleScroll)
    }
    GetResumeInfo()
})
//预览
const preview = () => {
    openDrawer.value = true 
}
// 并行加载关联数据
const loadResumeRelatedData = async (resumeId) => {
    try {
        const [workExp, projectExp, education, attachments] = await Promise.all([
            getResumeDetail(resumeId),
            getProjectDetail(resumeId),
            getAllEducations(resumeId),
            GetAttachListAPI(resumeId)
        ])
        
        // 从简历详情中提取工作经历列表
        if (workExp.data && workExp.data.workExperienceVOs && Array.isArray(workExp.data.workExperienceVOs)) {
            jobExperienceList.value = workExp.data.workExperienceVOs.map(item => ({
                ...item,
                // 确保日期格式正确
                startDate: item.startDate ? String(item.startDate).substring(0, 10) : '',
                endDate: item.endDate ? String(item.endDate).substring(0, 10) : ''
            }))
        } else {
            jobExperienceList.value = []
        }
        
        // 从简历详情中提取项目经历列表
        if (workExp.data && workExp.data.projectExperienceVOs && Array.isArray(workExp.data.projectExperienceVOs)) {
            projectExperienceList.value = workExp.data.projectExperienceVOs.map(item => ({
                ...item,
                // 确保日期格式正确
                startDate: item.startDate ? String(item.startDate).substring(0, 10) : '',
                endDate: item.endDate ? String(item.endDate).substring(0, 10) : ''
            }))
        } else if (projectExp.data && Array.isArray(projectExp.data)) {
            projectExperienceList.value = projectExp.data
        } else {
            projectExperienceList.value = []
        }
        
        // 教育经历
        if (education.data && Array.isArray(education.data)) {
            educationalLists.value = education.data.map(item => ({
                ...item,
                // 格式化教育经历日期
                enrollmentDate: item.enrollmentDate ? String(item.enrollmentDate).substring(0, 10) : '',
                graduationDate: item.graduationDate ? String(item.graduationDate).substring(0, 10) : ''
            }))
        } else {
            educationalLists.value = []
        }
        
        // 附件列表
        attachList.value = attachments.data || []
        
        emit('jobExperienceList', jobExperienceList)
        emit('projectExperienceList', projectExperienceList)
    } catch (err) {
        console.error('加载简历关联数据失败:', err)
        ElMessage.warning('部分数据加载失败，请刷新重试')
    }
}

// 将workYears枚举值转换为显示文本
const convertWorkYearsToText = (workYears) => {
    if (!workYears) return ''
    const workYearsMap = {
        'LESS_THAN_ONE': '不足一年',
        'ONE_TO_TWO': '1-2年',
        'TWO_TO_THREE': '2-3年',
        'THREE_TO_FIVE': '3-5年',
        'FIVE_TO_EIGHT': '5-8年',
        'EIGHT_TO_TEN': '8-10年',
        'MORE_THAN_TEN': '10年以上'
    }
    return workYearsMap[workYears] || workYears
}

// 将workYears转换为startJobTime（用于计算显示）
const convertWorkYearsToStartDate = (workYears) => {
    if (!workYears) return null
    const currentDate = new Date()
    const yearsMap = {
        'LESS_THAN_ONE': 0,
        'ONE_TO_TWO': 1,
        'TWO_TO_THREE': 2,
        'THREE_TO_FIVE': 3,
        'FIVE_TO_EIGHT': 5,
        'EIGHT_TO_TEN': 8,
        'MORE_THAN_TEN': 10
    }
    const years = yearsMap[workYears] || 0
    if (years === 0) return null
    
    const startDate = new Date(currentDate)
    startDate.setFullYear(currentDate.getFullYear() - years)
    return startDate.toISOString().split('T')[0] // 返回 YYYY-MM-DD 格式
}

//获取简历信息（优化：直接使用接口返回的完整数据，避免重复API调用）
const GetResumeInfo = async() => {
    loading.value = true
    error.value = null
    
    try {
        // 优先使用默认简历API（该接口已返回完整数据）
        const res = await getDefaultResumeAPI()
        
        if (!res.data) {
            // 如果没有默认简历，尝试获取用户的第一份简历
            const userId = userStore.userInfo?.id || userStore.userInfo?.user?.id
            if (!userId) {
                throw new Error('无法获取用户ID，请重新登录')
            }
            
            const resumeListRes = await GetResumeAPI(userId)
            if (!resumeListRes.data?.records || resumeListRes.data.records.length === 0) {
               // throw new Error('未找到简历信息')
               return
            }
            userInfo.value = resumeListRes.data.records[0]
        } else {
            userInfo.value = res.data
            
            // 直接使用接口返回的关联数据（避免重复API调用）
            if (res.data.workExperienceVOs && Array.isArray(res.data.workExperienceVOs)) {
                jobExperienceList.value = res.data.workExperienceVOs.map(item => ({
                    ...item,
                    // 确保日期格式正确
                    startDate: item.startDate ? String(item.startDate).substring(0, 10) : '',
                    endDate: item.endDate ? String(item.endDate).substring(0, 10) : ''
                }))
            }
            
            if (res.data.projectExperienceVOs && Array.isArray(res.data.projectExperienceVOs)) {
                projectExperienceList.value = res.data.projectExperienceVOs
            }
            
            if (res.data.educationInfoVOs && Array.isArray(res.data.educationInfoVOs)) {
                educationalLists.value = res.data.educationInfoVOs.map(item => ({
                    ...item,
                    // 格式化教育经历日期
                    enrollmentDate: item.enrollmentDate ? String(item.enrollmentDate).substring(0, 10) : '',
                    graduationDate: item.graduationDate ? String(item.graduationDate).substring(0, 10) : ''
                }))
            }
        }
        
        // 修复条件判断：使用 && 而不是 ||
        if (userInfo.value != null && userInfo.value != undefined && userInfo.value.resumeId) {
            // 映射基本信息（确保所有字段都正确映射）
            userAdv.content = userInfo.value.personalAdvantage || ''
            userAdv.resumeId = userInfo.value.resumeId
            
            // 映射工作经历、项目经历、教育经历
            jobExperience.resumeId = userInfo.value.resumeId
            projectExperience.resumeId = userInfo.value.resumeId
            educationalList.resumeId = userInfo.value.resumeId
            
            // 映射期望职位信息
            userWantJob.value.userId = userInfo.value.userId
            userWantJob.value.resumeId = userInfo.value.resumeId
            userWantJob.value.workType = userInfo.value.workType
            userWantJob.value.expectedPosition = userInfo.value.expectedPosition
            userWantJob.value.expectedSalaryMin = userInfo.value.expectedSalaryMin
            userWantJob.value.expectedSalaryMax = userInfo.value.expectedSalaryMax
            userWantJob.value.expectedWorkCity = userInfo.value.expectedWorkCity
            userWantJob.value['positionTags'] = userInfo.value.expectedPosition
            
            // 确保userInfo包含所有必要字段，用于UserSubView组件显示
            // 这些字段会通过v-model传递给UserSubView组件
            if (!userInfo.value.workYears && userInfo.value.workYears !== '') {
                // 如果接口返回了workYears，确保它被包含在userInfo中
                // userInfo已经包含了所有返回的字段，这里只是确保完整性
            }
            
            // 如果接口返回的数据中没有关联数据，则调用API加载
            if (!res.data || (!res.data.workExperienceVOs && !res.data.educationInfoVOs && !res.data.projectExperienceVOs)) {
                await loadResumeRelatedData(userInfo.value.resumeId)
            } else {
                // 如果接口已返回数据，直接使用返回的附件列表，避免重复请求
                if (res.data.attachments && Array.isArray(res.data.attachments)) {
                    attachList.value = res.data.attachments
                } else {
                    // 如果接口没有返回附件列表，才调用API获取
                    try {
                        const attachmentsRes = await GetAttachListAPI(userInfo.value.resumeId)
                        attachList.value = attachmentsRes.data || []
                    } catch (err) {
                        console.error('获取附件列表失败:', err)
                        attachList.value = []
                    }
                }
            }
        } else {
            throw new Error('简历数据不完整')
        }
    } catch (err) {
        error.value = err.message || '加载简历信息失败'
        ElMessage.error(error.value)
        console.error('获取简历信息失败:', err)
    } finally {
        loading.value = false
    }
}

// 获取简历附件列表
const getAttachList = async(resumeId) => {
    try {
        const res = await GetAttachListAPI(resumeId)
        attachList.value = res.data || []
    } catch (err) {
        console.error('获取附件列表失败:', err)
        ElMessage.warning('获取附件列表失败')
    }
}

//附件上传（优化：并发控制，批量上传）
const fileChange = async(e) => {
    const files = Array.from(e.target.files)
    if (files.length === 0) return

    const maxSize = 20 * 1024 * 1024 // 20M限制
    const maxTotal = 3 // 最多3个文件
    // const resumeId = userInfo.value?.resumeId
    
    // if (!resumeId) {
    //     ElMessage.error('简历ID不存在，无法上传附件')
    //     return
    // }
    
    // 检查文件数量限制
    if (attachList.value.length + files.length > maxTotal) {
        ElMessage.warning(`最多只能上传${maxTotal}个文件，当前已有${attachList.value.length}个`)
        e.target.value = ''
        return
    }
    
    // 校验文件大小
    const validFiles = []
    for (const file of files) {
        if (file.size > maxSize) {
            ElMessage.warning(`文件"${file.name}"大小超过20M，已跳过`)
            continue
        }
        validFiles.push(file)
    }
    
    if (validFiles.length === 0) {
        e.target.value = ''
        return
    }
    
    uploading.value = true
    console.log('e上传', e)
    try {
        // 并发上传所有文件
        const uploadPromises = validFiles.map(async (file) => {
            const form = {
                value: {
                    file: file,
                    resumeId: e.target.resumeId,
                    attachmentType: "RESUME"
                }
            }
            return await UploadResume(form)
        })
        
        const results = await Promise.all(uploadPromises)
        console.log('上传结果:', results)
        
        // 检查上传结果，成功条件：code === 200 或 businessCode === 200
        const successResults = results.filter(r => {
            if (!r) return false
            // 检查多种成功条件
            const isSuccess = r.code === 200 || r.businessCode === 200 || (r.data && (r.code === 200 || r.businessCode === 200))
            console.log('文件上传结果检查:', { code: r.code, businessCode: r.businessCode, hasData: !!r.data, isSuccess })
            return isSuccess
        })
        
        const successCount = successResults.length
        const failCount = validFiles.length - successCount
        
        if (successCount > 0) {
            ElMessage.success(`成功上传${successCount}个文件`)
            // 只刷新附件列表，不刷新全部数据
            await getAttachList( e.target.resumeId)
            // 清空文件列表，因为文件已经上传成功
            fileList.value = []
            // 关闭上传弹框
            modalList.value = []
        }
        
        if (failCount > 0) {
            ElMessage.warning(`${failCount}个文件上传失败，请重试`)
        }
    } catch (err) {
        console.error('文件上传失败:', err)
        ElMessage.error('文件上传失败，请重试')
    } finally {
        uploading.value = false
        e.target.value = '' // 清空输入框
    }
}

//删除附件简历（优化：只刷新附件列表）
const delResume = () => {
    if (userInfo.value?.resumeId) {
        getAttachList(userInfo.value.resumeId)
    }
}
// 辅助函数：格式化文件大小
const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + 'B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + 'KB';
  return (bytes / (1024 * 1024)).toFixed(1) + 'MB';
};
//工作经历（保留用于单独刷新）
const GetJobExperience = async(resumeId) => {
    try {
        const res = await getResumeDetail(resumeId)
        console.log('获取工作经历响应:', res)
        
        // 从返回的简历数据中提取工作经历列表
        if (res && res.data && res.data.workExperienceVOs && Array.isArray(res.data.workExperienceVOs)) {
            jobExperienceList.value = res.data.workExperienceVOs.map(item => ({
                ...item,
                // 确保日期格式正确
                startDate: item.startDate ? String(item.startDate).substring(0, 10) : '',
                endDate: item.endDate ? String(item.endDate).substring(0, 10) : ''
            }))
            console.log('工作经历列表已更新:', jobExperienceList.value)
        } else {
            // 如果接口返回的数据格式不同，尝试其他方式
            if (res && res.data && Array.isArray(res.data)) {
                jobExperienceList.value = res.data.map(item => ({
                    ...item,
                    startDate: item.startDate ? String(item.startDate).substring(0, 10) : '',
                    endDate: item.endDate ? String(item.endDate).substring(0, 10) : ''
                }))
            } else {
                jobExperienceList.value = []
                console.warn('工作经历数据格式异常:', res)
            }
        }
        
        // 触发事件，通知子组件更新（如果需要）
        // emit('jobExperienceList', jobExperienceList)
        // 由于使用了 props 传递，Vue 会自动响应式更新，不需要手动 emit
    } catch (err) {
        console.error('获取工作经历失败:', err)
        ElMessage.warning('获取工作经历失败')
        jobExperienceList.value = []
    }
}

//项目经历（保留用于单独刷新）
const GetProjectExperience = async(resumeId) => {
    try {
        const res = await getProjectDetail(resumeId)
        projectExperienceList.value = res.data || []
        emit('projectExperienceList', projectExperienceList)
    } catch (err) {
        console.error('获取项目经历失败:', err)
        ElMessage.warning('获取项目经历失败')
    }
}
onBeforeUnmount(() => {
    // 立即设置卸载标志，阻止所有后续更新
    isMounted.value = false
    
    // 清理滚动事件监听器
    if (baseCtx.value) {
        baseCtx.value.removeEventListener('scroll', handleScroll)
    }
    
    // 清理定时器
    if (timer) {
        clearTimeout(timer)
        timer = null
    }
})

onUnmounted(() => {
    // 确保标志已设置
    isMounted.value = false
    
    // 再次清理（双重保险）
    if (baseCtx.value) {
        baseCtx.value.removeEventListener('scroll', handleScroll)
    }
    if (timer) {
        clearTimeout(timer)
        timer = null
    }
})

// const userAdv = ref({
//     content: GetResumeInfo().userInfo.value.personalAdvantage
// })

// const userWantJob = ref([
//     {
//         id: 1,
//         type: '全职',
//         job: '其他职业',
//         salaryUp: '15k',
//         salaryDown: '10k',
//         city: ''
//     }
// ])

//更新个人信息
const update = async(e) => {
    try {
        const res = await UpdateResumeAPI(e)
        if (res && res.message) {
            ElMessage.success(res.message)
        } else {
            ElMessage.success('更新成功')
        }
        // 更新本地状态，避免全量刷新
        if (res && res.data) {
            Object.assign(userInfo.value, res.data)
        }
    } catch (err) {
        console.error('更新个人信息失败:', err)
        ElMessage.error('更新失败，请重试')
    }
}

//更新期望职位（优化：避免全量刷新）
const currentForm3 = async(e) => {
    try {
        const res = await UpdatePositionAPI(e)
        ElMessage.success(res?.message || '更新成功')
        
        // 只更新期望职位相关字段，避免全量刷新
        if (userWantJob.value && e) {
            if (e.value) {
                userWantJob.value.workType = e.value.workType
                userWantJob.value.expectedPosition = e.value.positionTags
                userWantJob.value.expectedSalaryMin = e.value.expectedSalaryMin
                userWantJob.value.expectedSalaryMax = e.value.expectedSalaryMax
                userWantJob.value.expectedWorkCity = e.value.expectedWorkCity
            }
        }
    } catch (err) {
        console.error('更新期望职位失败:', err)
        ElMessage.error('更新失败，请重试')
    }
}
//工作经历
const currentForm = async(e) =>{
    try {
        console.log("保存工作经历", e)
        const res = await saveWorkExperiences(jobExperience.resumeId, e)
        ElMessage({
            message: res.message || '保存成功',
            type: 'success',
        })
        // 重新加载工作经历列表，确保显示最新数据
        await GetJobExperience(jobExperience.resumeId)
        console.log("保存工作经历成功", res)
    } catch (err) {
        console.error('保存工作经历失败:', err)
        ElMessage.error('保存失败，请重试')
    }
}
//项目经历
const currentForm1 = async(e) =>{
    console.log("项目经历", e)
   const res = await saveProjectExperiences(projectExperience.resumeId, e)
   ElMessage({
        message: res.message,
        type: 'success',
     })
     GetProjectExperience(projectExperience.resumeId)
   console.log("res", res)
}

//删除工作经历
const idd = async(e) =>{
    try {
        const res = await delWorkExperiences(e)
        ElMessage({
            message: res.message || '删除成功',
            type: 'success',
        })
        // 重新加载工作经历列表，确保显示最新数据
        await GetJobExperience(jobExperience.resumeId)
        console.log("删除工作经历成功", e)
    } catch (err) {
        console.error('删除工作经历失败:', err)
        ElMessage.error('删除失败，请重试')
    }
}
//删除项目经历
const idd1 = async(e) =>{
    try {
        // e 是项目经历的 id（从 UserProjectExperienceView 组件传递过来）
        const res = await delProjectExperiences(e)
        ElMessage({
            message: res.message || '删除成功',
            type: 'success',
        })
        // 重新加载项目经历列表，确保显示最新数据
        await GetProjectExperience(projectExperience.resumeId)
        console.log("删除项目经历成功", e)
    } catch (err) {
        console.error('删除项目经历失败:', err)
        ElMessage.error('删除失败，请重试')
    }
}

//保存教育经历（优化：局部更新）
const currentForm2 = async(e) => {
    try {
        const res = await saveEducationExperiences(educationalList.resumeId, e)
        ElMessage.success(res?.message || '保存成功')
        
        // 局部更新
        if (res && res.data && res.data.length > 0) {
            const rawData = toRaw(e)
            if (rawData.value && rawData.value.id) {
                // 更新
                const index = educationalLists.value.findIndex(item => item.id === rawData.value.id)
                if (index !== -1) {
                    educationalLists.value[index] = res.data[0]
                    // 格式化日期
                    if (educationalLists.value[index].enrollmentDate) {
                        educationalLists.value[index].enrollmentDate = String(educationalLists.value[index].enrollmentDate).substring(0, 10)
                    }
                    if (educationalLists.value[index].graduationDate) {
                        educationalLists.value[index].graduationDate = String(educationalLists.value[index].graduationDate).substring(0, 10)
                    }
                }
            } else {
                // 新增
                res.data.forEach(item => {
                    if (item.enrollmentDate) {
                        item.enrollmentDate = String(item.enrollmentDate).substring(0, 10)
                    }
                    if (item.graduationDate) {
                        item.graduationDate = String(item.graduationDate).substring(0, 10)
                    }
                })
                educationalLists.value.push(...res.data)
            }
        } else {
            await GetAllEducationsList(educationalList.resumeId)
        }
    } catch (err) {
        console.error('保存教育经历失败:', err)
        ElMessage.error('保存失败，请重试')
    }
}

//获取教育经历信息
const GetAllEducationsList = async(resumeId) => {
    try {
        const res = await getAllEducations(resumeId)
        educationalLists.value = res.data || []
   
        // 格式化日期
        educationalLists.value.forEach(item => {
            if (item.enrollmentDate) {
                item.enrollmentDate = String(item.enrollmentDate).substring(0, 10)
            }
            if (item.graduationDate) {
                item.graduationDate = String(item.graduationDate).substring(0, 10)
            }
        })
    } catch (err) {
        console.error('获取教育经历失败:', err)
        ElMessage.warning('获取教育经历失败')
    }
}

//删除教育经历（优化：局部更新）
const idd2 = async(obj) => {
    try {
        const res = await delEducation(obj.id)
        ElMessage.success(res?.message || '删除成功')
        
        // 从列表中移除
      const rrs = await GetAllEducationsList(obj.resumeId)
      console.log("rrs", rrs)
    } catch (err) {
        console.error('删除教育经历失败:', err)
        ElMessage.error('删除失败，请重试')
    }
}
// const jobExperience = ref([
//     {
//         id: 1,
//         company: '西安快小手科技有限公司',
//         job: '项目经理',
//         startTime: '2022-08',
//         lastTime: '今',
//         department: '',
//         content: '1.负责快小手相关业务用户体验设计工作\n2.参与项目前期需求分析，对产品需求有清晰准确的理 解和把握，能够完成重要复杂项目的界面设计并推动落地\n3.跟进用户诉求完成探索创新，把控落地的可行性\n4.具有扎实的设计功底，较强的审美能力，熟知设计系 统和行业设计相关专业知识5.主动性强，对新事物有好奇心，善于运用各类设计方法解决用户体验问题',
//         performance: ''
//     },
//     {
//         id: 2,
//         company: '西安软通动刀科技有限公司',
//         job: '项目助理',
//         startTime: '2012-09',
//         lastTime: '2022-07',
//         department: '',
//         content: '1.辅助设计app相关业务用户体验设计工作:\n2.参与项目前期需求分析，对产品需求有清晰准确的理 解和把握，能够完成重要复杂项目的界面设计并推动落地\n3.跟进用户诉求完成探索创新，把控落地的可行性\n4.具有扎实的设计功底，较强的审美能力，熟知设计系 统和行业设计相关专业知识',
//         performance: ''
//     }
// ])

// const projectExperience = ref([
//     {
//         id: 1,
//         company: '光明游侠',
//         role: '游戏ui设计',
//         startTime: '2022-08',
//         lastTime: '2024-06',
//         department: '',
//         content: '负责部分UI界面设计，绘制技能BOFF装备功能图标，参与游戏跑测，问题整理等；项目上线后获得千万用户的使用和喜爱，项目估值达1.2亿。',
//         performance: ''
//     },
//     {
//         id: 2,
//         company: '小小湾之守护',
//         role: 'MMO游戏',
//         startTime: '2018-05',
//         lastTime: '2019-08',
//         department: '',
//         content: '负责移动端二分之一的U界面设计，并为新功能提供创意以及设计方案，参与产品讨论，从用户角度提出建议以及解决方案，与策划程序沟通，共同创建完善游戏界面，绘制游戏主界面，装备，材料等图标；项目上线后获得日活百万游戏玩家的使用和喜爱，净利润达1200多万。',
//         performance: ''
//     }
// ])

// const educationalList = ref([
//     {
//         id: 1,
//         school: '武汉大学',
//         academic: '本科',
//         major: '产品设计',
//         startTime: '2015',
//         lastTime: '2018',
//         experience: '表现优良，参与了多个设计相关的比赛，其中米兰设计周命题赛道-天空盒的省份拟人化荣获全国一等奖'
//     }
// ])

const certificateList = ref([
    { id: 1, name: '软件设计师' },
    { id: 2, name: 'NPDP产品经理' },
    { id: 3, name: '多媒体应用设计师' },
    { id: 4, name: '计算机辅助设计师' }
])

const userCustomData = ref([
    {
        id: 1,
        title: '我的作品',
        content: '作品分为两种类型，游戏(多种风格的游戏界面，字体设计，图标绘制)和平面类(海报，H5，插画)',
        imgList: [
            { id: 1, path: work_1 },
            { id: 2, path: work_2 },
            { id: 3, path: work_3 },
            { id: 4, path: work_1 },
            { id: 5, path: work_2 }
        ]
    }
])

const success = (e) => {
    userStore.userInfo.hasResume = 1;
    GetResumeInfo()
}
</script>

<style lang="scss" scoped>
.delbox {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-top: 24px;
    width: 450px;
    max-height: 500px;
    overflow-y: auto;
    
    .phone{
        font-size: 18px;
        display: flex;
        align-items: center;
        margin-bottom: 10px;    
    }

    // 简历完整度提醒相关样式已移除

    .btnBox {
        margin-top: 24px;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 16px;

        .btn {
            font-weight: 800;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 8px;
            width: 120px;
            height: 46px;
            cursor: pointer;
            transition: opacity 0.2s;

            &:hover {
                opacity: 0.9;
            }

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
.block{
 
    display: flex;
    flex-direction: column;

    align-items:center;
    margin: 12px auto;
    width:1424px;
    min-height: calc(100% - 56px);
    background: #ffffff;
    border-radius: 20px;
    padding-top: 120px;
    padding-bottom: 20px;
    
    h1{
        font-size:28px;
        font-weight:bold;
    }
    p{
        font-size:36px;
        color:#666
    }
    .image{
        width:568px;
        height: 284px;
        background-image: url('@/assets/images/简历icon.png');
        background-size: cover;
        margin-bottom: 8px;
        font-size: 16px;

        .title{
         
            height: 77px;
            display: flex;
            justify-content: flex-end;
            align-items: center;
            padding-right: 15px;
        }
    }
}
.createResume{
/*    position: relative;
    top:50%;
    left:30%;*/
    width:236px;
    height: 65px;
    font-size: 18px;
    border-radius: 10px;
    background-image: var(--background-golden);
    margin-top:40px;
    border: none;
    color: #fff;
}

.content-box {
    display: flex;
    flex-direction: column;
    padding-top: 24px;
    width: 100%;
    height: calc(100vh - 64px);
    background-color: #eeeded;
    overflow: auto;
    gap: 24px;
    position: relative;

    &::-webkit-scrollbar {
        display: none;
    }

    .loading-container,
    .error-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 400px;
        padding: 40px;

        .retry-btn {
            padding: 10px 20px;
            font-size: 16px;
            border-radius: 8px;
            background-image: var(--background-golden);
            border: none;
            color: #fff;
            cursor: pointer;

            &:hover {
                opacity: 0.9;
            }
        }
    }

    .w {
        position: relative;
        display: flex;
        flex-direction: row;
        align-items: start;
        gap: 24px;
        width: 100%; /* 确保容器占满父元素宽度 */

        .fill {
            width: 415px; /* 258px (left) + 157px (width) = 415px，为左侧固定菜单留出空间 */
            flex-shrink: 0;
        }

        .right-fill {
            width: 596px; /* 258px (right) + 338px (width) = 596px，为右侧固定区域留出空间 */
            flex-shrink: 0;
        }

        .nav-menu {
            position: fixed;
            width: 157px;
            left: 258px;
            top: 88px;
            background: #ffffff;
            border-radius: 20px;
            min-height: 300px;
            padding-bottom: 16px;

            .title {
                display: flex;
                justify-content: center;
                align-items: center;
                background-image: var(--background-lightGolden);
                border-radius: 20px 20px 0 0;
                width: 100%;
                height: 60px;
            }

            .nav-bar {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .item {
                    display: flex;
                    align-items: center;
                    padding-left: 30%;
                    height: 41px;
                    color: #000;

                    &.select {
                        background-color: #f7f7f7;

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

        .more {
            position: fixed;
            display: flex;
            flex-direction: column;
            gap: 24px;
            width: 338px;
            right: 258px;
            top: 88px;
            flex: 2;
            min-height: 300px;
        }

        .user-router-box {
            flex: 1;
            min-width: 0; /* 允许flex item收缩 */
            width: 100%; /* 确保占满可用空间 */
            min-height: calc(100vh - 64px - 48px - 288px);

            .user-card {
                background: #ffffff;
                border-radius: 20px;
                width: 100%; /* 确保卡片占满容器宽度 */

                &>.title {
                    border-radius: 20px 20px 0 0;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0 32px;
                    font-size: 16px;
                    background-image: var(--background-lightGolden);
                    height: 60px;

                    .navText {
                        color: #666666;
                    }

                    .tip {
                        display: flex;
                        gap: 16px;
                    }
                }


                .content {
                    padding: 0 16px;
                  //  padding-top: 100px;
                    padding-bottom: 32px;
                    display: flex;
                    flex-direction: column;
                    gap: 32px;
                }
            }
        }
    }
}
</style>