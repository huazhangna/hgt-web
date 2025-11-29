<template>
    <div class="user-sub">
        <div class="avatar">
            <div class="image" :style="{backgroundImage:`url(${form.avatar})`}">
                <!-- <img style="border-radius: 50%; max-width:100%; max-height:100%; margin-right:8px; margin-bottom:8px" v-if="form.avatar != ''" :src="form.avatar" />  
                <img style="border-radius: 50%; max-width:100%; max-height:100%; margin-right:8px" v-else src="@/assets/images/男1.png" />  -->
                <!-- max- -->
                <div class="updd" v-show="startEdit1">
                    <input type="file" ref="fileInput" style="display: none;" accept="image/*" @change="handleFileChange">
                  <img style="width:40px; height:40px; margin:0 auto" @click="triggerFileInput"  v-if="!currentImage" src="@/assets/images/upload.png" />  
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
            <div class="edit1" @click="startEdit1 = true">
                <!-- <img src="@/assets/images/编辑 icon@2x.png"
                    style="height: 12px;vertical-align: middle;margin-right: 2px;"> -->
                编辑
            </div>                   
        </div>

        
        <div class="username" v-show="!startEdit" :id="id">
            
            <h3 v-if="form.name != ''">{{ form.name }}</h3>
            <h3 v-else>姓名</h3>
            <div class="edit" @click="startEdit = true">
                <!-- <img src="@/assets/images/编辑 icon@2x.png"
                    style="height: 12px;vertical-align: middle;margin-right: 2px;"> -->
                编辑
            </div>
        </div>
        <div class="infoTag-box"  v-show="!startEdit" v-if="form">
            <div class="item">
                <img src="@/assets/images/工作经验 icon@2x.png">
                <span v-if="form.startJobTime">{{ getYearsFromNow(form.startJobTime) || '尚未填写' }}</span>
            </div>
            <div class="item">
                <img src="@/assets/images/学历 icon@2x.png">
                <span>{{ form.highestEducation || '尚未填写' }}</span>
            </div>
            <div class="item">
                <img src="@/assets/images/当前状态@2x.png">
                <span>
                    <span v-if="form.jobStatusOptions=== 'immediately'">离职-随时到岗</span>
                    <span v-if="form.jobStatusOptions=== 'open_to_opportunities'">在职-考虑机会</span>
                    <span v-if="form.jobStatusOptions=== 'one_month'">在职-月内到岗</span>
                    <span v-if="form.jobStatusOptions=== 'not_looking'">在职-暂不考虑</span>
                </span>
            </div>
            <div class="item">
                <img src="@/assets/images/性别@2x.png">
                <span>{{form.sex==="MALE" ? '男' : '女'}}</span>
            </div>
            <div class="item">
                <img src="@/assets/images/电话 icon@2x.png">
                <span>{{ hidePhoneNumber(form.phone) }}</span>
            </div>
            <div class="item">
                <img src="@/assets/images/邮箱 icon@2x.png">
                <span>{{ form.email || '尚未填写' }}</span>
            </div>
        </div>

        <div class="infoTag-box" v-else>
            <div class="item">
                <img src="@/assets/images/工作经验 icon@2x.png">
                <span>尚未填写</span>
            </div>
            <div class="item">
                <img src="@/assets/images/学历 icon@2x.png">
                <span>尚未填写</span>
            </div>
            <div class="item">
                <img src="@/assets/images/当前状态@2x.png">
                <span>尚未填写</span>
            </div>
            <div class="item">
                <img src="@/assets/images/性别@2x.png">
                <span>尚未填写</span>
            </div>
            <div class="item">
                <img src="@/assets/images/电话 icon@2x.png">
                <span>尚未填写</span>
            </div>
            <div class="item">
                <img src="@/assets/images/邮箱 icon@2x.png">
                <span>尚未填写</span>
            </div>
        </div>
    </div>
    <div class="editBox" v-show="startEdit">
        <h3>编辑个人信息</h3>
        <div class="column-box">
            <div class="column-item">
                <div class="title">姓名</div>
                <div class="item">
                    <el-input class="white" v-model="form.name" disabled></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">当前求职状态</div>
                <div class="item">
                    <el-select class="white" v-model="form.jobStatusOptions" @change="chageOption">
                        <el-option 
                        v-for="(item, index) in options" 
                        :key="index" :value="item.value" 
                        :label="item.label">
                        {{ item.name }}
                    </el-option>
                    </el-select>
                </div>
            </div>
            <div class="column-item">
                <div class="title">性别</div>
                <div class="item">
                    <div :class="{ btn: true, select: form.sex == 'MALE' }" @click="form.sex = 'MALE'">
                        <span>男</span>
                    </div>
                    <div :class="{ btn: true, select: form.sex == 'FEMALE' }" @click="form.sex = 'FEMALE'">
                        <span>女</span>
                    </div>
                </div>
            </div>
            <div class="column-item">
                <div class="title">最高学历</div>
                <div class="item">
                    <el-select class="white" v-model="form.highestEducation">
                        <el-option v-for="(item, index) in educationLevel" :key="index" :value="item.value">{{item.value}}</el-option>
                    </el-select>
                    <!-- <el-select class="white" v-model="form.identity"></el-select> -->
                </div>
            </div>
            <div class="column-item">
                <div class="title">参加工作时间</div>
                <div class="item">
                    <el-date-picker class="white" v-model="form.workStartTime" @change="changeWorkTime" style="width: 100%;height: 52px;"
                        type="date" value-format="YYYY-MM-DD" placeholder="请选择出生年月日" />
                </div>
            </div>
            <div class="column-item">
                <div class="title">电话</div>
                <div class="item">
                    <el-input class="white" v-model="form.phone"></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">微信号(选填)</div>
                <div class="item">
                    <el-input class="white" v-model="form.wechat"></el-input>
                </div>
            </div>
            <div class="column-item">
                <div class="title">邮箱(选填)</div>
                <div class="item">
                    <el-input class="white" v-model="form.email"></el-input>
                </div>
            </div>
        </div>
        <div class="sub-box">
            <div class="btn" @click="cancel">取消</div>
            <div class="btn sub" @click="save">保存</div>
        </div>
    </div>
    <!-- 二次确认弹窗 -->
    <SecondConfirm v-model="confirmModel" @success="confirm"></SecondConfirm>
