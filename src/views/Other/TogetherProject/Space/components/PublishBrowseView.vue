<template>
    <div class="drawer-content">
        <div class="top">
            <div class="num">1</div>
            <h3>项目概览</h3>
           
        </div>
        <div class="project-box">
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        项目名称
                    </div>
                    <el-input disabled class="white" placeholder="请选择职位名称" v-model="form.project_name"></el-input>
                </div>
            </div>
            <div class="ctxBox">
                <div>
                    <div class="menuText">
                        项目类型
                    </div>
                    <el-cascader
                    disabled
                    style="width: 100%;"
                     v-model="form.project_type" 
                     :options="treeDatas" 
                     @change="handleChange"
                     :props="{
                        value: 'name',    // 根据实际字段名调整
                        label: 'name',  // 根据实际字段名调整
                        children: 'children'  // 根据实际字段名调整
                      }" />
                    <!-- <el-select disabled placeholder="请选择职位名称" class="white" v-model="form.project_type"></el-select> -->
                </div>
                <div>
                    <div class="menuText">
                        项目地点
                    </div>
                    <el-cascader
                    disabled
                    style="width: 100%;"
                     v-model="form.address" 
                     :options="cityList" 
                     @change="handleChange"
                     :props="props" />
                    <!-- <el-select disabled placeholder="请选择职位名称" class="white" v-model="form.address"></el-select> -->
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        楼栋/单元/室/门牌号
                    </div>
                    <TextareaBox disabled v-model="form.detail1" :max-len="500"></TextareaBox>
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        项目详情
                    </div>
                    <TextareaBox disabled v-model="form.detail" :max-len="500"></TextareaBox>
                </div>
            </div>
        </div>
        <div class="top">
            <div class="num">2</div>
            <h3>团队与招募</h3>
        </div>
        <div class="project-box">
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        创始人介绍(选填)
                    </div>
                    <TextareaBox disabled class="white" v-model="form.introduction" :max-len="500"></TextareaBox>
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        现有团队(选填)
                    </div>
                    <TextareaBox disabled class="white" v-model="form.team" :max-len="500"></TextareaBox>
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        寻找角色
                    </div>
                    <el-select disabled class="white" v-model="form.want_role" multiple style="margin-bottom: 16px;"></el-select>
                    <!-- <TextareaBox v-model="form.team" :max-len="500"></TextareaBox> -->
                </div>
            </div>
        </div>
        <div class="top">
            <div class="num">3</div>
            <h3>优势与融资</h3>
        </div>
        <div class="project-box">
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        项目优势(选填)
                    </div>
                    <TextareaBox disabled v-model="form.project_advantage" :max-len="500"></TextareaBox>
                </div>
            </div>
            <div class="ctxBox one">
                <div>
                    <div class="menuText">
                        融资需求(选填)
                    </div>
                    <TextareaBox disabled v-model="form.financing_needs" :max-len="500"></TextareaBox>
                </div>
            </div>
        </div>
        <div class="top">
            <div class="num">4</div>
            <h3>上传更多</h3>
        </div>
        <UploadCtxView disabled v-model="form"></UploadCtxView>
        <div class="subBtn">
            <span>发布信息即表示遵守《职畅35+职位信息发布规则》，<br />如果违反规则则可能导致您的账号异常</span>
            <div class="btn del" @click="step=4">上一步</div>
            <div class="btn submit useBtn" @click="save">确认</div>
        </div>
    </div>
</template>

<script setup>
import TextareaBox from '@/components/TextareaBox.vue';

import { computed, ref, watch, onMounted } from 'vue';
import UploadCtxView from './UploadCtxView.vue';
import { GetTypiesList } from '@/apis/typies'
import cityList from '@/assets/address.json'
const form = defineModel()
const treeDatas = ref([])
const step = defineModel('step')
const emit = defineEmits(['formDatas'])
onMounted(()=>{
    getTypiesLists()
    
})

const getTypiesLists=async()=>{
    try {
    const res = await GetTypiesList(); // 调用接口获取数据
    console.log('接口返回数据：', res); // 打印接口返回结果
    let arr = [];
        for(let i = 0; i < res.length; i++){
            if(res[i].ssid==2){
                arr.push(res[i])
            }
        }
    treeDatas.value = arr; // 赋值给treeDatas
  } catch (error) {
    console.error('获取数据失败：', error);
  }
}

const props = {
    value: 'name',    // 根据实际字段名调整
    label: 'name',  // 根据实际字段名调整
    children:'children'  // 根据实际字段名调整 
}
const handleChange = (e)=>{
    console.log("ee",e)
}

const save = (()=>{
    emit('formDatas', form);
})
</script>

<style lang="scss" scoped>
.menuText {
    font-size: 18px;
    color: #666666;
    margin: 8px 0;
}

.drawer-content {
    padding: 0 32px;
    padding-bottom: 48px;

    .top {
        margin: 24px 0;
        display: flex;
        justify-content: start;
        align-items: end;
        gap: 8px;

        .num {
            padding: 2px 6px;
            background-image: var(--background-golden);
            border-radius: 6px;
            color: #fff;
        }

        h3 {
            font-size: 20px;
        }

        span {
            font-size: 16px;
            color: #666666;
        }
    }

    .project-box {
        display: flex;
        flex-direction: column;
        gap: 24px;

        .ctxBox {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            align-items: center;
            gap: 32px;


            &.one {
                grid-template-columns: repeat(1, 1fr);
            }

            &.than {
                gap: 8px;
                grid-template-columns: 1fr 8px 1fr;
            }
        }
    }

    .textBox {
        position: relative;
        background: #f2f2f2;
        border-radius: 8px;
        height: 208px;

        .tip {
            position: absolute;
            display: flex;
            align-items: center;
            gap: 8px;
            bottom: 20px;
            right: 16px;
            font-size: 18px;

            span.max::before {
                content: '/';
            }

            .useAi {
                font-size: 14px;
                color: #fff;
                padding: 4px 16px;
                background: #febc2f;
                border-radius: 21px;

                &:hover {
                    background: #fac148;
                }
            }
        }

        .textCtx {
            box-sizing: border-box;
            font-size: 20px;
            padding: 24px;
            margin: 0;
            border: none;
            outline: none;
            background-color: transparent;
            width: 100%;
            height: 100%;
            resize: none;
            font-family: 'PingFang SC', 'PingFang SC-400';

            &::-webkit-scrollbar {
                display: none !important;
            }

            &::placeholder {
                font-size: 18px;
                color: #a8abb2;
            }
        }
    }

    .subBtn {
        margin-top: 28px;
        display: flex;
        justify-content: end;
        align-items: end;
        gap: 16px;

        span {
            font-size: 14px;
            color: #666666;
        }

        .btn {
            padding: 12px 40px;
            border-radius: 4px;

            &.del {
                border: 1px solid #000000;
            }

            &.submit {
                background-image: var(--background-golden);
                color: #fff;
            }
        }
    }
}
</style>