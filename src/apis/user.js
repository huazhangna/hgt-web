import http from "@/utils/http";
import { toRaw } from 'vue';

/** 登录模块 - 发送验证码 */
export const SetPhoneCodeAPI = ({ phone = '', }) => {
    return http.post('/system/auth/send-sms-code', { phone, type: "login" }
    )
}

/** 登录模块 - 使用密码登录 */
export const LoginByPasswordCodeAPI = ({ phone = '', password = '', userType = '' }) => {
    return http.post('/system/auth/login', { username: phone, password, userType })
}

/** 登录模块 - 手机验证码登录 */
export const LoginByPhoneCodeAPI = ({ phone = '', code = '', userType = '' }) => {
    return http.post('/system/auth/login-by-sms', { phone, code, userType })
}

/** 获取密码登录是否开启的配置 */
export const GetPasswordLoginEnabledAPI = () => {
    return http.get('/public/config/password-login-enabled')
}

//获取登录二维码
export const getQrcodeAPI = (userType = 'jobseeker') => {
    return http.get('/auth/get-qrcode', { userType })
}



//轮询检查扫码状态
export const getCheckScanAPI = (sceneId) => {
    return http.get('/auth/check-scan?sceneId='+sceneId)
}

//获取扫码绑定手机登录验证码
export const GetBindCodeAPI = ({ phone = '', }) => {
    return http.post('/auth/sms-code', { phone, type: "login" }
    )
}

//获取扫码绑定手机登录验证码
export const GetBindAPI = ({ phone = '', code = '', sceneId='', userType = '' }) => {
    return http.post('/auth/bind-phone', { phone, code, sceneId, userType }
    )
}

//扫码登录
export const GetScanLoginAPI = ({  sceneId='' }) => {
    return http.post('/auth/scan-login', {  sceneId}
    )
}

/** 获取用户信息 */
export const GetUserDetailAPI = () => {
    return http.get('/system/auth/profile')
}

/** 刷新 Token */
export const RefreshTokenAPI = (refreshToken) => {
    return http.post('/system/auth/refresh', {}, {
        headers: {
            'Authorization': `Bearer ${refreshToken}`
        }
    })
}

/** 退出登录 */
export const LogoutAPI = () => {
    return http.post('/system/auth/logout')
}

/** 获取期望城市列表 */
export const GetExpectedWorkCity = () => {
    return http.get('/system/dict-admin/items/list?typeCode=CITY_MAJOR')
}

/** 获取期望职位列表 */
export const GetExpectedPosition = () => {
    return http.get('/public/position-categories/tree')
}

 // 头像上传
// export const UploadAvater = (file) => {
//     const formData = new FormData();
//     formData.append('file', file); 
//     return http.post('/user/avatar/upload', formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       })
// }

// 头像上传（使用通用文件上传接口）
export const UploadAvater = (file) => {
    const formData = new FormData();
    formData.append('file', file); 
    formData.append('uploadType', 'avatar'); 
  //  return http.post('/v1/file/upload', formData)
    return http.post('/file/upload', formData)
}

// 用户更换头像（优化：使用通用文件上传接口）
export const UpdateAvatar = (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('uploadType', 'avatar'); // 指定上传类型为头像
    // 注意：http实例的baseURL是'/api'，后端路径是'/api/v1/file/upload'
    // 所以这里只需要写'/v1/file/upload'
    return http.post('/file/upload', formData)
}


// 多文件上传（使用通用文件上传接口）
export const UploadFiles = (files) => {
    console.log("files", files)
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
        formData.append('files', files[i].rawFile);
    }
    formData.append('uploadType', 'public');
    return http.post('/v1/file/upload/multiple', formData)
}

// 更新用户信息（旧接口，保留兼容性）
export const updateUserInfo = (form) => {
    console.log("更新", form)
    const rawData = toRaw(form);
    const formData = {
        avatar : rawData.avatar,
        email:rawData.newEmail,
        nickname:rawData.nickname,
        phone :rawData.phone,
        username:rawData.username,
        wechat:rawData.newWechat,
    }
    return http.put('/user', formData)
}

