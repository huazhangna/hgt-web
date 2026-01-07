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
      :placeholder="isUntilNow ? '至今' : placeholder"
      :format="isUntilNow ? '至今' : 'YYYY-MM'"
      :shortcuts="shortcuts"
      ref="pickerRef"
      @change="onChange"
    />
  </template>
  
  <script setup>
  import { ref, watch } from 'vue'
  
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
  }
  
  // 禁用未来日期
  const disabledDate = (time) => {
    return time.getTime() > Date.now()
  }
  
  // 监听外部 v-model 变化
  watch(
    () => props.modelValue,
    (val) => {
      if (val === '至今') {
          isUntilNow.value = true
          innerValue.value = new Date() // 或者是当前日期，看你后端需求
      } else {
          isUntilNow.value = false
          innerValue.value = val
      }
    },
    { immediate: true }
  )
  const today = new Date();

  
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
      value: new Date(), 
      onClick: (picker) => {
        // 1. 设置状态：直接把“至今”状态锁死
        isShortcut.value = true
        isUntilNow.value = true
        
        // 2. 手动更新内部值：给它一个日期，确保输入框有东西可显示（黑字）
        // 这样 input 即使有值，也会因为 :format="isUntilNow ? '至今'..." 而显示“至今”
        innerValue.value = new Date()
        
        // 3. 发送事件给父组件
        emit('update:modelValue', '至今') 
        emit('change', '至今')
        
        // 4. 关键修改：直接调用组件实例的关闭方法，而不是触发 'pick'
        // 这样可以跳过组件内部复杂的选中逻辑，避免状态被重置
        pickerRef.value.handleClose() 

        
        // 6. 关键修复：延迟 50ms 再解锁
        // 这样可以防住 handleClose 可能引发的多次事件涟漪
        setTimeout(() => {
            isShortcut.value = false
        }, 50)
      },
    },
  ]

//   const shortcuts = [
//     {
//       text: '至今',
//       value: new Date(), // 点击时获取当前时间，但我们会拦截它
//       onClick: (picker) => {
//         // 1. 设置状态
//         isShortcut.value = true
//         isUntilNow.value = true
        
//         // 2. 生成当前日期数据（如果后端需要存具体日期）
//         const today = new Date()
//         const y = today.getFullYear()
//         const m = String(today.getMonth() + 1).padStart(2, '0')
//         const d = String(today.getDate()).padStart(2, '0')
//         const realDate = `${y}-${m}-${d}`
      
//         // 3. 发送事件
//         // 注意：这里传 '至今' 字符串还是 realDate 取决于你后端要什么
//         // 如果要显示 '至今' 但存日期，就传 realDate，并在上层处理显示逻辑
//         emit('update:modelValue', '至今') 
//         emit('change', '至今')
        
//         // 4. 关闭弹窗
//         picker.emit('pick', new Date()) 
//       },
//     },
//   ]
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
    .utilActive {
        --el-input-text-color: #000 !important;
      }
 /*   :deep(.el-input.dark.utilActive .el-input__inner) {
        &::placeholder {
            color:#000 !important;
        }
        &::-webkit-input-placeholder {
            color: #000 !important;
        }
        &::-moz-placeholder {
            color: #000 !important;
            opacity: 1;
        }
        &:-ms-input-placeholder {
            color: #000 !important;
        }
    }*/
    </style>