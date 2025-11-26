import http from "@/utils/http";

/**
 * 上传类型枚举
 * avatar: 头像
 * logo: Logo
 * product: 产品图片
 * public: 公共资源
 * private: 私有文件
 * default: 默认
 */
export const UploadType = {
    AVATAR: 'avatar',
    LOGO: 'logo',
    PRODUCT: 'product',
    PUBLIC: 'public',
    PRIVATE: 'private',
    DEFAULT: 'default'
}

// logo上传
export const uploadLogo = (file) => {
    const formData = new FormData();
    formData.append('file', file); 
    return http.post('/file/upload/logo', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
}

/**
 * 统一文件上传接口
 * @param {File|File[]} files - 单个文件或文件数组
 * @param {String} uploadType - 上传类型：avatar, logo, product, public, private, default
 * @returns {Promise} 返回上传结果
 */
export const uploadFile = (files, uploadType = 'default') => {
    const formData = new FormData();
    
    // 判断是单个文件还是多个文件
    if (Array.isArray(files)) {
        // 多文件上传
        files.forEach(file => {
            formData.append('files', file);
        });
    } else {
        // 单文件上传
        formData.append('file', files);
    }
    
    // 添加上传类型参数
    formData.append('uploadType', uploadType);
    
    return http.post('/file/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    })
}

/**
 * 上传图片（快捷方法）
 * @param {File|File[]} images - 图片文件
 * @param {String} uploadType - 上传类型，默认为 public
 */
export const uploadImages = (images, uploadType = 'public') => {
    return uploadFile(images, uploadType)
}

/**
 * 上传视频（快捷方法）
 * @param {File|File[]} videos - 视频文件
 * @param {String} uploadType - 上传类型，默认为 public
 */
export const uploadVideos = (videos, uploadType = 'public') => {
    return uploadFile(videos, uploadType)
}

/**
 * 上传头像（快捷方法）
 * @param {File} avatar - 头像文件
 */
export const uploadAvatar = (avatar) => {
    return uploadFile(avatar, UploadType.AVATAR)
}