<template>
    <div class="quick-replies-box">
        <div class="top-title">
            <h3>常用语</h3>
            <div class="btn">
                <img src="@/assets/images/添加常用语  icon@2x.png" class="icon" />
                <span>添加常用语</span>
            </div>
        </div>
        <div class="quick-replies-list">
            <div class="item" v-for="item in messageList">
                <span class="text">{{ item }}</span>
                <div class="btn-box">
                    <div class="btn">
                        <span>编辑</span>
                    </div>
                    <div class="btn">
                        <span>删除</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const messageList = ref([
    '感谢机会，期待进一步沟通。',
    '团队目前的核心挑战是什么？',
    '贵司的发展理念与我职业规划高度契合。',
    '这个岗位的短期核心KPI是什么？团队如何协作达成？',
    '擅长跨部门协作，曾带领5人团队提前完成千万级目标',
    '感谢您的时间，无论结果如何，都期待未来有机会合作。',
    '希望深耕新能源领域，未来3年成为行业专家，与公司共同成长',
    '基于市场调研和自身贡献，期望年薪100万，相信贵司有合理评估。'
])
</script>

<style lang="scss" scoped>
.quick-replies-box {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 27px;
    padding: 28px 32px;
    padding-right: 0;

    .top-title {
        margin-right: 32px;
        flex-shrink: 0;
        display: flex;
        justify-content: space-between;
        align-items: center;

        h3 {
            font-size: 24px;
            font-weight: 400;
        }

        .btn {
            display: flex;
            align-items: center;
            justify-content: center;
            background-image: var(--background-lightGolden3);
            padding: 8px 24px;
            border-radius: 4px;

            img.icon {
                width: 20px;
                height: 20px;
            }

            span {
                font-weight: 800;
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
                background-image: var(--background-golden);
                font-size: 14px;
            }
        }
    }

    .quick-replies-list {
        flex-shrink: 0;
        padding-right: 32px;
        flex: 1;
        overflow: auto;
        display: flex;
        flex-direction: column;

        .item {
            flex-shrink: 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border: 1px solid #F2F2F2;
            border-bottom-color: transparent;
            height: 70px;
            padding: 0 16px;

            &:last-child {
                border-bottom-color: #F2F2F2;
            }

            &:hover {
                background-color: #fcfaf7;
            }

            span.text {
                font-size: 16px;
            }

            .btn-box {
                display: flex;
                gap: 16px;

                .btn {

                    padding: 8px 16px;
                    border-radius: 8px;

                    &:hover {
                        background-image: var(--background-lightGolden3);

                        span {
                            font-weight: 800;
                            color: transparent;
                            background-clip: text;
                            -webkit-background-clip: text;
                            background-image: var(--background-golden);
                        }
                    }

                    span {
                        font-size: 16px;
                    }
                }
            }
        }
    }
}
</style>