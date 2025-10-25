import http from "@/utils/http";
import { toRaw } from 'vue';

/** 登录模块 - 发送验证码 */
export const SetPhoneCodeAPI = ({ phone = '', }) => {
    return http.post('/system/auth/send-sms-code', { phone, type: "login" }
    )
}

/** 登录模块 - 使用密码登录 */
export const LoginByPasswordCodeAPI = ({ phone = '', password = '' }) => {
    return http.post('/system/auth/login', { username: phone, password })
}

/** 登录模块 - 手机验证码登录 */
export const LoginByPhoneCodeAPI = ({ phone = '', code = '' }) => {
    return http.post('/system/auth/login-by-sms', { phone, code, userType: "jobseeker" }
    )
}

/** 获取用户信息 */
export const GetUserDetailAPI = () => {
    return http.get('/system/auth/profile')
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
export const UploadAvater = (file) => {
    const formData = new FormData();
    formData.append('file', file); 
    return http.post('/user/avatar/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
}

// 多文件上传
export const UploadFiles = (files) => {
    console.log("files", files)
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
        formData.append('files', files[i].rawFile);
    }
    //return http.post('/user/avatar/uploadFiles', formData, {
        return http.post('/file/upload/multiple', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
}

//保存简历
export const SaveResume = (form) => {
    console.log("formm", form)
    console.log("formm", toRaw(form))
    const rawData = toRaw(form);
    console.log("rawData", rawData, rawData.workExperience)
    const formData = {
        name:rawData.name,
        sex:rawData.sex,
        birthDate:rawData.birthDate,
        jobStatusOptions:rawData.jobStatusOptions,
        email:rawData.email,
        workExperience:rawData.workExperiences,
        educationInfo:rawData.educationInfoDTOs,
        expectedWorkCity:rawData.expectedWorkCity,
        expectedPosition:(rawData.expectedPosition).toString(),
        expectedSalaryMin:rawData.expectedSalaryMin,
        expectedSalaryMax:rawData.expectedSalaryMax,
        personalAdvantage:rawData.personalAdvantage,
        avatar:rawData.avatar
    }
  
    return http.post('/user/resume/quick-create', formData)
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
    // console.log("rawData", e, rawData)
    // const formattedDate = e.replace(/=/g, '-');

    // rawData.workStartTime = formattedDate
    console.log("workStartTime", rawData.workStartTime)
    const formData = {
        id:rawData.userId,
        resumeId:rawData.resumeId,
        jobStatusOptions:rawData.jobStatusOptions,
        personalAdvantage:rawData.content,
        sex:rawData.sex,
        workStartTime:rawData.workStartTime,
        wechat:rawData.wechat,
        email:rawData.email,
    }
    return http.put(`/user/resume/${formData.resumeId}`, formData)
}
