<template>
    <el-drawer v-model="openDrawer" @close="handleClose" size="50%" class="roundedDrawer">
        <template #header>
            <h3 v-if="itemm && itemm.id>0" style="padding-left: 40px;">编辑地址</h3>
            <h3 v-else style="padding-left: 40px;">新增地址</h3>
        </template>
        <template #default>
            <div class="base-content">
                <!-- <div class="tip">请填写真实地址，若查实造假，账号将被冻结。</div> -->
                <div class="content">
                    <el-form :model="form" :rules="rules" class="column-box" ref="formRef">
                        <div class="column-item">
                            <div class="title">公司地址</div>
                            <div class="option-item">
                                <el-form-item class="item" prop="address">
                                    <el-cascader
                                    style="width: 100%;"
                                     v-model="form.address" 
                                     :options="cityList" 
                                     @change="handleChange"
                                     :props="props" />
                                    <!-- <el-select v-model="form.address" placeholder="请选择地址">
                                        <el-option label="全部" value="全部" />
                                    </el-select> -->
                                </el-form-item>
                            </div>
                        </div>
                        <div class="column-item">
                            <div class="title">楼栋/单元/室/门牌号</div>
                            <div class="option-item">
                                <el-form-item class="item" prop="detailAddress " ref="detailItemRef">
                                    <TextareaBox style="height: 156px;background-color: #f2f2f2;" v-model="form.detailAddress "
                                         placeholder="请写楼栋/单元/室/门牌号"
                                        >
                                    </TextareaBox>
                                </el-form-item>
                            </div>
                        </div>
                        <div class="column-item">
                            <div class="title">地址类型</div>
                            <div class="option-item">
                                <el-form-item class="item" prop="addressType" ref="detailItemRef1">
                                        <el-select v-model="form.addressType">
                                            <el-option v-for="(item, index) in addressTypeList" :key="index" :value="item.value" :label="item.label"></el-option>
                                        </el-select>
                                </el-form-item>
                            </div>
                        </div>
                    </el-form>
                    <!-- <div class="edit-item">
                        <div class="edit-title">工作城市</div>
                        <div class="item">
                            <el-select class="white" v-model="query.city" placeholder="请输入工作地址"></el-select>
                        </div>
                    </div>
                    <div class="edit-item">
                        <div class="edit-title">工作地点</div>
                        <div class="item">
                            <el-input clearable class="white" v-model="query.address" placeholder="请输入工作地点"></el-input>
                        </div>
                    </div> -->
                    <!-- <div class="edit-item">
                        <div class="edit-title">详细地址</div>
                        <div class="item">
                            <TextareaBox v-model="query.detail"  placeholder="请输入省、市、区、街道、门牌号"></TextareaBox>
                             <el-input clearable class="white" v-model="query.detail"  placeholder="请输入详细地址"></el-input>
                        </div>
                    </div> -->
                    <div class="edit-item map"></div>
                    <div class="edit-item">
                        <div class="btn" @click="save">保存</div>
                    </div>
                </div>
            </div>
        </template>
    </el-drawer>
</template>

<script setup>
import { ref, reactive, watch, inject } from 'vue';
const openDrawer = defineModel()
import cityList from '@/assets/address.json'
import TextareaBox from '@/components/TextareaBox.vue';
import { saveAddress, updateAddress } from '@/apis/address'
const formRef = ref()
const ittem = ref({})
const itemm = defineModel('item')
const  getCompanyInfos = inject('getCompanyInfos', () => {})
console.log('ittem', itemm)
const companyInfo = defineModel('companyInfo')
const form = ref({
    address:[],
    province:'',
    city: '',
    district:'',
    street:'',
    addressName: '',
    addressType: '',
    detailAddress: '',
    companyId:''

})

