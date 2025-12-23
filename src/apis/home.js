import http from "@/utils/http";

/** 功能优势 */
export const getFunAdvantageAPI = () => {
    return http.get('/content/public/home/function-area')
}

/** 产品优势 - 企业 */
export const getProductByEnterpriseAPI = () => {
    return http.get('/content/public/home/product-advantages')
}

/** 产品优势 - 用户 */
export const getProductByUserAPI = () => {
    console.log('产品优势')
    return http.get('/content/public/home/talent-showcase')
} 