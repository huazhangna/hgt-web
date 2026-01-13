<template>
    <div class="user-sub" v-if="form != null">
        <img class="avatar" :src="form.avatar || defaultAvatar" />
        <div class="username" :id="id">
            
            <h3>{{ form.name }}</h3>

        </div>
        <div class="infoTag-box">
            <div class="item"  v-if="form.workYears">
                <img src="@/assets/images/工作经验 icon@2x.png">
                <span v-if="form.workYears=='LT_1_YEAR'">不足1年 |</span>
                <span v-else-if="form.workYears=='ONE_TO_THREE'">1-3年 |</span>
                <span v-else-if="form.workYears=='THREE_TO_FIVE'">3-5年 |</span>
                <span v-else-if="form.workYears=='FIVE_TO_EIGHT'">5-8年 |</span>
                <span v-else-if="form.workYears=='EIGHT_TO_TEN'">8-10年 |</span>
                <span v-else-if="form.workYears=='GT_TEN'">10年以上 |</span>
            </div>
            <div class="item" v-if="form.highestEducation">
                <img src="@/assets/images/学历 icon@2x.png">
                <span>{{ form.highestEducation }}</span>
            </div>
            <div class="item" v-if="form.jobStatusOptions">
                <img src="@/assets/images/当前状态@2x.png">
                <span>
                    <span v-if="form.jobStatusOptions=== 'immediately'">离职-随时到岗</span>
                    <span v-if="form.jobStatusOptions=== 'open_to_opportunities'">在职-考虑机会</span>
                    <span v-if="form.jobStatusOptions=== 'one_month'">在职-月内到岗</span>
                    <span v-if="form.jobStatusOptions=== 'not_looking'">在职-暂不考虑</span>
                </span>
            </div>
            <div class="item" v-if="form.gender">
                <img src="@/assets/images/性别@2x.png">
                <span>{{form.gender==="MALE" ? '男' : '女'}}</span>
            </div>
            <div class="item" v-if="!form.gender">
                <img src="@/assets/images/性别@2x.png">
                <span>未知</span>
            </div>
            <div class="item" v-if="form.phone">
                <img src="@/assets/images/电话 icon@2x.png">
                <span>{{ hidePhoneNumber(form.phone) }}</span>
            </div>
            <div class="item" v-if="form.email">
                <img src="@/assets/images/邮箱 icon@2x.png">
                <span>{{ form.email }}</span>
            </div>
        </div>
    </div>
    <div class="editBox" v-show="startEdit" v-if="form != null">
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
                    <div :class="{ btn: true, select: form.gender == 'MALE' }" @click="form.gender = 'MALE'">
                        <span>男</span>
                    </div>
                    <div :class="{ btn: true, select: form.gender == 'FEMALE' }" @click="form.gender = 'FEMALE'">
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
import { ref, reactive } from 'vue'
import SecondConfirm from './SecondConfirm.vue'
import deepEqual from './general/deepequal'
import defaultAvatar from '@/assets/images/头像7_1@2x.png'

const props = defineProps(['id'])
const startEdit = ref(false)
const form = defineModel()
console.log("ddddd", form)
// const form_temp = ref(JSON.parse(JSON.stringify(form.value)))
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
    // if (!deepEqual(form.value, form_temp.value)) {
    //     confirmModel.value = true
    //     return
    // }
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
.user-sub {
    display: flex;
    flex-direction: column;
    gap: 13px;
    img.avatar{
        width:120px;
        height:120px;
        padding: 0 16px;
        border-radius: 50%;
    }
    &:hover {
        .username {
            .edit {
                opacity: 1;
            }
        }
    }

    .username {
        display: flex;
        align-items: center;

        h3 {
            font-size: 30px;
            padding: 0 16px;
        }

        .edit {
            opacity: 0;
            font-size: 14px;
            padding: 4px 16px;
            background-color: #e0e0e0;
            border-radius: 28px;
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