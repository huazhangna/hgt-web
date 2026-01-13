<template>
    <div class="user-column-box" v-show="!startEdit">
        <div class="nav-title" :id="id">
            <h3>教育经历</h3>
       
        </div>
        <div class="item" v-if="form">
            <div class="school-item" v-for="(item, index) in form" :key="index">
                <div class="school-info">
                    <!-- <img src="@/assets/images/学校 logo@2x.png" class="avatar"> -->
                    <img :src="item.universityLogoUrl" class="avatar" 
                    @error="handleImageError">
                    <div class="info-box">
                        <div class="top">
                            <h3>{{ item.university || '学校名称尚未填写' }}</h3>
                            <span>
                                <span v-if="item.enrollmentDate">{{ item.enrollmentDate.substring(0,7) }}至</span>
                                <span v-if="item.graduationDate">{{ item.graduationDate.substring(0,7) }}</span></span>
                        </div>
                        <div class="sub">
                            <span>{{ item.major }}</span>
                            <span>{{ item.educationLevel }}</span>
                        </div>
                    </div>
                </div>
                <div class="experience-box">
                    <h3>培训与核心经验</h3>
                    <span>{{ item.campusExperience }}</span>
                </div>

            </div>
        </div>
      
    </div>
</template>

<script setup>
const form = defineModel()
// 图片加载失败处理
const handleImageError = (event) => {
    // 如果图片加载失败，使用默认图片
   // event.target.src = defaultLogoUrl
    event.target.onerror = null // 防止无限循环
}
</script>

<style lang="scss" scoped>
.user-column-box {
    border-radius: 6px;

    &:hover {
        .nav-title {
            .edit {
                opacity: 1;
            }
        }
    }

    .nav-title {
        display: flex;
        align-items: center;
        position: relative;
        font-weight: 800;
        margin-bottom: 24px;
        padding: 0 16px;
        gap: 4px;
        font-size: 22px;

        h3 {
            font-size: 22px;
        }

        .edit {
            position: absolute;
            top: 50%;
            right: 16px;
            transform: translateY(-50%);
            opacity: 0;
            font-size: 14px;
            padding: 4px 16px;
            background: #f2f2f2;
            border-radius: 28px;

            span {
                color: #000000;
            }

        }

        &::before {
            content: '';
            display: block;
            width: 4px;
            height: 20px;
            background-image: var(--background-golden);
        }
    }


    .item {
        display: flex;
        flex-direction: column;
        gap: 0px;
        font-size: 16px;
        white-space: pre-wrap;
        word-wrap: break-word;

        .school-item {
            position: relative;
            padding: 16px 16px;
            border-radius: 6px;
            display: flex;
            flex-direction: column;


            .school-info {
                display: flex;
                gap: 8px;
                margin-bottom: 16px;

                img.avatar {
                    width: 68;
                    height: 68px;
                }

                .info-box {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;

                    .top {
                        display: flex;
                        align-items: center;
                        gap: 16px;

                        h3 {
                            font-size: 20px;
                        }

                        span {
                            font-size: 16px;
                            color: #666666;
                        }
                    }

                    .sub {
                        display: flex;
                        font-size: 16px;
                        color: #666666;
                        gap: 16px;
                    }
                }
            }

            .experience-box {
                display: flex;
                flex-direction: column;
                gap: 8px;

                h3 {
                    font-size: 18px;
                }

                span {
                    font-size: 16px;
                }
            }
        }
    }
}

.editBox {
    border-radius: 20px;
    padding: 16px;
    background-color: #f8f8f8;

    .column-box {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 23px;
        padding: 24px 0;

        .column-item {
            display: flex;
            flex-direction: column;
            gap: 11px;

            .title {
                font-size: 14px;
            }

            .item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 24px;

                .btn {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex: 1;
                    height: 52px;
                    background: #f2f2f2;
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;

                    &.select {
                        background-image: var(--background-lightGolden2);

                        span {
                            color: transparent;
                            background-image: var(--background-golden);
                            background-clip: text;
                            -webkit-background-clip: text;
                        }
                    }
                }
            }
        }
    }

    .sub-box {
        display: flex;
        justify-content: space-between;
        gap: 24px;

        .noneMe {
            padding-left: 5px;
            display: flex;
            gap: 3px;
            align-items: center;

            span {
                font-size: 16px;
            }
        }

        .btnBox {
            display: flex;
            justify-content: center;
            gap: 24px;

            .btn {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 132px;
                height: 41px;
                border: 1px solid #000000;
                border-radius: 8px;

                &.sub {
                    background-image: var(--background-golden);
                    border: none;
                    color: #fff;
                }
            }
        }
    }
}
</style>