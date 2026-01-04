<template>
    
    <PromptModel v-model="showPositionModel" :positionModel="positionModel" :notPadding="true">
        
         <template #title>
            <div class="top-title">
            
                <h3  class="tip">选择职位名称</h3>
                <div class="search-ctx">
                    <el-select class="search" @input="handleInput" @focus="onFocus" 
                    
                    filterable 
                    remote 
                    :remote-method="handleRemoteSearch"
                    @change="handleSelectChange" 
                  
                    :show-no-data="false"  
                    v-model="selectedItem"  
                    placeholder="请输入职位名称，如销售">              
                       <el-option  v-for="(item, index) in  filteredOptions" :key="index"  :label="item.name" :value="item">{{item.name}}</el-option> 
                    </el-select>
                    <!-- <input type="text"  @keydown.enter="handleEnter" v-model="keyword" placeholder="请输入职位名称，如销售"> -->
                    <img src="@/assets/images/搜索 icon@2x.png" alt="" class="search-icon">
                </div>
            </div>
        </template> 
        <template #default>
            <div class="showMakebox">
               <!-- <div class="searchBar-box">
                    <span class="get">已选择</span>
                    <div class="tags" v-drag-scroll>
                        <div class="tag" v-if="tags.length>0">
                            <span>{{ tags }}</span>
                            <div class="del" @click="delTagItem(tag)">×</div>
                        </div>
                    </div>
                    <div class="btn-ctx">
                        <div class="btn useBtn" @click="reSelect">重选</div>
                        <div class="btn golden useBtn" @click="confirm">确认</div>
                    </div>
                </div>  -->
                <div class="search-content">
                    <div class="nav-bar-box">
                        <div class="menu-box">
                            <div class="item" v-for="(item, index) in positionList" :key="index" :class="{'select': current1==item.code}" @click="selectOneCatogary(item)">
                                <span  >{{ item.name }}</span>
                            </div>
                            
                        </div>
                    </div>
                    <div class="content" v-if="searchPositionList.length==0">
                        <div :class="{'unselect':current1!=item.code}"  v-for="(item, index) in positionList" :key="index">
                       
                            <div v-for="(ittem, indx) in item.children" :key="indx">
                                <div class="item" v-if="ittem.parentCode == current1">
                                    <div class="title">{{ittem.name}}</div>
                                    <div class="tags">
                                        <div class="tag"   v-for="(itm, ind) in ittem.children" :key="ind"  @click="toggleTag(itm)" :class="{ select: isSelected(itm)}">
                                            <span>{{itm.name}}</span>
                                        </div>
                                    </div>                                       
                                </div>
                             
                            </div>

                        </div>
                    </div>
                    <div class="content " v-if="searchPositionList.length>0">
                        <div class="item">
                            <div></div>
                            <div class="tags">
                                <div class="tag"   v-for="(itm, ind) in searchPositionList" :key="ind"  @click="toggleTag(itm)" :class="{ select: isSelected(itm)}">
                                    <span>{{itm.name}}</span>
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
import PromptModel from '@/components/PromptModel.vue';
import { ref, onMounted, computed, nextTick, inject } from 'vue';
const showPositionModel = defineModel('open')

const tags = defineModel({ default: [] })
const getPositionTags = inject("getPositionTags")
const emit = defineEmits(['success', "confirm", "keyword"])

const current1 = ref(1210000)
const flag1 = ref(false)
const selectedTags = ref([]);
const filteredOptions = ref([]);
const isDropdownOpen = ref(false); 
const isFocused = ref(false); 
const delTagItem = (tag) => {
    tags.value = tags.value.filter((item) => item !== tag)
}
const props = defineProps({
    positionList: { default: ()=>[], type: Array },
    searchPositionList:{ default: ()=>[], type: Array },
    positionModel:{default:-1, type:Number}
})

  //  console.log("searchPositionList",props)

const handleInput = (value) => {
      // 当用户开始输入内容时，开启下拉框显示搜索结果
  if (value) {
    isDropdownOpen.value = true;
  } else {
    // 如果清空了输入内容，可以根据需求决定是否隐藏
    isDropdownOpen.value = false;
  }
    handleEnter()
}


