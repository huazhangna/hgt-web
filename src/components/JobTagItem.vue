<template>
    <div class="job-item" :class="{ select: select }">
        <div class="job-item-top">
            <div class="title">
                <h3 :class="{ select: select }">电商客服经理</h3>
                <h3 class="salary">7k-12k</h3>
            </div>
            <div class="tagbox">
                <span class="tag">
                    8-10年
                </span>
                <span class="tag">
                    本科
                </span>
                <span class="tag">
                    全职
                </span>
                <span class="tag">
                    五险一金
                </span>
                <span class="tag">
                    周末双休
                </span>
            </div>
        </div>
        <div class="job-item-buttom">
            <div class="for">
                <img src="@/assets/images/小红书 icon.png" alt="">
                <span>爵冠口腔</span>
            </div>
            <div class="address">
                西安 雁塔区 科技二路
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

const props = defineProps({
    select: { default: false, type: Boolean }
})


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

    &.select {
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