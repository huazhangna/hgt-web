<template>
    <PromptModel v-model="showMakeResume" :positionModel="positionModel" :notPadding="true">
        <template #title>
            <h3 class="tip">资格证书</h3>
        </template>
        <template #default>
            <div class="showMakebox">
                <div class="searchBar-box">
                    <span class="get">已选择</span>
                    <div class="tags" v-drag-scroll>
                        <div class="tag">
                            <span>大学英语四级</span>
                            <div class="del">×</div>
                        </div>
                        <div class="tag">
                            <span>雅思6.0分</span>
                            <div class="del">×</div>
                        </div>
                        <div class="tag">
                            <span>英语专业四级</span>
                            <div class="del">×</div>
                        </div>
                        <div class="tag">
                            <span>英语专业八级</span>
                            <div class="del">×</div>
                        </div>
                    </div>
                    <div class="search-ctx">
                        <input type="text" placeholder="搜索证书名称">
                        <div class="btn useBtn">确认</div>
                    </div>
                </div>
                <div class="search-content">
                    <div class="nav-bar-box">
                        <div class="menu-box">
                            <div class="item">
                                <span>推荐证书</span>
                            </div>
                            <div class="item select">
                                <span>英语类<a><i>4</i></a></span>
                            </div>
                            <div class="item">
                                <span>外语类</span>
                            </div>

                            <div class="item">
                                <span class="use">IT类<a><i>1</i></a></span>
                            </div>
                            <div class="item">
                                <span>项目管理类</span>
                            </div>
                            <div class="item">
                                <span>会计类</span>
                            </div>
                            <div class="item">
                                <span>审计类</span>
                            </div>
                            <div class="item">
                                <span>统计类</span>
                            </div>
                            <div class="item">
                                <span>精算类</span>
                            </div>
                            <div class="item">
                                <span>金融类</span>
                            </div>
                            <div class="item">
                                <span>英语类</span>
                            </div>
                            <div class="item">
                                <span>英语类</span>
                            </div>
                            <div class="item">
                                <span>英语类</span>
                            </div>
                        </div>
                    </div>
                    <div class="content">
                        <div class="item">
                            <div class="title">大学英语四级</div>
                            <div class="tags">
                                <div class="tag">
                                    <span>大学英语四级</span>
                                </div>
                            </div>
                        </div>
                        <div class="item">
                            <div class="title">大学英语六级</div>
                            <div class="tags">
                                <div class="tag select">
                                    <span>大学英语六级</span>
                                </div>
                            </div>
                        </div>
                        <div class="item">
                            <div class="title">雅思IEL TS</div>
                            <div class="tags">
                                <div class="tag">
                                    <span>雅思5.5分</span>
                                </div>
                                <div class="tag select">
                                    <span>雅思6.0分</span>
                                </div>
                                <div class="tag">
                                    <span>雅思6.5分</span>
                                </div>
                                <div class="tag">
                                    <span>雅思7.0分</span>
                                </div>
                                <div class="tag">
                                    <span>雅思7.5分</span>
                                </div>
                                <div class="tag">
                                    <span>雅思8.0分</span>
                                </div>
                                <div class="tag">
                                    <span>雅思8.5分</span>
                                </div>
                                <div class="tag">
                                    <span>雅思9.0分</span>
                                </div>
                            </div>
                        </div>
                        <div class="item">
                            <div class="title">大学专业四级</div>
                            <div class="tags">
                                <div class="tag select">
                                    <span>大学专业四级</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </template>
    </PromptModel>
</template>

<script setup>
import { ref } from 'vue'
import PromptModel from '@/components/PromptModel.vue';

const showMakeResume = defineModel('show')
const emit = defineEmits(['success'])
const positionModel = ref(4)
const success = () => {
    showMakeResume.value = false
    emit('success')
}
</script>

<style lang="scss" scoped>
.tip {
    padding: 32px;
    font-size: 24px;
}

