import http from "@/utils/http"

// 查询公司地址列表
export const getAddressList = (companyId) => {
    return http.get(`/enterprise/company-addresses/company/${companyId}`)
}

//新增公司地址
export const saveAddress = (form) => {
    console.log("新增公司", form)
    return http.post('/enterprise/company-addresses', form)
}

//更新公司地址
export const updateAddress = (form) => {
    console.log("更新公司地址", form)
    return http.put(`/enterprise/company-addresses/${form.id}`, form)
}

//删除公司地址
export const deleteAddress = (id) => {
    console.log("更新公司地址", id)
    return http.delete(`/enterprise/company-addresses/${id}`)
}