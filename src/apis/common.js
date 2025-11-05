import http from "@/utils/http";

/**工作城市*/
export const getWorkCitiesAPI = () => {
    return http.get(`/system/dicts/types/CITY_MAJOR/items`)
}