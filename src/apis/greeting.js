import http from "@/utils/http";
import { toRaw } from 'vue';

/*获取打招呼用语列表*/
export const getGreetingList = () => {
    return http.get(`/greeting-phrase/list`)
}

/*新增打招呼用语*/
export const saveGreetings = (phraseContent) => {
    const form = {
        phraseContent : phraseContent,
        sortOrder : 0
    }
    return http.post(`/greeting-phrase`, form)
}

/*更新打招呼用语*/
export const updateGreetings = (item) => {
    const rawData = toRaw(item);
    console.log("rawData", rawData, item)
    const form = {
        phraseContent : rawData.value.phraseContent,
        isActive : true,
        sortOrder : 0
    }
    return http.put(`/greeting-phrase/${rawData.value.id}`, form)
}

/*根据id删除打招呼用语*/
export const delGreetings = (id) => {
    return http.delete(`/greeting-phrase/${id}`)
}