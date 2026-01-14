<template>
    <div class="user-column-box" v-show="!startEdit">
        <div class="nav-title" :id="id">
            <h3>期望职位</h3>
            

        </div>
        <div class="item">
            <!-- <div class="tag" v-for="(item, index) in form"> -->
                <div class="tag">
                <span>
                    <span v-if="form.workType  == 'FULL_TIME'">全职</span>
                    <span v-else-if="form.workType  == 'PART_TIME'">兼职</span> 
                    <span v-else>尚未选择求职类型 |</span>  <span>{{ form.expectedPosition || '期望职位待完善' }} | </span>
                    <span v-if="form.expectedSalaryMin && form.expectedSalaryMax">
                       {{ form.expectedSalaryMin || '待完善'  }}-{{ form.expectedSalaryMax || '待完善'  }}k
                    </span>
                     <span v-else>薪资范围尚未填写</span>
                </span>
            </div>
        </div>
    </div>
</template>

<script setup>


const props = defineProps(['id'])
const form = defineModel()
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
            right: 32px;
            transform: translateY(-50%);
            opacity: 0;
            font-size: 14px;
            padding: 4px 16px;
            background-image: var(--background-lightGolden2);
            border-radius: 28px;

            span {
                background-image: var(--background-golden);
                color: transparent;
                background-clip: text;
                -webkit-background-clip: text;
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



        .tag {
            position: relative;
            display: flex;
            padding: 0 16px;
            align-items: center;
            border-radius: 6px;
            height: 54px;

            .edit {
                position: absolute;
                display: flex;
                gap: 16px;
                top: 50%;
                right: 32px;
                transform: translateY(-50%);
                opacity: 0;

                .btn {
                    font-size: 14px;
                    padding: 4px 16px;
                    background-image: var(--background-lightGolden2);
                    border-radius: 28px;

                    span {
                        background-image: var(--background-golden);
                        color: transparent;
                        background-clip: text;
                        -webkit-background-clip: text;
                    }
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
                    position: relative;
                    justify-content: center;
                    align-items: center;
                    flex: 1;
                    z-index: 1;
                    height: 52px;
                    background: #fff;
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

    .sub-box {
        display: flex;
        justify-content: end;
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
</style>