<template>
    <div class="base-box">
        <div class="nav-menu-bar">
            <template v-if="componentName == '公司主页'">
                <div class="title">
                    首页目录
                </div>
                <div class="nav-current-list">
                    <!-- <div :class="{ item: true, select: currentTitle == '企业DNA' }" @click="scrollTo(0)">企业DNA</div> -->
                    <div :class="{ item: true, select: currentTitle == item.label }" v-for="(item, index) in titleList" :key="index"
                        @click="scrollTo(item.top + 1)">{{ item.label }}</div>
                </div>
            </template>
            <template v-if="componentName == '最新动态'">
                <div class="title">
                    时间线
                </div>
                <div class="time-box">
                    <el-timeline>
                        <el-timeline-item timestamp="2025年">
                            12月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2025年">
                            11月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2025年">
                            10月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2023年">
                            6月
                        </el-timeline-item>
                    </el-timeline>
                </div>
            </template>
            <template v-if="componentName == '公司点评'">
                <div class="title">
                    时间线
                </div>
                <div class="time-box">
                    <el-timeline>
                        <el-timeline-item timestamp="2025年">
                            12月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2025年">
                            11月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2025年">
                            10月
                        </el-timeline-item>
                        <el-timeline-item timestamp="2023年">
                            6月
                        </el-timeline-item>
                    </el-timeline>
                </div>
            </template>
        </div>
        <div class="fill"></div>
        <div class="content-box" ref="contentRef">
            <div class="navBar-box">
                <div class="companyInfo-box">
                    <div class="left">
                        <div class="company-pic">
                            <div class="image" :style="{backgroundImage:`url(${companyInfo.companyLogo != '' ? companyInfo.companyLogo : '@/assets/images/企业1@2x.png'})`}">
                                <div class="updd" v-show="startEdit1">
                                    <input type="file" ref="fileInput" style="display: none;" accept="image/*" @change="handleFileChange">
                                <img class="updLogo" style="width:40px; height:40px; margin:0 auto" @click="triggerFileInput"  v-if="!currentImage" src="@/assets/images/upload.png" />  
                                <div class="preview-box" v-else @click="triggerFileInput">
                                    <div class="preview-item" :style="{ backgroundImage: `url(${currentImage.path})` }">
                                        <div class="preview-content">
                                            <span class="replace-text">点击更换图片</span>
                                        </div>
                                        <div class="del" @click.stop="clearImage">
                                            <span>×</span>
                                        </div>
                                    </div>
                                </div> 
                                </div> 
                            </div>
                            <img class="companyLogo" v-if="companyInfo.companyLogo" :src="companyInfo.companyLogo">
                            <img  class="companyLogo" v-else src="@/assets/images/企业1@2x.png">
                        </div>
                        <div class="company-info">
                            <div class="title">
                                <h3>{{companyInfo.companyName}}</h3>
                                <span class="tag" @click="startEdit1=true">
                                    更换公司logo
                                </span>
                            </div>
                            <span class="address">{{companyInfo.address}}</span>
                        </div>
                    </div>
                  
                </div>
                <div class="routeLinkBox">
                    <RouterLink class="router-item" :to="`/compsystem/home/info/${$route.params.id}`">
                        <span class="rotuter-text">公司主页</span>
                    </RouterLink>
                    <!-- <RouterLink class="router-item" :to="`/compsystem/home/info/${$route.params.id}/dynamic`">
                        <span class="rotuter-text">最新动态</span>
                    </RouterLink>
                    <RouterLink class="router-item" :to="`/compsystem/home/info/${$route.params.id}/evaluate`">
                        <span class="rotuter-text">公司点评</span>
                    </RouterLink> -->
                </div>
            </div>
            <div class="router-box">
                <RouterView v-slot="{ Component }">
                    <component v-model="companyInfo" :is="Component" ref="currentComponentRef" />
                </RouterView>
            </div>
        </div>
        <EditDrawer v-model="editDrawer"></EditDrawer>
    </div>
</template>

