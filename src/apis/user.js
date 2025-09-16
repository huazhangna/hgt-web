import http from "@/utils/http";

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