// 监听 itemm 的变化
watch(itemm, (newVal) => {
  console.log('itemm changed:', newVal)
  ittem.value = newVal
  if (newVal && newVal.id > 0) {
    // 编辑模式，填充表单数据
    form.value = {
      ...form.value,
      address: [newVal.province, newVal.city, newVal.district, newVal.street],
      addressType: newVal.addressType,
      detailAddress: newVal.detailAddress,
      companyId: newVal.companyId
    }
  } else {
    // 新增模式，重置表单
    form.value = {
      address: [],
      province: '',
      city: '',
      district: '',
      street: '',
      addressName: '',
      addressType: '',
      detailAddress: '',
      companyId: companyInfo.value?.id || ''
    }
  }
}, { immediate: true })

const addressTypeList = ref([
    {label:'总部', value:'headquarters'},
    {label:'分公司', value:'branch'},
    {label:'办事处', value:'office'},
    {label:'仓库', value:'warehouse'},
    {label:'其他', value:'other'}
])

// 表单校验
const rules = reactive({
    address: [
        { required: true, message: '请选择公司地址', trigger: 'change' }
    ],
    addressName: [
        { required: true, message: '楼栋/单元/室/门牌号', trigger: 'blur' }
    ],
    addressType: [
        { required: true, message: '请选择地址类型', trigger: 'change' },

    ]
})

const validateForm = () => {
    return new Promise((resolve, reject) => {
        if (!formRef.value) {
            reject(new Error('表单引用未找到'))
            return
        }
        formRef.value.validate((valid) => {
            if (valid) {
                resolve(true)
            } else {
                reject(new Error('请完善表单信息'))
            }
        })
    })
}

const handleClose = () => {
    itemm.value = {}
}

const handleChange = (e) => {
    console.log(e)
}

const save = async() => {
    console.log("frrm", companyInfo, form)
    try {
       // await validateForm()
       form.value.addressName='总部'
       if(ittem.value.id>0){
        const res = await updateAddress({
            id:itemm.value.id,
            province : form.value.address[0],
            city : form.value.address[1],
            district : form.value.address[2],
            street : form.value.address[3],
            addressName : form.value.addressName,
            addressType : form.value.addressType,
            companyId:companyInfo.value.id,
            detailAddress : form.value.detailAddress
        }) 
        console.log("修改地址", res) 
        ElMessage({
                message: res.message,
                type: 'success',
            })  
       }else{
       const ress = await saveAddress({
            province : form.value.address[0],
            city : form.value.address[1],
            district : form.value.address[2],
            street : form.value.address[3],
            addressName : form.value.addressName,
            addressType : form.value.addressType,
            companyId:companyInfo.value.id,
            detailAddress : form.value.detailAddress
        }) 
        console.log("新增地址", ress)       
        ElMessage({
                message: ress.message,
                type: 'success',
            })
       }
        openDrawer.value = false

        await getCompanyInfos()
    } catch (error) {
        console.error('表单验证失败:', error.message)
        ElMessage.error(error.message)
    }
}

const props = {
    value: 'name',    // 根据实际字段名调整
    label: 'name',  // 根据实际字段名调整
    children:'children'  // 根据实际字段名调整 
}
</script>

<style lang="scss" scoped>
.base-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    gap: 24px;
    background-color: #f5f6fa;

    .column-item {
        display: flex;
        flex-direction: column;
        gap: 8px;

            .title {
                font-size: 18px;
                color: #666666;
            }
            .option-item {
                display: flex;
                flex-direction: row;
                gap: 24px;

                .item {
                    flex: 1;
                    min-height: 52px;
                }
            }
        }
    .tip {
        width: 100%;
        font-size: 14px;
        padding: 10px;
        padding-left: 32px;
        background: var(--background-lightGolden2);
    }

    .content {
        display: flex;
        flex-direction: column;
        width: 100%;
        gap: 24px;
        padding: 24px 32px;

        .edit-item {
            display: flex;
            flex-direction: column;
            gap: 8px;

            .edit-title {
                font-size: 18px;
                color: #666666;
            }
            .btn{
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 16px;
                color: #fff;
                background-image: var(--background-golden);
                border-radius: 8px;
                height: 46px;
            }

            &.map {
                background-color: #e2e2e2;
                height: 178px;
            }
        }
    }

}
</style>