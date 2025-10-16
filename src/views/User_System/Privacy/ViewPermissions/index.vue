<template>
    <div class="base-item-box">
        <div class="title">
            <h3>老板查看权限</h3>
            <span>隐藏简历后，你将不会被推荐给老板，除非你与对方建立联系，否则老板无法查看你的简历，也无法与你沟通。</span>
        </div>
        <div class="switch-box">
            <div class="item">
                <div>对老板隐藏简历</div>
                <el-switch></el-switch>
            </div>
            <div class="item">
                <div>对老板隐藏求职偏好</div>
                <el-switch></el-switch>
            </div>
            <!-- <div class="item">
                <div>仅对中介/猎头等经纪人隐藏简历</div>
                <el-switch></el-switch>
            </div> -->
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

</script>

<style lang="scss" scoped>
.base-item-box {
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding: 32px;
    padding-bottom: 0;

    &>.title {
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;

        h3 {
            font-weight: 400;
            font-size: 24px;
        }

        span {
            font-size: 16px;
            color: #666666;
        }
    }

    &>.switch-box {
        display: flex;
        flex-direction: column;

        .item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 18px;
            width: 388px;
            height: 63px;
        }
    }
}
</style>