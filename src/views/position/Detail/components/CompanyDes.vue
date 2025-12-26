<template>
    <div class="box-card">
        <div class="title">
            <h3>公司信息</h3>
        </div>
        <div class="companyInfo-box">
            <div class="info">
                <img class="comIcon" v-if="form.companyLogo" :src="form.companyLogo">
                <img class="comIcon" v-else src="@/assets/images/企业1@2x.png">
                <h3 v-if="form.companyName != null">{{form.companyName.length>8 ? form.companyName.substring(0, 8) : form.companyName}}</h3>
                <h3 v-if="form.companyName != null">{{form.companyName.length>8 ? '…' : '' }}</h3>
            </div>
             <span class="tag rz">
                <img class="rzIcon" src="@/assets/images/企业认证 icon@2x.png">
                {{ form.isVerified == 1 ? '已认证':'未认证'}}
            </span> 
        </div>
        <div class="assetBox">
            <div class="tag" >
                <img class="tagIcon" src="@/assets/images/其他 icon@2x.png" alt="">
                <span>{{form.financingStage}}</span>
            </div>
            <div class="tag">
                <img class="tagIcon" src="@/assets/images/其他 icon@2x.png" alt="">
                <span>{{ form.companyScale }}</span>
            </div>
            <div class="tag">
                <img class="tagIcon" src="@/assets/images/其他 icon@2x.png" alt="">
                <span>其他生活服务</span>
            </div>
        </div>
        <!-- <div class="moreJob-btn goldenBorder" @click='gotoComp'>
            <span>查看更多职业</span>
        </div>  -->
    </div>
</template>

<script setup>
 const form = defineModel()

 const detail = defineModel('positionDetail')
 import { useRouter } from 'vue-router';
 const router = useRouter()
const gotoComp = () => {
 
    const route = router.resolve({ path: `/comany/${form.value.id}/recruitment` });
    window.open(route.href, '_blank')
}

</script>

<style lang="scss" scoped>
.goldenBorder {
    z-index: 1;
    position: relative;

    &:hover{
       text-decoration: underline;
       text-decoration-color:#dfbd81
    } 
}

.goldenBorder::before {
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

    &:hover{
        opacity: 0.9;
    }
}

.box-card {
    .title {
        display: flex;
        justify-content: space-between;
        align-items: start;

        h3 {
            font-size: 24px;
            color: #666666;
        }

        .moreBox {
            span {
                font-size: 16px;
                background: var(--background-golden);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
            }

            img.update {
                width: 20px;
                height: 20px;
                vertical-align: middle;
                margin-left: 4px;
            }
        }
    }

    .companyInfo-box {
        display: flex;
        margin: 35px 0;
        justify-content: start;
        align-items: center;

        .info {
            display: flex;
            justify-content: center;
            align-items: center;

            img.comIcon {
                width: 48px;
                height: 48px;
                vertical-align: middle;
                margin-right: 16px;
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

    .assetBox {
        display: flex;
        flex-direction: column;
        gap: 20px;
        margin-bottom: 24px;

        .tag {
            display: flex;
            justify-content: start;
            align-items: center;

            img.tagIcon {
                width: 20px;
                height: 21px;
                margin-right: 8px;
            }
        }
    }

    .moreJob-btn {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 49px;

        span {
            color: transparent;
            background: var(--background-golden);
            font-size: 18px;
            -webkit-background-clip: text;
            background-clip: text;
        }
    }
}
</style>