</template>

<script setup>
import { ref, reactive, unref, watch } from 'vue'
import SecondConfirm from './SecondConfirm.vue'
import deepEqual from './general/deepequal'
import { UpdateAvatar, updateUserInfo, getMySelfInfo } from '@/apis/user'

const props = defineProps(['id'])
const startEdit = ref(false)
const startEdit1 = ref(false)
const fileInput = ref(null)
const currentImage = ref(null)
const imgModel = ref(null)
const form = defineModel({
    default: () => ({
    name: '',
    avatar: '',
    startJobTime: '',
    highestEducation: '',
    jobStatusOptions: '',
    sex: '',
    phone: '',
    email: '',
    wechat: '',
    workStartTime: ''
  })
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
    console.log("file", file)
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
        console.log('newImage', newImage)
     const res = await UpdateAvatar(newImage.file)
        console.log('头像上传', res)  
        if(res.code == 200){
            const rss = await getMySelfInfo()
            console.log('rss', rss)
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
          console.log("更更", ress)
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

// // 2. 核心判断：是否从初始空对象变为有属性的对象
// const hasReceivedResponse = () => {
//   const formObj = unref(form);
//   // 排除非对象/空对象，判断是否有自身可枚举属性
//   return (
//     Object.prototype.toString.call(formObj) === "[object Object]" &&
//     Object.keys(formObj).length > 0
//   );
// };

// // 3. 实时监听响应值变化（可选，比如拿到响应后做后续操作）
// watch(
//   () => unref(form),
//   (newForm) => {
//     console.log('无')
//     if (hasReceivedResponse()) {
//         if(newForm){
//             console.log("已接收到响应值：", newForm);
//         }
      
//       // 后续操作：表单赋值、校验等
//     }else{
//             console.log('无响应值')
//         const form = 
//         {
//             name : ''
//            }
//         }
//   },
//   { deep: true } // 深度监听对象内部字段变化
// );
const form_temp = ref(JSON.parse(JSON.stringify(form.value)))
const confirmModel = ref(false)
const options = reactive({
    0:{
        name:"离职-随时到岗",
        label:"离职-随时到岗",
        value:"immediately"
    },
    1:{
        name:"在职-考虑机会",
        label:"在职-考虑机会",
        value:"open_to_opportunities"
    },
    2:{
        name:"在职-月内到岗",
        label:"在职-月内到岗",
        value:"one_month"
    },
    3:{
        name:"在职-暂不考虑",
        label:"在职-暂不考虑",
        value:"not_looking"
    }
})
const educationLevel = reactive({
    0:{
        key:1,
        value:"高中及以下"
    },
    1:{
        key:2,
        value:"大专"
    },
    2:{
        key:3,
        value:"本科"
    },
    3:{
        key:4,
        value:"硕士"
    },    
    4:{
        key:5,
        value:"博士"
    },
})
const emit = defineEmits(['update'])

// 取消
const cancel = () => {
    // 是否有未提交的数据
    if (!deepEqual(form.value, form_temp.value)) {
        confirmModel.value = true
        return
    }
 ///   form_temp.value = JSON.parse(JSON.stringify(form.value))
    startEdit.value = false
}
// 二次确认的确定按钮
const confirm = () => {
        console.log("确认", startEdit)
        startEdit.value = false
}
// 提交
const save = () => {
   // form.value = JSON.parse(JSON.stringify(form_temp.value))
  
    emit('update', form.value)
    startEdit.value = false
}

//当前求职状态
const chageOption = (e) => {
    console.log("状态", e)
}

// 修改参加工作时间
const changeWorkTime = (e) =>{
    console.log("参加工作", e) 
    const formattedDate = e.replace(/=/g, '-');
    form.value.workStartTime = formattedDate
   

}

/**
 * 隐藏手机号码中间内容
 * @param {string} phone 手机号码
 * @param {number} start 开始隐藏的位置，默认第3位
 * @param {number} end 结束隐藏的位置，默认第7位
 * @param {string} maskChar 隐藏字符，默认'*'
 * @returns {string} 隐藏后的手机号码
 */
function hidePhoneNumber(phone, start = 3, end = 7, maskChar = '*') {
    if (!phone || typeof phone !== 'string') return phone;
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 11) return phone;
    const maskLength = end - start;
    const maskPattern = new RegExp(`(\\d{${start}})\\d{${maskLength}}(\\d{${11 - end}})`);
    return cleanPhone.replace(maskPattern, `$1${maskChar.repeat(maskLength)}$2`);
}

/**
 * 计算日期距离当前年份的年数
 * @param {string} dateStr 日期字符串，格式：YYYY-MM-DD
 * @returns {number} 距离现在的年数（向下取整）
 */
function getYearsFromNow(dateStr) {
    if (!dateStr || typeof dateStr !== 'string') return '未知';
    try {
        const inputDate = new Date(dateStr);
        const currentDate = new Date();

        // 验证日期有效性
        if (isNaN(inputDate.getTime())) {
            return '未知';
        }
        // 计算年份差异
        let yearsDiff = currentDate.getFullYear() - inputDate.getFullYear();

        // 调整月份和日期的差异
        const currentMonth = currentDate.getMonth();
        const inputMonth = inputDate.getMonth();

        if (currentMonth < inputMonth ||
            (currentMonth === inputMonth && currentDate.getDate() < inputDate.getDate())) {
            yearsDiff--;
        }
        const year = Math.max(0, yearsDiff)
        if (year >= 10) {
            return '10年以上经验'
        }
        return year > 0 ? `${year}年以上经验` : '不足一年';
    } catch (error) {
        console.error('日期计算错误:', error);
        return '未知';
    }
}

</script>

<style lang="scss" scoped>
.image{
   // padding-left: 20px; 
    width:97px; 
    height:97px;
    border-radius: 50%;
    background-size: cover;
}
.user-sub {
    padding-top: 32px;
    display: flex;
    flex-direction: column;
    gap: 13px;

    &:hover {
        .username {
            .edit {
                
                opacity: 1;
            }
 
        }
    

    }
    &:hover {
        .avatar{
            .edit1 {
                opacity: 1;
            }    
        }        
    }
    .username {
        width:100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-right:20px;
        &:hover{
            background-color: #f2f2f2;
        }
        h3 {
            font-size: 30px;
            padding: 0 16px;
        }

        .edit {
            opacity: 0;
            font-size: 14px;
            padding: 4px 16px;           
            background-image: var(--background-lightGolden2);          
          //  background-color: #e0e0e0;
            border-radius: 28px;
            span{
                background-image: var(--background-golden);
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
            }
        }
    }

    .avatar {
        padding: 0 20px;
        width:100%;
        display: flex;
        align-items: center;
        justify-content: space-between;

        &:hover{
            background-color: #f2f2f2;
        }

        h3 {
            font-size: 30px;
            padding: 0 16px;
        }

        .edit1 {
            opacity: 0;
            margin-top: -32px;
            margin-left: 109px;
            font-size: 14px;
            padding: 4px 16px;
            //background-color: #e0e0e0;
            background-image: var(--background-lightGolden2);
            border-radius: 28px;
            span{
                background-image: var(--background-golden);
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
            }
        }
    }

    .infoTag-box {
        display: flex;
        align-items: center;
        gap: 24px;
        font-size: 16px;
        padding: 0 16px;

        .item {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 3px;

            img {
                width: 16px;
            }
        }
    }
}
.updd{
    position: absolute;
    top:95px;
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
.editBox {
    border-radius: 20px;
    padding: 16px;
    background-color: #f8f8f8;

    .column-box {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 23px;
        padding: 24px 0;

        .column-item {
            display: flex;
            flex-direction: column;
            gap: 11px;

            .title {
                font-size: 14px;
            }

            .item {
                display: flex;
                justify-content: space-between;
                gap: 24px;

                .btn {
                    z-index: 1;
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex: 1;
                    height: 52px;
                    background: #fff;
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;

                    &.select {
                        background-image: var(--background-lightGolden2);

                        span {
                            color: transparent;
                            background-image: var(--background-golden);
                            background-clip: text;
                            -webkit-background-clip: text;
                        }

                        &::before {
                            content: '';
                            position: absolute;
                            z-index: -1;
                            top: -1px;
                            left: -1px;
                            right: -1px;
                            bottom: -1px;
                            background: linear-gradient(90deg, #b58542, #dfbd81);
                            border-radius: 8px;
                            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                            mask-composite: exclude;
                            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                            -webkit-mask-composite: xor;
                            padding: 1px;
                        }
                    }
                }
            }
        }
    }

    .sub-box {
        display: flex;
        justify-content: end;
        gap: 24px;

        .btn {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 132px;
            height: 41px;
            border: 1px solid #000000;
            border-radius: 8px;

            &.sub {
                background-image: var(--background-golden);
                border: none;
                color: #fff;
            }
        }
    }
}
</style>