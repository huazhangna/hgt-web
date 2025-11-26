<template>
    <div class="box-card">
        <div class="title">
            <h3>工作时间</h3>
            <div class="edit-box" @click="openDrawer1=true">
                <img src="@/assets/images/编辑 icon1@2x.png">
                <span>编辑</span>
            </div>
        </div>
        <el-drawer class="roundedDrawer" size="67%" v-model="openDrawer1">
            <template #default>
                <div class="drawer-box">
                    
                        <div class="left">
                            <div class="title">
                                <img src="@/assets/images/职畅35+ icon@2x.png" alt="" class="logo-icon">
                                <h3>填写后将展示在</h3>
                            </div>
                        </div>
                        <div class="right">
                            <WorkingHoursView @sumb="sumb" v-model="form" />
                        </div>
                </div>
              
            </template>
            
        </el-drawer>
        <div class="advBox">
            <div class="item">
                <img src="@/assets/images/时间 icon@2x.png" alt="" class="advIcon">
                <span>{{ form.workTimeStart || '暂无' }} - {{ form.workTimeEnd || '暂无' }}</span>
            </div>
            <div class="item">
                <img src="@/assets/images/休息状态 icon@2x.png" alt="" class="advIcon">
                <span>{{ form.restType || '暂无'}}、{{ form.overtimeType || '暂无' }}</span>
            </div>
        </div>
        <div class="title mrt" >
            <h3>企业福利</h3>
            <div class="edit-box" @click="openDrawer2=true">
                <img src="@/assets/images/编辑 icon1@2x.png">
                <span>编辑</span>
            </div>
        </div>
        <el-drawer class="roundedDrawer" size="67%" v-model="openDrawer2">
            <template #default>
                <div class="drawer-box">
                    
                        <div class="left">
                            <div class="title">
                                <img src="@/assets/images/职畅35+ icon@2x.png" alt="" class="logo-icon">
                                <h3>填写后将展示在</h3>
                            </div>
                        </div>
                        <div class="right">
                            <CorporateBenefitsView @sumb="sumb" v-model="form" />
                        </div>
                </div>
              
            </template>
            
        </el-drawer>
        <div class="tagsBox" v-if="form.companyBenefitsArr">
            <span class="tag" v-for="(item, index) in form.companyBenefitsArr" :key="index">{{ item }}</span>
            <!-- <span class="tag">意外险</span>
            <span class="tag">节日礼品</span>
            <span class="tag">年度体检</span>
            <span class="tag">交通补助</span>
            <span class="tag">节日福利</span>
            <span class="tag">住房补贴</span>
            <span class="tag">团建聚餐</span>
            <span class="tag">零食下午茶</span>
            <span class="tag">带薪年假</span>
            <span class="tag">加班补助</span>
            <span class="tag">绩效奖金</span>
            <span class="tag">定期体检</span>
            <span class="tag">五险一金</span>
            <span class="tag">家庭关爱假</span>
            <span class="tag">弹性工作制</span> -->
        </div>
        <div class="tagsBox" v-else>暂无</div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import WorkingHoursView from '../../Edit/components/WorkingHoursView.vue';
import CorporateBenefitsView from '../../Edit/components/CorporateBenefitsView.vue';

const emit = defineEmits(['sumb'])
const form = defineModel()
const openDrawer1 = ref(false)
const openDrawer2 = ref(false)
const sumb = (e) => {
    openDrawer1.value = false
    openDrawer2.value = false
    emit("sumb", e)
}
</script>

<style lang="scss" scoped>
.box-card {
    .title {
        display: flex;
        justify-content: space-between;
        align-items: start;
        .edit-box{
            opacity: 0;
        }
        &:hover{
            .edit-box{
                opacity: 1;
            }
        }
        &.mrt{
            margin-top: 24px;
        }
        h3 {
            font-size: 24px;
        }

        .edit-box {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 2px;
            width: 78px;
            height: 28px;
            border-radius: 28px;
            background-image: var(--background-lightGolden3);

            img {
                width: 12px;
            }

            span {
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
                font-size: 14px;
                background-image: var(--background-golden);
            }
        }
    }

    .advBox {
        display: flex;
        flex-direction: column;
        margin-top: 24px;
        gap: 16px;

        .item {
            display: flex;
            align-items: center;
            gap: 8px;

            img.advIcon {
                width: 24px;
                height: 24px;
            }
        }
    }

    .tagsBox {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        margin-top: 24px;
        gap: 24px;

        .tag {
            display: flex;
            justify-content: center;
            align-items: center;
            color: #666666;
            font-size: 18px;
            height: 41px;
            background: #f0f0f0;
            border-radius: 4px;
        }
    }
}

.drawer-box {
    position: relative;
    display: flex;
    height: 100%;

    .left {
        position: relative;
        flex-shrink: 0;
        width: 496px;
        height: 100%;
        background-image: url('@/assets/images/暂替图 后期更换.png');
        background-position: center center;
        background-size: contain;

        .title {
            position: absolute;
            top: 100px;
            left: 56px;

            img.logo-icon {
                width: 121px;
                height: 38px;
            }

            h3 {
                font-size: 24px;
            }
        }
    }

    .right {
        margin-top: 76px;
        flex-shrink: 0;
        flex: 1;
        height: calc(100% - 76px);
        overflow: auto;
    }
}
</style>