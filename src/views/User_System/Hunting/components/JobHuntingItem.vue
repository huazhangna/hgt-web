<template>
    <div class="jobHunting-item-box" v-for="(item, index) in forms" :key="index">
        <h3 style="line-height: 63px; padding:0 32px; border-bottom: 2px solid #f6f7fb;" v-if="index==0">我的申请</h3>
        <div class="top">
            
            <div class="top-left">
                
                <h3>{{item.positionTitle}}</h3>
      
                <div class="sub">
                    <h3 class="salary">{{ item.salaryRange }}</h3>
                    <!-- <div class="tags-box">
                        <div class="tag">本科</div>
                        <div class="tag">全职</div>
                        <div class="tag">五险一金</div>
                    </div> -->
                </div>
            </div>
            <div class="top-right">
                <img v-if="item.companyLogo" :src="item.companyLogo" class="logo">
                <img v-else src="@/assets/images/企业1.png" class="logo">
                <div class="company-info">
                    <div class="company-name">{{item.companyName}}</div>
                    <!-- <div class="tags-box">
                        <div class="tag">医疗</div>
                        <div class="tag">20-99人</div>
                    </div> -->
                </div>
            </div>
        </div>
        <!-- <div class="bottom">
            <div class="hr-info">
                <img src="@/assets/images/头像1@2x.png" class="avatar">
                王女士
            </div>
            <span>人事</span>
        </div> -->
    </div>
</template>

<script setup>
const forms = defineModel()
console.log("forms", forms)
</script>

<style lang="scss" scoped>
.jobHunting-item-box {
    display: flex;
    flex-direction: column;
    height: 186px;
    background: #ffffff;
    border-radius: 30px;
    box-shadow: 5px 6px 15.3px 0px #eaecf5;

    .top {
        flex: 1;
        flex-shrink: 0;
        padding: 0 32px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .top-left {
            display: flex;
            flex-direction: column;
            gap: 17px;

            h3 {
                font-size: 22px;

                &.salary {
                    color: #FF5F57;
                }
            }

            .sub {
                display: flex;
                align-items: center;
                gap: 16px;

                .tags-box {
                    display: flex;
                    gap: 16px;

                    .tag {
                        font-size: 16px;
                        padding: 4px 8px;
                        background: #f0f0f0;
                        border-radius: 4px;
                        color: #666666;
                    }
                }
            }
        }

        .top-right {
            display: flex;
            align-items: center;
            gap: 6px;
            width: 290px;

            img.logo {
                height: 56px;
                width: 56px;
            }

            .company-info {
                display: flex;
                flex-direction: column;
                gap: 5px;

                .company-name {
                    font-size: 20px;
                    font-weight: bolder;
                }

                .tags-box {
                    display: flex;
                    align-items: center;
                    gap: 16px;

                    .tag {
                        font-size: 16px;
                        padding: 4px 8px;
                        background: #f0f0f0;
                        border-radius: 4px;
                        color: #666666;
                    }
                }
            }
        }
    }

    .bottom {
        flex-shrink: 0;
        display: flex;
        align-items: center;
        height: 53px;
        padding: 0 33px;
        gap: 16px;
        font-size: 16px;
        background: #f2f2f2;

        .hr-info {
            display: flex;
            gap: 4px;

            img.avatar {
                width: 23px;
                height: 23px;
                background: #ffffff;
                border-radius: 4px;
            }
        }
    }
}
</style>