.showMakebox {
    display: flex;
    flex-direction: column;
    width: 1000px;
    height: 510px;

    .searchBar-box {
        padding: 0 32px;
        display: flex;
        width: 100%;
        gap: 16px;
        font-size: 16px;
        align-items: center;
        padding-bottom: 16px;
        border-bottom: 1px solid #ccc;


        .search-ctx {
            flex: 1;
            display: flex;
            gap: 8px;

            input[type="text"] {
                flex: 1;
                min-width: 80px;
                padding: 0 8px;
                outline: 0;
                border: 0;
                height: 38px;
                color: #666666;
            }

            .btn {
                padding: 8px 16px;
                color: #fff;
                border-radius: 8px;
                background-image: var(--background-golden);
            }
        }


        .get {
            white-space: nowrap;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #666666;
        }

        .tags {
            display: flex;
            padding: 2px 0;
            gap: 16px;
            max-width: 70%;
            overflow: auto;

            &::-webkit-scrollbar {
                display: none;
            }

            .tag {
                position: relative;
                max-width: 200px;
                display: flex;
                padding: 4px 8px;
                border-radius: 4px;
                padding-right: 24px;
                background-image: var(--background-lightGolden3);

                span {
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    font-size: 16px;
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }

                .del {
                    position: absolute;
                    right: 8px;
                    top: 45%;
                    transform: translateY(-50%);
                    color: transparent;
                    background-clip: text;
                    -webkit-background-clip: text;
                    background-image: var(--background-golden);
                }
            }
        }
    }
}

.search-content {
    flex: 1;
    display: flex;
    width: 100%;
    overflow: hidden;

    align-items: start;

    &::-webkit-scrollbar {
        display: none;
    }

    .nav-bar-box {
        height: 100%;
        overflow: auto;
        width: 220px;
        font-size: 18px;

        &::-webkit-scrollbar {
            display: none;
        }

        .menu-box {
            display: flex;
            flex-direction: column;
            gap: 8px;

            .item {
                padding-left: 32px;
                display: flex;
                align-items: center;
                height: 41px;

                &.select {
                    background-image: var(--background-lightGolden3);

                    span {
                        a {
                            background-image: var(--background-lightGolden4);
                        }
                    }
                }

                span {
                    display: flex;
                    gap: 8px;

                    a {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-size: 12px;
                        width: 22px;
                        height: 22px;
                        border-radius: 50%;
                        background-image: var(--background-lightGolden3);

                        i {
                            font-style: normal;
                            color: transparent;
                            background-image: var(--background-golden);
                            background-clip: text;
                            -webkit-background-clip: text;
                        }
                    }
                }

                span.use {
                    color: transparent;
                    background-image: var(--background-golden);
                    background-clip: text;
                    -webkit-background-clip: text;
                }
            }
        }
    }

    .content {
        flex: 1;
        height: 100%;
        flex-direction: column;
        overflow: auto;

        padding: 18px 32px;
        display: flex;
        gap: 32px;

        &::-webkit-scrollbar {
            display: none;
        }

        .item {
            font-size: 16px;

            .title {
                display: flex;
                align-items: center;
                gap: 4px;
                margin-bottom: 16px;

                &::before {
                    content: '';
                    display: block;
                    width: 3px;
                    height: 18px;
                    background-image: var(--background-golden);
                }
            }

            .tags {
                display: flex;
                gap: 16px;
                flex-wrap: wrap;

                .tag {
                    display: inline-block;
                    padding: 6px 12px;
                    z-index: 1;
                    position: relative;
                    background-color: #f2f2f2;
                    border-radius: 4px;

                    span {
                        color: #000000;
                    }

                    &.select {
                        background-image: var(--background-lightGolden3);

                        span {
                            color: transparent;
                            background-clip: text;
                            -webkit-background-clip: text;
                            background-image: var(--background-golden);
                        }

                        &::before {
                            content: '';
                            position: absolute;
                            z-index: -1;
                            top: -1px;
                            left: -1px;
                            right: -1px;
                            bottom: -1px;
                            background: linear-gradient(90deg, #b58542, #dfbd81);
                            border-radius: 8px;
                            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                            mask-composite: exclude;
                            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                            -webkit-mask-composite: xor;
                            padding: 1px;
                        }
                    }
                }
            }
        }
    }
}
</style>