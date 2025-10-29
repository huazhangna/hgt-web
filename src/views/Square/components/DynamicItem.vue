<template>
    <div class="msg-box">
        <div class="user-box">
            <div class="user">
                <el-popover placement="right-start"
                    popper-style="width:270px;border-radius: 20px;box-shadow: 4px 6px 10.8px 8px rgba(0,0,0,0.03);padding: 0;"
                    trigger="click">
                    <template #default>
                        <div class="show-more">
                            <div class="top">
                                <div class="user-box">
                                    <img src="@/assets/images/头像5@2x.png" class="avatar">
                                    <div class="info">
                                        <h3>王小明</h3>
                                        <span>算法工程师·10年</span>
                                    </div>
                                </div>
                                <div class="btn">已关注</div>
                            </div>
                            <div class="content">
                                <div class="tip">
                                    动态
                                </div>
                                <div class="img-list">
                                    <img src="@/assets/images/公司图3@2x.png" class="item">
                                    <img src="@/assets/images/公司图3@2x.png" class="item">
                                    <img src="@/assets/images/公司图3@2x.png" class="item">
                                    <img src="@/assets/images/公司图3@2x.png" class="item">
                                </div>
                            </div>
                            <div class="sub-btn">
                                发消息
                            </div>
                        </div>
                    </template>
                    <template #reference>
                        <img src="@/assets/images/头像5@2x.png" alt="" class="pic">
                    </template>
                </el-popover>
                <div class="name">
                    <h3>王小明</h3>
                    <span>算法工程师·10年+</span>
                </div>
            </div>
            <img src="@/assets/images/更多_icon@2x.png" class="more">
        </div>
        <div class="msg-content">
            <h3 class="msg-title">裁员失业的“顶梁柱”小伙</h3>
            <div class="msg-text">
                “被优化时以为天塌了，房贷、孩子学费压得喘不过气。在和光通35刷到车企智能座舱架构师岗位，要求10年嵌入式开发经验——这正是我的优势！平台隐藏年龄字段，突出我的项目经历（如主导车规级系统开发），面试官根本没想到我38岁。现年薪80万+股权，比失业前翻倍。”
            </div>
            <ImgListBox v-if="imgList.length" :img-list="imgList"></ImgListBox>
            <div class="operation-box">
                <div class="item"><img class="icon" src="@/assets/images/点赞 icon@2x.png">点赞</div>
                <div class="item"><img class="icon" src="@/assets/images/评论 icon@2x.png">评论</div>
                <div class="item"><img class="icon" src="@/assets/images/转发 icon@2x.png">转发</div>
                <div class="item"><img class="icon" src="@/assets/images/收藏 icon@2x.png">收藏</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import pic from '@/assets/images/图11@2x.png'
import ImgListBox from './ImgListBox.vue';

const imgList = ref([pic, pic, pic, pic, pic, pic])
</script>

<style lang="scss" scoped>
.show-more {
    padding: 24px 0;
    padding-bottom: 0;
    display: flex;
    flex-direction: column;
    height: 200px;

    .top {
        padding: 0 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .user-box {
            display: flex;
            gap: 5px;
            align-items: center;

            img.avatar {
                width: 44px;
                height: 44px;
                border-radius: 50%;
            }

            .info {
                h3 {
                    font-size: 16px;
                    font-weight: 800;
                }
            }
        }

        .btn {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 67px;
            height: 28px;
            background: #f2f2f2;
            border-radius: 4px;
        }
    }

    .content {
        padding: 0 24px;
        display: flex;
        align-items: center;
        height: 80px;
        gap: 8px;
        color: #000;
        font-size: 16px;
        border-bottom: 1px solid #e8e8e8;

        .tip {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-shrink: 0;
            width: 40px;
        }

        .img-list {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 7px;

            img {
                width: 100%;
                object-fit: contain;
                border-radius: 8px;
            }
        }
    }

    .sub-btn {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        color: transparent;
        background-clip: text;
        -webkit-background-clip: text;
        font-weight: 800;
        background-image: var(--background-golden);

    }
}

.msg-box {
    padding: 32px;
    background: #fafafa;
    border-radius: 20px;
    display: flex;
    flex-direction: column;

    .user-box {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .user {
            display: flex;
            gap: 6px;

            img.pic {
                border-radius: 50%;
                height: 44px;
                width: 44px;
            }

            .name {
                display: flex;
                flex-direction: column;
                font-size: 16px;

                span {
                    font-size: 14px;
                }
            }

        }

        img.more {
            width: 24px;
            height: 24px;
        }
    }

    .msg-content {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 24px;

        h3.msg-title {
            font-size: 20px;
        }

        .msg-text {
            font-size: 18px;
        }
    }

    .operation-box {
        margin-top: 35px;
        display: flex;
        gap: 33px;
        font-size: 16px;

        .item {
            display: flex;
            align-items: center;

            img.icon {
                width: 20px;
                height: 20px;
            }
        }
    }
}
</style>