<script setup>
import { ref, watch, onMounted, provide, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { useScroll } from '@vueuse/core';
import EditDrawer from './Edit/EditDrawer.vue';
import { getCompanyInfoAPI } from '@/apis/company'
const startEdit1 = ref(false)
const companyInfo = ref({})
const currentImage = ref(null)
const route = useRoute()
const editDrawer = ref(false) // 编辑抽屉状态
const currentComponentRef = ref(null) // 当前路由组件
const componentName = ref('') // 当前路由组件暴露组件名信息

onMounted(() => {
    getCompanyInfos()
})

// 触发文件选择
const triggerFileInput = () => {
    fileInput.value?.click()
}

// 处理文件选择
const handleFileChange = (event) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    const file = files[0] // 只取第一个文件
   
    // 检查文件类型
    if (!file.type.startsWith('image/')) {
        alert('请选择图片文件')
        return
    }

    // 检查文件大小（限制为5MB）
    if (file.size > 5 * 1024 * 1024) {
        alert('图片大小不能超过5MB')
        return
    }

    // 创建本地URL预览
    const reader = new FileReader()
    reader.onload = async(e) => {
        const imgLocalUrl = e.target.result

        // 创建新的图片对象
        const newImage = {
            id: Date.now() + Math.random(), // 生成唯一ID
            path: imgLocalUrl,
            file: file, // 保留文件对象用于后续上传
            name: file.name,
            size: file.size,
            type: file.type
        }

        // 更新当前图片
        currentImage.value = newImage
        imgModel.value = newImage
     
        // 触发变化事件
      
     const res = await UpdateAvatar(newImage.file)
        
        if(res.code == 200){
            const rss = await getMySelfInfo()
        
            const formm = reactive({
                avatar:res.data.url,
                email:rss.email,
                newEmail:rss.email,
                nickname:rss.nickname,
                phone :rss.phone,
                username:rss.username,
                wechat:rss.wechat,
                newWechat:rss.wechat
            })
          const ress = await updateUserInfo(formm)
          ElMessage({
                message: ress.message,
                type: 'success',
            })

        } 

    }
    reader.readAsDataURL(file)

    // 清空input，允许重复选择相同文件
    event.target.value = ''
}

// 清除图片
const clearImage = () => {
    currentImage.value = null
    imgModel.value = null
   // emit('clear')
}

const getCompanyInfos = async() => {
    const res = await getCompanyInfoAPI()
    console.log('公', res)
    companyInfo.value = res.data
    console.log("公司", companyInfo)
    if(companyInfo.value.companyIndustry){
        editDrawer.value = false
    }else{
        editDrawer.value = true
   }
    companyInfo.value['talentDevelopmentArr'] = JSON.parse(companyInfo.value.talentDevelopment)
    companyInfo.value['talentDevelopmentArr1'] = [
        ...(companyInfo.value.talentDevelopmentArr.promotion || []), ...(companyInfo.value.talentDevelopmentArr.incentive || []),
        ...(companyInfo.value.talentDevelopmentArr.development || []), ...(companyInfo.value.talentDevelopmentArr.more || []),
    ]
    if(companyInfo.value.companyBenefits){
        companyInfo.value['companyBenefitsArr'] = companyInfo.value.companyBenefits.split(',')
    }
    if(companyInfo.value.companyAlbum){
        companyInfo.value['companyAlbumArr'] = companyInfo.value.companyAlbum.split(',')
    }
    
            // 对talentDevelopmentArr及其子属性进行空值判断
            if (companyInfo.value.talentDevelopmentArr) {
                companyInfo.value['upSystem'] = res.data.talentDevelopmentArr.promotion
                companyInfo.value['incentive'] = res.data.talentDevelopmentArr.incentive 
                companyInfo.value['cultivate'] = res.data.talentDevelopmentArr.development
                companyInfo.value['moreInfo'] = res.data.talentDevelopmentArr.more       
          
        }
    console.log("公司信息", companyInfo, JSON.parse(companyInfo.value.talentDevelopment))
}

watch(() => route.path, () => {
    setTimeout(() => {
        if (currentComponentRef.value) {
            componentName.value = currentComponentRef.value.name
        }
    }, 0)
}, { immediate: true })

// 滚动导航列表
const titleList = ref([])
// 当前展示导航标题
const currentTitle = ref('企业DNA')

// 向下级组件提供方案
const setCurrentTitle = (title) => {
    currentTitle.value = title || '企业DNA'
}
const setTitleList = (arr) => {
    titleList.value = arr
}

const contentRef = ref(null)
const { y } = useScroll(contentRef)
const currentContentY = ref(0)

// 设置路由组件中被卷去的高度
const scrollTo = (y) => {
    if (!contentRef.value) return
    contentRef.value.scrollTo({
        top: y,
        behavior: 'smooth'
    })
}

provide('home-scroll', {
    currentY: currentContentY,
    scrollTo,
    setCurrentTitle,
    setTitleList,
    getCompanyInfos
})

// 监听滚动位置变化
watch(y, () => {
    currentContentY.value = y.value
})
onMounted(() => {
    currentContentY.value = y.value
})
</script>

