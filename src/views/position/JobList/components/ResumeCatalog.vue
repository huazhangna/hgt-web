<template>
    <div class="resume-box">
        <div class="navBar">
            <h3>简历目录</h3>
            <div class="nav">
                <p><span>个人信息</span></p>
                <p><span>个人优势</span></p>
                <p class="select"><span>期望职位</span></p>
                <p><span>工作经历</span></p>
                <p><span>项目经历</span></p>
                <p><span>教育经历</span></p>
                <!-- <p><span>资格证书</span></p>
                <p><span>自定义添加</span></p> -->

            </div>
        </div>
        <div class="content">
            <JobWantView></JobWantView>
        </div>
    </div>
</template>

<script setup>
import JobWantView from './JobWantView.vue';


</script>

<style lang="scss" scoped>
.resume-box {
    width: 100%;
    padding: 0 48px 0 32px;
    gap: 40px;
    display: flex;
    align-items: start;

    .navBar {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 157px;

        h3 {
            display: flex;
            height: 60px;
            justify-content: center;
            align-items: center;
            background-image: linear-gradient(177deg, #ffffff 0%, #f3ece2 100%);
            font-size: 20px;
        }

        .nav {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;

            p {
                display: flex;
                box-sizing: border-box;
                width: 100%;
                padding-left: 38px;
                align-items: center;
                height: 41px;

                &.select {
                    background: #f2f2f2;
                    span{
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                        background-image: var(--background-golden);
                    }
                }
            }
        }
    }

    .content {
        flex: 1;
    }
}
</style>