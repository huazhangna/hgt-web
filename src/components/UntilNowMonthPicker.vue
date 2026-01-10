<template>
  
    <el-date-picker
      v-model="innerValue"
      type="month"
      class="dark"
      style="width: 100%; height: 52px;"
      :disabled-date="disabledDate"
      value-format="YYYY-MM-DD"
      placement="bottom-start"
      :teleported="true" 

      popper-class="custom-month-picker" 
      :class="{'utilActive':isUntilNow==true}"
      :placeholder=" isUntilNow ? '至今' : '请选择离职日期'"
      :format="displayFormat"
      :shortcuts="shortcuts"
      ref="pickerRef"
      @change="onChange"
    />
  </template>
  
  <script setup>
  import { ref, watch, computed, nextTick  } from 'vue'
  
  const props = defineProps({
    modelValue: String,
    placeholder: {
      type: String,
      default: '请选择日期'
    }
  })
  
  const emit = defineEmits(['update:modelValue', 'change'])
  
  const pickerRef = ref(null)
  const isUntilNow = ref(false)
  const innerValue = ref(props.modelValue)
  const isShortcut = ref(false)
  // 初始化检查
  if (props.modelValue === '至今') {
      isUntilNow.value = true
      innerValue.value = null // 关键修改：直接设为null
  }

  

    // 计算显示格式
    const displayFormat = computed(() => {
      console.log('isUntilNow', isUntilNow)
    return isUntilNow.value ? '至今' : 'YYYY-MM'
  })

  
  // 禁用未来日期
  const disabledDate = (time) => {
    return time.getTime() > Date.now()
  }
  

  
  // 普通选择月份
  const onChange = (val) => {
    if (isShortcut.value) {
        return
    }
    if (val) {
        isUntilNow.value = false
      emit('update:modelValue', val)
      emit('change', val)
    }
  }
  
  // 定义“至今”快捷键
    // 定义“至今”快捷键
    const shortcuts = [
    {
      text: '至今',
      value: null, 
      onClick: async(picker) => {
        console.log("isUntilNow", isUntilNow)
        // 1. 设置状态：直接把“至今”状态锁死
        isShortcut.value = true
        isUntilNow.value = true
        
        // 2. 手动更新内部值：给它一个日期，确保输入框有东西可显示（黑字）
        // 这样 input 即使有值，也会因为 :format="isUntilNow ? '至今'..." 而显示“至今”
        innerValue.value = null
        
        // 3. 发送事件给父组件
        emit('update:modelValue', '至今') 
        emit('change', '至今')
        
        // 4. 关键修改：直接调用组件实例的关闭方法，而不是触发 'pick'
        // 这样可以跳过组件内部复杂的选中逻辑，避免状态被重置
     //   pickerRef.value.handleClose() 
        picker.emit('pick', null) 
        
        // 6. 关键修复：延迟 50ms 再解锁
        // 这样可以防住 handleClose 可能引发的多次事件涟漪
        setTimeout(() => {
            isShortcut.value = false
        }, 50)

      },
    },
  ]

  </script>

<style lang="scss">
    /* 注意：这里没有 scoped！ */
    .custom-month-picker {
        /* 1. 调整面板宽度 */
        .el-date-picker.has-sidebar {
            width: 320px !important; /* 根据你的输入框宽度微调 */
        }
    
        /* 2. 调整主体内容，给底部留位置 */
        .el-picker-panel__body {
            margin-left: 0 !important;
            margin-bottom: 44px !important; /* 留出底部按钮高度 */
            border-bottom: 1px solid #e4e7ed;
        }
    
        /* 3. 强行把侧边栏(shortcuts) 移动到底部 */
        .el-picker-panel__sidebar {
            width: 100% !important;
            position: absolute;
            bottom: 0;
            left: 0;
            top: auto; /* 覆盖默认的 top: 0 */
            height: 44px;
            padding: 0;
            background-color: #fff;
            border-right: none;
            z-index: 10;
            display: flex;
            justify-content: center;
            align-items: center;
        }
    
        /* 4. 按钮样式美化 */
        .el-picker-panel__shortcut {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 100%;
            padding: 0;
            color: #409EFF;
            font-size: 15px;
            font-weight: 500;
            transition: background 0.3s;
        }
        
        .el-picker-panel__shortcut:hover {
            background-color: #f5f7fa;
            color: #409EFF;
        }
    }

    .el-form-item__content .el-input.dark.utilActive .el-input__wrapper .el-input__inner {
      color: #000 !important;
      -webkit-text-fill-color: #000 !important;
    }
 
    </style>