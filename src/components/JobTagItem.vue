<template>
    <div class="job-item" :class="{ select: select }">
        
        <div class="job-item-top">
            <div class="title">
               
                <h3 v-if="positionItem.title" :class="{ select: select }">
                    <span>{{ positionItem.title.length > 8 ? positionItem.title.substring(0, 8) : positionItem.title}}</span> 
                    <span>{{ positionItem.title.length > 8 ? '…' : ''}}</span>
                </h3>
                <h3 v-else :class="{ select: select }">
                    <span>{{ positionItem.name.length > 8 ? positionItem.name.substring(0, 8) : positionItem.name}}</span> 
                    <span>{{ positionItem.name.length > 8 ? '…' : ''}}</span>
                </h3>
                <h3 class="salary" v-if="positionItem.salaryDown && positionItem.salaryUp">{{ salaryFormat(positionItem.salaryDown) }}-{{ salaryFormat(positionItem.salaryUp) }}k
                </h3>
            </div>
            <div class="tagbox" v-if="positionItem.workExperience">
                <span v-if="positionItem.type" class="tag" style="font-weight: bold;">
                    {{ positionItem.type }}
                </span>                
                <span v-if="positionItem.workExperience =='LT_1_YEAR'" class="tag">1年以下</span>
                <span v-if="positionItem.workExperience =='ONE_TO_THREE'" class="tag">1~3年</span>
                <span v-if="positionItem.workExperience =='THREE_TO_FIVE'" class="tag">3~5年</span>
                <span v-if="positionItem.workExperience =='FIVE_TO_EIGHT'" class="tag">5~8年</span>
                <span v-if="positionItem.workExperience =='EIGHT_TO_TEN'" class="tag">8~10年</span>
                <span v-if="positionItem.workExperience =='GT_TEN'" class="tag">10年以上</span>
                <span v-if="positionItem.eduBack" class="tag">
                    {{ positionItem.eduBack }}
                </span>
                <span v-if="positionItem.name && positionItem.title" class="tag">{{ positionItem.name }}</span>
            </div>
        </div>
        <div class="job-item-buttom">
            <div class="for">
                <img v-if="positionItem.companyLogo" :src="positionItem.companyLogo" alt="">
                <img v-else src="@/assets/images/企业1.png" alt="企业1.png">
                <span v-if="positionItem.companyName">{{positionItem.companyName.length>10 ? positionItem.companyName.substring(0,8):positionItem.companyName}}</span>
                <span v-if="positionItem.companyName">{{positionItem.companyName.length>10 ? '…':''}}</span>
            </div>
            <div class="address" v-if="positionItem.cityArr && positionItem.cityArr.length>3">
                <span v-if="positionItem.cityArr[1] !='市辖区'">
                   {{positionItem.cityArr[1]}} {{positionItem.cityArr[2]}} {{positionItem.cityArr[3]}} 
                </span>
                <span v-if="positionItem.cityArr[1] =='市辖区'">
                    {{positionItem.cityArr[0]}} {{positionItem.cityArr[2]}} {{positionItem.cityArr[3]}} 
                 </span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

const props = defineProps({
    select: { default: false, type: Boolean },
    positionItem: { default: {}, type: Object }
})

// 薪水格式化
const salaryFormat = (num) => {
    if (isNaN(num)) return num
    return num > 9999 ? (num / 1000) + 'k' : num
}

</script>

<style lang="scss" scoped>
.job-item {
    position: relative;
    margin-bottom: 24px;
    display: flex;
    z-index: 1;
    flex-direction: column;
    background: #ffffff;
    border-radius: 30px;
    width: 459px;
    height: 186px;

    &.select, &:hover {
        box-shadow: 2px 2px 13.1px 0px rgba(0, 0, 0, 0.08);
    }

    &.select::before {
        content: '';
        position: absolute;
        z-index: -1;
        top: -1px;
        left: -1px;
        right: -1px;
        bottom: -1px;
        background: linear-gradient(90deg, #b58542, #dfbd81);
        border-radius: 32px;
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask-composite: exclude;
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        padding: 1px;
    }

    .job-item-top {
        padding: 32px;
        padding-bottom: 0;
        flex: 1;

        .title {
            display: flex;
            justify-content: space-between;
            font-size: 22px;

            h3.select {
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
            }


            h3.salary {
                color: #F33535;
            }
        }

        .tagbox {
            margin-top: 20px;
            display: flex;
            column-gap: 17px;
            flex-wrap: wrap;

            span.tag {
                display: inline-block;
                padding: 4px 8px;
                color: #666666;
                background: #f0f0f0;
                border-radius: 4px;
                font-size: 16px;
            }
        }
    }

    .job-item-buttom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 33px;
        height: 53px;
        border-radius: 0 0 30px 30px;
        background-color: #e7ebf3;

        img {
            width: 21px;
            height: 21px;
            vertical-align: middle;
            margin-right: 4px;
        }

        .for,
        .address {
            font-size: 16px;
        }

        .address {
            color: #666666;
        }
    }
}
</style>