<style lang="scss" scoped>
    .updd{
        position: absolute;
        
        display:flex;
        align-items: center;
        justify-content: center;
        width:97px;
        height: 97px;
        border-radius: 50%;
        background-color: #000000;
        opacity:0.5
    }
    .preview-box {
        width: 100%;
    
        .preview-item {
            position: relative;
            width: 100%;
            height: 113px;
            border-radius: 50%;
            background-position: center center;
            background-size: cover;
            background-repeat: no-repeat;
            background-color: #f5f5f5;
            cursor: pointer;
            overflow: hidden;
            transition: all 0.3s ease;
    
            &:hover {
                .preview-content {
                    opacity: 1;
                }
    
                .del {
                    opacity: 1;
                    transform: translate(0, 0);
                }
            }
    
            .preview-content {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                justify-content: center;
                align-items: center;
                opacity: 0;
                transition: opacity 0.3s ease;
    
                .replace-text {
                    color: white;
                    font-size: 14px;
                    text-align: center;
                    padding: 8px;
                }
            }
    
            .del {
                position: absolute;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 26px;
                top: 0;
                right: 0;
                width: 38px;
                height: 38px;
                border-radius: 0px 0px 0px 12px;
                background-color: #fff;
                color: #000;
                cursor: pointer;
                opacity: 0;
                transform: translate(10px, -10px);
                transition: all 0.3s ease;
    
                &:hover {
                    background-color: #ff4d4f;
    
                    span {
                        color: white;
                    }
                }
            }
        }
    }
.base-box {
    width: 100%;
    padding: 0px 40px;
    align-items: start;
    display: flex;
    gap: 24px;

    .fill {
        width: 189px;
        height: 20px;
    }

    .nav-menu-bar {
        position: fixed;
        top: 92px;
        display: flex;
        flex-direction: column;
        width: 189px;
        background: #ffffff;
        border-radius: 20px;
        padding-bottom: 7px;

        .time-box {
            padding-top: 30px;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .title {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 60px;
            background-color: #f7f7f7;
        }

        .nav-current-list {
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 8px 16px;

            .item {
                display: flex;
                align-items: center;
                height: 41px;
                font-size: 18px;
                padding-left: 42px;

                &.select {
                    background-color: #f7f7f7;
                }
            }
        }
    }

    .content-box {
        flex: 1;
        box-sizing: border-box;
        padding-top: 24px;
        height: 100%;
        overflow: auto;

        &::-webkit-scrollbar {
            display: none;
        }

        .navBar-box {
            flex: 1;
            padding: 0 36px;
            background-color: #fff;
            border-radius: 20px 20px 0px 0px;

            .companyInfo-box {
                display: flex;
                justify-content: space-between;
                align-items: center;
                height: 298px;


                .left {
                 /*   flex: 1;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    height: 100%;*/

                    .company-pic {
                        width: 97px;
                        height: 97px;
                        position: relative;

                        img {
                            width: 100%;
                            height: 100%;
                        }

                    }

                    .company-info {
                        width: 100%;
                        .title {
                            display: flex;
                            align-items: center;
                            margin-bottom: 12px;
                            justify-content: space-between;

                            h3 {
                                font-size: 28px;
                            }
                            .tag{
                                opacity: 0;
                            }
    
                        }
                        &:hover{
                            .tag{
                                opacity: 1;
                            }  
                        }
                        .address {

                            font-size: 16px;
                            color: #666666;
                        }

                    }

                    span.tag {
                        display: inline-block;
                        margin-left: 8px;
                        font-size: 14px;
                        padding: 2px 10px;
                        color: #777777;
                        background: rgba(231, 231, 231, 0.2);
                        border: 0.5px solid #ffffff;
                        border-radius: 8px;

                        img.rzIcon {
                            width: 16px;
                            height: 16px;
                            vertical-align: middle;
                        }

                        &.rz {
                            color: #5d8ef0;
                            background: rgba(93, 142, 240, 0.20);
                        }
                    }
                }

                .right {
                    flex: 1;
                    height: 100%;
                }
            }
        }

        .routeLinkBox {
            display: flex;
            gap: 40px;

            .router-item {
                position: relative;
                display: inline-block;
                color: #000;
                padding: 14px 0;
                font-size: 18px;
                font-weight: 800;

                &::after {
                    position: absolute;
                    display: block;
                    bottom: 0;
                    left: 0;
                    content: '';
                    height: 2px;
                    width: 100%;
                    background-image: none;
                }

                &.router-link-exact-active {
                    .rotuter-text {
                        background-clip: text;
                        -webkit-background-clip: text;
                        color: transparent;
                        background-image: var(--background-golden);
                    }

                    &:after {
                        display: block;
                        content: '';
                        bottom: 0;
                        left: 0;
                        content: '';
                        height: 2px;
                        width: 100%;
                        background-image: var(--background-golden);
                    }
                }
            }

        }

        .router-box {
            width: 100%;
            min-height: 100px;
            padding: 24px 0;
            background-color: inherit;
        }
    }

}
</style>