const selectedItem = ref(null)  // 存储选中的对象
const keyword = computed({
    get() {
        return selectedItem.value ? selectedItem.value.name : ''
    },
    set(value) {
        // 如果用户手动输入，可以在这里查找对应的对象
        const item = flatPositionList.value.find(item => item.name === value)
        if (item) {
            selectedItem.value = item
        }
    }
})
//  扁平化三级列表（优化渲染，避免多层v-for）
let flatPositionList = computed(() => {
  let flatList = [];
  props.positionList.forEach(item => {
    if (item.children && item.children.length) {
      item.children.forEach(ittem => {
        if (ittem.children && ittem.children.length) {
          flatList = flatList.concat(ittem.children);
        }
      });
    }
  });
  return flatList;
});

// 修改搜索逻辑
const handleRemoteSearch = (query) => {
    if (query) {
        // 从你的计算属性 flatPositionList 中过滤出匹配项
        filteredOptions.value = flatPositionList.value.filter(item => {
            return item.name.toLowerCase().includes(query.toLowerCase());
        });
    } else {
        // 如果没有输入，清空列表，下拉框会自动隐藏
        filteredOptions.value = [];
    }
};

//鼠标聚焦搜索栕
const onFocus = (e) => {
    filteredOptions.value = [] 
}
// 切换标签选中状态
const toggleTag = (itm) => {
   // console.log('itm', itm)
    selectedTags.value = itm
    showPositionModel.value = false
  // 查找当前标签是否已选中（用 id 判断更可靠，若无 id 可用 name）
//   const index = selectedTags.value.findIndex(tag => tag.code === itm.code); 
//   // 若已选中则移除，未选中则添加
//   if (index > -1) {
//     selectedTags.value.splice(index, 1); // 取消选中
//   } else {
//     selectedTags.value.push(itm); // 选中
//   }
  getPositionTags(selectedTags.value)

};

//搜索选择职位
const handleSelectChange = (e) => {
    if(e){
        selectedTags.value = e
        showPositionModel.value = false
        getPositionTags(e)        
    }

}

const reSelect = () =>{
    selectedTags.value = null
    getPositionTags([])
}
//  判断标签是否选中（用于动态绑定样式）
const isSelected = (itm) => {
  
    return selectedTags.value?.code === itm.code;
// return selectedTags.value.some(tag => tag.code === itm.code);
};
//选择一级分类
const selectOneCatogary = (item) =>{
    current1.value = item.code
   // flag1 = true
}
//确认
const confirm = ()=>{
    emit("confirm", confirm)
}
/**职位搜索*/
const handleEnter =() =>{
   // console.log("keyword", keyword)
    emit("keyword", keyword.value)
}

</script>

<style lang="scss" scoped>
.top-title {
    display: flex;
    align-items: center;
    gap: 24px;

    .tip {
        padding: 32px;
        padding-right: 0;
        font-size: 24px;
    }
    :deep(.el-select .el-tooltip__trigger ) {
        height: 40px;
        padding: 0 12px;
        border-radius: 12px;
      }
      

    .search-ctx {
        position: relative;

        .search {
            box-sizing: border-box;
         /*   border: 1px solid #e0e0e0;*/
            background-color: #e0e0e0;
            border-radius: 8px;
            font-size: 14px;
            width: 294px;
           /* padding: 12px 10px;
            padding-right: 30px;*/
            outline: none;
        }

        img.search-icon {
            position: absolute;
            right: 16px;
            top: 50%;
            transform: translateY(-50%);
            box-sizing: border-box;
            width: 14px;
            height: 14px;
        }
    }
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


        .btn-ctx {
            flex: 1;
            display: flex;
            justify-content: end;
            gap: 16px;

            .btn {
                padding: 8px 16px;
                border-radius: 8px;
                background-color: #fff;
                color: #000;
                border: 1px solid #000;

                &.golden {
                    color: #fff;
                    border: none;
                    background-image: var(--background-golden);
                }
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
            max-width: 74%;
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
.unselect{
    display: none;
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
                        color: transparent;
                        font-weight: 800;
                        background-image: var(--background-golden);
                        background-clip: text;
                        -webkit-background-clip: text;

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
            display: grid;
            grid-template-columns: 1fr 5fr;
            align-items: start;
            gap: 37px;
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
                gap: 8px;
                flex-wrap: wrap;

                .tag {
                    display: inline-block;
                    padding: 6px 12px;
                    z-index: 1;
                    position: relative;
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