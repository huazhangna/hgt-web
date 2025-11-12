import http from "@/utils/http";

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

// 多文件上传
// export const uploadFiles = (files) => {
//     const formData = new FormData();
//     formData.append('file', file); 
//     return http.post('/file/upload/logo', formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       })
// }