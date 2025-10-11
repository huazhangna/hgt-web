<template>
    <div class="project-item" :class="{ select: select }">
        <div class="project-item-top">
            <div class="pic">
                <img src="@/assets/images/公司logo1@2x.png">
            </div>
            <div class="sub">
                <div class="top">
                    <h3>西安鼎盛技术有限公司有限公司有限公司有限公司</h3>
                    <div class="address">西安</div>
                </div>
                <div class="description">
                    高端软件定制开发，覆盖部队、政企、工业、医疗、新能源、汽车软件、ERP、CQB软件、ERP、CQB软件、ERP、CQB
                </div>
            </div>
        </div>
        <div class="project-item-buttom">
            <span class="tag">企业建站</span>
            <span class="tag">软件开发</span>
            <span class="tag">产品定制</span>
            <span class="tag">智能软硬件</span>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

const props = defineProps({
    select: { default: false, type: Boolean },
})
</script>

<style lang="scss" scoped>
.project-item {
    position: relative;
    margin-bottom: 24px;
    display: flex;
    z-index: 1;
    flex-direction: column;
    background: #ffffff;
    border-radius: 30px;
    width: 100%;
    height: 193px;

    &.select {
        box-shadow: 2px 2px 13.1px 0px rgba(0, 0, 0, 0.08);
    }

    &.select::before {
        content: '';
        position: absolute;
        z-index: -1;
        top: -1px;
        left: -1px;
        right: -1px;
        bottom: -1px;
        background: var(--background-golden);
        border-radius: 32px;
        mask-composite: exclude;
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        padding: 1px;
    }

    .project-item-top {
        display: flex;
        gap: 8px;
        padding: 32px;
        padding-bottom: 16px;
        border-bottom: 1px solid #f2f2f2;
        flex: 1;

        .pic {
            width: 82px;
            height: 82px;
            flex-shrink: 0;

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
        }

        .sub {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 8px;
            min-width: 0;

            .top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 24px;
                min-width: 0;

                h3 {
                    flex: 1;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                    font-size: 22px;
                    min-width: 0;
                }

                div.address {
                    display: flex;
                    align-items: center;
                    gap: 2px;
                    font-size: 16px;
                    color: #666666;
                    flex-shrink: 0;

                    &::before {
                        display: block;
                        content: '';
                        width: 12px;
                        height: 14px;
                        background-image: url(@/assets/images/定位icon@2x.png);
                        background-size: cover;
                    }
                }
            }

            .description {
                display: -webkit-box;
                line-clamp: 2;
                -webkit-line-clamp: 2; 
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
                font-size: 16px;
                line-height: 1.4;
                max-height: 2.8em;
            }
        }

    }

    .project-item-buttom {
        display: flex;
        padding: 17px 32px;
        height: 63px;
        gap: 16px;
        border-radius: 0 0 30px 30px;

        .tag {
            padding: 4px 8px;
            font-size: 16px;
            background: #f2f2f2;
            border-radius: 4px;
            white-space: nowrap; // 防止标签内文字换行
        }
    }
}
</style>
