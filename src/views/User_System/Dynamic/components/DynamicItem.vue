<template>
    <div class="msg-box">
        <div class="user-box">
            <div class="user">
                <img src="@/assets/images/头像5@2x.png" alt="" class="pic">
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
            <div class="imgBox">
                <ImgListView class="imgCtx" :width="180" :height="100" :img-list="imgList"></ImgListView>
            </div>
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
import { ref } from 'vue'
import companyPic_1 from '@/assets/images/公司图1@2x.png'
import companyPic_2 from '@/assets/images/公司图2@2x.png'
import companyPic_3 from '@/assets/images/公司图3@2x.png'
import ImgListView from '@/components/ImgListView.vue'

const imgList = ref([companyPic_1, companyPic_2, companyPic_3, companyPic_1, companyPic_2, companyPic_3])
</script>

<style lang="scss" scoped>
.msg-box {
    width: 100%;
    padding: 32px;
    background-color: inherit;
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