/**
 * 更新基础信息（同步到所有角色表）
 * 基础信息包括：昵称、头像、性别、微信号
 * @param {Object} formData - 基础信息数据
 * @param {string} formData.nickname - 昵称（可选）
 * @param {string} formData.avatar - 头像URL（可选）
 * @param {string} formData.gender - 性别：MALE/FEMALE/OTHER（可选）
 * @param {string} formData.wechat - 微信号（可选）
 * @returns {Promise} 返回更新后的用户信息
 */
export const updateBasicInfoAPI = (formData) => {
    return http.put('/user/basic-info', formData)
}

/**
 * 更新角色信息（不同步到基础信息）
 * 角色信息包括：角色昵称、角色头像、角色特定信息
 * @param {Object} formData - 角色信息数据
 * @param {string} formData.nickname - 角色昵称（可选）
 * @param {string} formData.avatar - 角色头像URL（可选）
 * @param {string} formData.gender - 性别：MALE/FEMALE/OTHER（可选，仅求职者）
 * @param {string} formData.hrTitle - HR职位头衔（可选，仅招聘者）
 * @param {string} formData.workYears - 工作年限（可选，仅求职者）
 * @returns {Promise} 返回更新后的用户信息
 */
export const updateRoleInfoAPI = (formData) => {
    return http.put('/user/role-info', formData)
}

// 获取自己的信息
export const getMySelfInfo = () => {

    return http.get('/user/information')
}


//保存简历
export const SaveResume = (form) => {
    console.log("formm", form)
    console.log("formm", toRaw(form))
    const rawData = toRaw(form);
    console.log("rawData", rawData, rawData.workExperience)
    let expectedPositionStr =''
    if(rawData.expectedPosition){
        expectedPositionStr = (rawData.expectedPosition).toString()
    }
    const formData = {
        name:rawData.name,
        sex:rawData.sex,
        workYears:rawData.workYears,
        workType:rawData.jobType,
        birthDate:rawData.birthDate,
        jobStatusOptions:rawData.jobStatusOptions,
        email:rawData.email,
        workExperience:rawData.workExperiences,
        expectedPositionCode:rawData.expectedPositionCode,
        expectedSalary:rawData.expectedSalary,
        educationInfo:rawData.educationInfoDTOs,
        expectedWorkCity:rawData.expectedWorkCity,
        expectedPosition:expectedPositionStr,
        expectedSalaryMin:rawData.expectedSalaryMin,
        expectedSalaryMax:rawData.expectedSalaryMax,
        personalAdvantage:rawData.personalAdvantage,
        avatar:rawData.avatar
    }
  console.log('formData', formData)
   return http.post('/user/resume/quick-create', formData)
}

