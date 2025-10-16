<template>
    <div class="jobWant-box">
        <h3>添加求职期望</h3>
        <div class="need-box">
            <div class="column">
                <div class="item">
                    <span class="title">求职类型</span>
                    <div class="content">
                        <div class="btn select"><span>全职</span></div>
                        <div class="btn"><span>兼职</span></div>
                    </div>
                </div>
                <div class="item">
                    <span class="title">职位类型</span>
                    <div class="content">
                        <el-input v-model="form.want" placeholder="选择期望的职业"></el-input>
                    </div>
                </div>
            </div>
            <div class="column">
                <div class="item">
                    <span class="title">薪资要求</span>
                    <div class="content" style="gap: 16px;">
                        <el-select v-model="form.min" placeholder="选择薪资范围"></el-select>
                        <span>至</span>
                        <el-select v-model="form.max" placeholder="选择薪资范围"></el-select>
                    </div>
                </div>
                <div class="item">
                    <span class="title">工作城市</span>
                    <div class="content">
                        <el-select v-model="form.city" placeholder="请选择城市"></el-select>
                    </div>
                </div>
            </div>
            <div class="column">
                <div class="item">

                </div>
                <div class="sub-box">
                    <div class="sub-btn close">取消</div>
                    <div class="sub-btn submit useBtn">保存</div>
                </div>
            </div>
        </div>
        <div class="experience-box">
            <h3>工作经历</h3>
            <div class="experience-item">
                <div class="title">
                    <div class="job-name">
                        <span>西安快小手科技有限公司</span>
                        <span>项目经理</span>
                    </div>
                    <div class="time">2022-08至今</div>
                </div>
                <div class="detail">
                    1.负责快小手相关业务用户体验设计工作<br />
                    2.参与项目前期需求分析，对产品需求有清晰准确的理 解和把握，能够完成重要复杂项目的界面设计并推动落地<br />
                    3.跟进用户诉求完成探索创新，把控落地的可行性<br />
                    4.具有扎实的设计功底，较强的审美能力，熟知设计系 统和行业设计相关专业知识5.主动性强，对新事物有好奇心，善于运用各类设计方法解决用户体验问题
                </div>
            </div>
            <div class="experience-item">
                <div class="title">
                    <div class="job-name">
                        <span>西安软通动刀科技有限公司</span>
                        <span>项目助理</span>
                    </div>
                    <div class="time">2012-09至2022-07</div>
                </div>
                <div class="detail">
                    1.辅助设计app相关业务用户体验设计工作:<br/>
                    2.参与项目前期需求分析，对产品需求有清晰准确的理 解和把握，能够完成重要复杂项目的界面设计并推动落地<br/>
                    3.跟进用户诉求完成探索创新，把控落地的可行性<br/>
                    4.具有扎实的设计功底，较强的审美能力，熟知设计系 统和行业设计相关专业知识
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive } from 'vue';

const form = reactive({
    type: '',
    want: '',
    min: '',
    max: '',
    city: ''
})
</script>

<style lang="scss" scoped>
.jobWant-box {
    &>h3 {
        display: flex;
        height: 60px;
        justify-content: start;
        align-items: center;
        padding-left: 16px;
        background-image: linear-gradient(177deg, #ffffff 0%, #f3ece2 100%);
        font-size: 20px;
    }

    .need-box {
        display: flex;
        flex-direction: column;
        gap: 24px;
        padding: 16px;
        background: #fafafa;
        border-radius: 20px;
        margin-bottom: 10px;

        .column {
            display: grid;
            column-gap: 24px;
            grid-template-columns: repeat(2, 1fr);

            .item {
                display: flex;
                flex-direction: column;
                gap: 8px;

                .title {
                    font-size: 16px;
                }

                .content {
                    display: flex;
                    gap: 24px;
                    justify-content: space-between;
                    align-items: center;

                    .btn {
                        flex: 1;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 52px;
                        background: #f2f2f2;
                        border-radius: 8px;

                        &.select {
                            background-image: var(--background-lightGolden2);
                            border: 1px solid #c2985b;

                            span {
                                color: transparent;
                                background-clip: text;
                                -webkit-background-clip: text;
                                background-image: var(--background-golden);
                            }
                        }

                    }
                }

            }

            .sub-box {
                display: flex;
                justify-content: end;
                gap: 24px;

                .sub-btn {
                    display: flex;
                    user-select: none;
                    justify-content: center;
                    align-items: center;
                    width: 132px;
                    height: 41px;
                    border-radius: 8px;
                    font-size: 18px;

                    &.close {
                        border: 1px solid #666666;
                        background-color: #fff;
                    }

                    &.submit {
                        background-image: var(--background-golden);
                        color: #fff;
                    }
                }
            }
        }
    }

    .experience-box {
        padding: 16px;

        h3 {
            display: flex;
            height: 60px;
            justify-content: start;
            align-items: center;
            font-size: 22px;
        }

        .experience-item {
            display: flex;
            flex-direction: column;
            margin-bottom: 16px;
            gap: 8px;

            .title {
                display: flex;
                justify-content: space-between;
                align-items: center;

                .job-name {
                    display: flex;
                    gap: 40px;
                    font-weight: 800;
                    font-size: 18px;
                }

                .time {
                    font-size: 16px;
                    color: #666666;
                }
            }

            .detail {
                font-size: 16px;
                color: #000000;
                line-height: 32px;
            }
        }
    }
}
</style>