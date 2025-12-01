<template>
    <div class="navBar-box">
        <div class="w">
            <div class="breadcrumbBox">
                <Breadcrumb></Breadcrumb>
            </div>
            <div class="companyInfo-box">
                <div class="left">
                    
                    <div class="company-pic">
                        <img v-if="info.companyLogo" :src="info.companyLogo" />
                        <img v-else src="@/assets/images/企业1.png" />
                    </div>
                    <div class="company-info">
                        <div class="title">
                            <h3>{{info.companyName}}</h3>
                            <span class="tag rz">
                                <img class="rzIcon" src="@/assets/images/企业认证 icon@2x.png">
                                企业认证
                            </span>
                        </div>
                        <span class="address">{{info.address}}</span>
                    </div>
                </div>
                <div class="right"></div>
            </div>
            <div class="routeLinkBox">
                <RouterLink class="router-item" :to="`/comany/${$route.params.id}`">
                    <span class="rotuter-text">公司主页</span>
                </RouterLink>
                <RouterLink class="router-item" :to="`/comany/${$route.params.id}/recruitment`">
                    <span class="rotuter-text">在招职位（32）</span>
                </RouterLink>
                <!-- <RouterLink class="router-item" :to="`/comany/${$route.params.id}/dynamic`">
                    <span class="rotuter-text">最新动态</span>
                </RouterLink>
                <RouterLink class="router-item" :to="`/comany/${$route.params.id}/evaluate`">
                    <span class="rotuter-text">公司点评</span>
                </RouterLink> -->
            </div>
        </div>
    </div>
    <div class="router-box">
        <div class="w">
            <RouterView />
        </div>
    </div>
    <FooterView></FooterView>
</template>

<script setup>
import Breadcrumb from '@/components/Breadcrumb.vue';
import FooterView from '@/components/FooterView.vue';
import { ref, onMounted, watch } from 'vue';
import { getCompanyInfo } from '@/apis/company'
import { useRoute } from 'vue-router';
const info = ref({})
const route = useRoute()
console.log("route", route.params.id)
onMounted(()=>{
    getCompanyInfos() 
})
const getCompanyInfos = async() => {
    info.value = await getCompanyInfo(route.params.id)
    console.log("公司信息12", info)
}
</script>

<style lang="scss">
.navBar-box {

    .companyInfo-box {
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 298px;

        .left {
            flex: 1;
            display: flex;
            align-items: center;
            gap: 8px;
            height: 100%;

            .company-pic {
                width: 97px;
                height: 97px;

                img {
                    width: 100%;
                    height: 100%;
                }
            }

            .company-info {
                .title {
                    display: flex;
                    align-items: center;
                    margin-bottom: 12px;

                    h3 {
                        font-size: 28px;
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
    width: 100vw;
    min-height: 100px;
    padding: 24px 0;
    background-color: #f1f3f8;

}
</style>