//上传简历
export const UploadResume = (form) => {

    const rawData = toRaw(form);
    console.log("fill;", rawData, )
    const formData = new FormData();
    formData.append("file", rawData.value.file) 
    formData.append("resumeId", rawData.value.resumeId) 
    formData.append("attachmentType", rawData.value.attachmentType)
    console.log("formData", formData) 
    return http.post('/user/resume/attachment/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
}

//删除简历
export const DelResumeById = (attachmentId) => {
    return http.delete(`/user/resume/attachment/${attachmentId}`)
}

// 获取简历附件列表
export const GetAttachListAPI = (resumeId) => {
    return http.get(`/user/resume/attachment/list/${resumeId}`)
} 

/** 实名认证 */
export const RealnameAPI = ( form) => {
    const rawData = toRaw(form);
    console.log("rawData", rawData.value)
    const formData = {
        name:rawData.value.name,
        idCard:rawData.value.idcard
    }
    console.log(formData)
    return http.post('/user/realname', formData)
}

/**根据用户id查询简历*/
export const GetResumeAPI = (userId) => {
    return http.get(`/user/resume/get/${userId}`)
}

/**根据用户id更新简历和基本简历信息*/
export const UpdateResumeAPI = (e) => {
    const rawData = toRaw(e);
    const formData = {
        id:rawData.userId,
        resumeId:rawData.resumeId,
        jobStatusOptions:rawData.jobStatusOptions,
        personalAdvantage:rawData.content,
        // 不包含基础信息字段：name、sex、phone、email、avatar（这些在基础信息设置中管理）
        workYears:rawData.workYears, // 使用工作年限字段
        workStartTime:rawData.workStartTime, // 保留兼容性
        highestEducation:rawData.highestEducation,
        wechat:rawData.wechat, // 微信号可以在简历中编辑
    }
    return http.put(`/user/resume/${formData.resumeId}`, formData)
}

/**根据用户id更新期望职位*/
export const UpdatePositionAPI = (e) => {
    const rawData = toRaw(e);
    const formData = {
        id:rawData.value.userId,
        resumeId:rawData.value.resumeId,
        workType:rawData.value.workType,
        expectedPosition:rawData.value.positionTags,
        expectedSalaryMin:rawData.value.expectedSalaryMin,
        expectedSalaryMax:rawData.value.expectedSalaryMax,
        expectedWorkCity:rawData.value.expectedWorkCity
    }
   return http.put(`/user/resume/${formData.resumeId}`, formData)
}

/**保存工作经历*/
export const saveWorkExperiences = (resumeId, currentForm) =>{
    const rawData = toRaw(currentForm);
    if(rawData.value.id==undefined){
        const formData = {
            resumeId:resumeId,
            company:rawData.value.company,
            position:rawData.value.position,
            department:rawData.value.department,
            description:rawData.value.description,
            achievements:rawData.value.achievements,
            startDate:rawData.value.startDate,
            endDate:rawData.value.endDate,
            isHideCurrentCompany:rawData.value.isHideCurrentCompany,
        }
        return http.post(`/user/resume/work-experience`, formData)        
    }else{
        const formData = {
            id:rawData.value.id,
            resumeId:resumeId,
            company:rawData.value.company,
            position:rawData.value.position,
            department:rawData.value.department,
            description:rawData.value.description,
            achievements:rawData.value.achievements,
            startDate:rawData.value.startDate,
            endDate:rawData.value.endDate,
            isHideCurrentCompany:rawData.value.isHideCurrentCompany,
        }
        return http.put(`/user/resume/work-experience`, formData)   
    }

}

//获取工作经历
export const getResumeDetail = (resumeId) => {
    return http.get(`/user/resume/${resumeId}`)
}

/**删除工作经历*/
export const delWorkExperiences = (id) =>{
    return http.delete(`/user/resume/work-experience/${id}`)
}

/**保存项目经历*/
export const saveProjectExperiences = (resumeId, currentForm) =>{
    const rawData = toRaw(currentForm);
    if(rawData.value.id==undefined){
        const formData = {
            resumeId:resumeId,
            projectName:rawData.value.projectName,
            role:rawData.value.role,
            position:rawData.value.position,
            projectDescription:rawData.value.projectDescription,
            achievements:rawData.value.achievements,
            startDate:rawData.value.startDate,
            endDate:rawData.value.endDate
        }
        return http.post(`/user/resume/project-experience`, formData)        
    }else{
        const formData = {
            id:rawData.value.id,
            resumeId:resumeId,
            projectName:rawData.value.projectName,
            role:rawData.value.role,
            position:rawData.value.position,
            projectDescription:rawData.value.projectDescription,
            achievements:rawData.value.achievements,
            startDate:rawData.value.startDate,
            endDate:rawData.value.endDate
        }
        return http.put(`/user/resume/project-experience`, formData)   
    }
}

//获取项目经历
export const getProjectDetail = (resumeId) => {
    return http.get(`/user/resume/project-experience/${resumeId}`)
}

/**删除项目经历*/
export const delProjectExperiences = (id) =>{
    return http.delete(`/user/resume/project-experience/${id}`)
}

/**新增教育经历*/
export const saveEducationExperiences = (resumeId, currentForm) => {
    const rawData = toRaw(currentForm);
    if(rawData.value.id==undefined){
        const formData = {
            resumeId:resumeId,
            university:rawData.value.university,
            universityLogoUrl:rawData.value.universityLogoUrl || '',
            educationLevel:rawData.value.educationLevel,
            major:rawData.value.major,
            graduationDate:rawData.value.graduationDate,
            enrollmentDate:rawData.value.enrollmentDate,
            campusExperience:rawData.value.campusExperience
        }
        return http.post(`/user/resume/education`, formData)        
    }else{
        const formData = {
            id:rawData.value.id,
            resumeId:resumeId,
            university:rawData.value.university,
            universityLogoUrl:rawData.value.universityLogoUrl || '',
            educationLevel:rawData.value.educationLevel,
            major:rawData.value.major,
            graduationDate:rawData.value.graduationDate,
            enrollmentDate:rawData.value.enrollmentDate,
            campusExperience:rawData.value.campusExperience
        }
        return http.put(`/user/resume/education`, formData)   
    }
}

/** 根据简历id拿到所有教育经历 */
export const  getAllEducations = (resumeId) => {
    return http.get(`/user/resume/education/${resumeId}`)
}

/**删除教育经历*/
export const delEducation = (id) =>{
   return http.delete(`/user/resume/education/${id}`)
}

// 获取我的求职
export const getMyPosition = () =>{
    return http.get(`/user/center/applied-positions?page=1&size=10`)
}

//修改手机号，发送验证码
export const updatePhoneCode = (form) => {
    return http.post(`/user/change_phone/send_code?newPhone=`+form.newPhone)
}
//修改手机号
export const updatePhone = (form) => {
    
     return http.put(`/user/change_phone`, form)
}

//注销账号，发送验证码
export const cancelAccountCode = (form) => {
    console.log("phh",form)
    return http.post(`/user/send-deactivate-code?phone=`+form.newPhone)
}

//注销账号
export const cancelAccount = (form) => {
    return http.post('/user/deactivate', form)
}

//获取个人中心的个人信息
export const getCenterInfo = () => {
    return http.get(`/user/center/my-info`)
}

// 获取用户信息
/** 根据用户ID获取用户信息（不需要管理员权限） */
export const GetUserInfoByUserIdAPI = (userId) => {
    return http.get(`/user/information/${userId}`)
}

export const getUserInfo = () => {
    return http.get(`/user/information`)
}

//获取当前用户的默认简历
export const getDefaultResumeAPI = () => {
    return http.get(`/user/resume/get/default/my`)
}

// 获取当前登录人信息身份
export const getBasicInfoAPI = (userType) => {
    return http.get('/user/basic-info?userType='+userType)
}

/**
 * 切换用户类型
 * @param {string} newUserType - 新的用户类型 ('recruiter' | 'jobseeker')
 * @returns {Promise} 返回更新后的用户信息
 */
export const changeUserRole = (newUserType) => {
    return http.post('/system/auth/switch-user-type', null, {
        params: { newUserType }
    })
}

/**
 * 根据用户ID和简历ID获取简历详情
 * @param {number} userId - 用户ID
 * @param {number} resumeId - 简历ID
 * @returns {Promise} 返回简历详情（包含 attachments）
 */
export const getResumeByUserIdAndResumeId = (userId, resumeId) => {
    return http.get(`/user/resume/${userId}/${resumeId}`)
}

/**
 * 切换当前角色
 * @param {string} targetRole - 目标角色（如：JOBSEEKER, RECRUITER, ADMIN等）
 * @returns {Promise} 返回切换结果
 */
export const switchCurrentRole = (targetRole) => {
    return http.post('/role-switch/switch', { targetRole })
}

/**
 * 获取当前角色信息
 * @returns {Promise} 返回当前角色信息
 */
export const getCurrentRoleInfo = () => {
    return http.get('/system/role/current')
}

/**
 * 获取可切换的角色列表
 * @returns {Promise} 返回可切换的角色列表
 */
export const getSwitchableRoles = () => {
    return http.get('/system/role/switchable')
}