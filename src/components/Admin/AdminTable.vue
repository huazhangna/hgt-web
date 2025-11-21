<template>
  <div class="admin-table-wrapper">
    <el-table
      v-loading="loading"
      :data="data"
      :border="border"
      :stripe="stripe"
      :size="size"
      :height="height"
      :max-height="maxHeight"
      :highlight-current-row="highlightCurrentRow"
      @selection-change="handleSelectionChange"
      @sort-change="handleSortChange"
      v-bind="$attrs"
    >
      <!-- 选择列 -->
      <el-table-column
        v-if="showSelection"
        type="selection"
        width="55"
        align="center"
      />
      
      <!-- 序号列 -->
      <el-table-column
        v-if="showIndex"
        type="index"
        label="序号"
        width="60"
        align="center"
        :index="indexMethod"
      />
      
      <!-- 动态列 -->
      <slot />
      
      <!-- 操作列 -->
      <el-table-column
        v-if="showActions && $slots.actions"
        label="操作"
        :width="actionWidth"
        :fixed="actionFixed"
        align="center"
      >
        <template #default="scope">
          <slot name="actions" :row="scope.row" :index="scope.$index" />
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 分页 -->
    <div v-if="showPagination" class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="pageSizes"
        :layout="paginationLayout"
        @size-change="handleSizeChange"
        @current-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  // 数据
  data: {
    type: Array,
    default: () => []
  },
  // 加载状态
  loading: {
    type: Boolean,
    default: false
  },
  // 分页
  pagination: {
    type: Object,
    default: () => ({
      page: 1,
      size: 10,
      total: 0
    })
  },
  // 表格配置
  border: {
    type: Boolean,
    default: true
  },
  stripe: {
    type: Boolean,
    default: false
  },
  size: {
    type: String,
    default: 'default'
  },
  height: {
    type: [String, Number],
    default: null
  },
  maxHeight: {
    type: [String, Number],
    default: null
  },
  highlightCurrentRow: {
    type: Boolean,
    default: false
  },
  // 功能开关
  showSelection: {
    type: Boolean,
    default: false
  },
  showIndex: {
    type: Boolean,
    default: false
  },
  showActions: {
    type: Boolean,
    default: true
  },
  showPagination: {
    type: Boolean,
    default: true
  },
  // 操作列配置
  actionWidth: {
    type: [String, Number],
    default: 200
  },
  actionFixed: {
    type: String,
    default: 'right'
  },
  // 分页配置
  pageSizes: {
    type: Array,
    default: () => [10, 20, 50, 100]
  },
  paginationLayout: {
    type: String,
    default: 'total, sizes, prev, pager, next, jumper'
  }
})

const emit = defineEmits(['update:pagination', 'selection-change', 'sort-change', 'page-change', 'size-change'])

// 分页数据
const currentPage = ref(props.pagination.page || 1)
const pageSize = ref(props.pagination.size || props.pagination.count || 10)
const total = ref(props.pagination.total || 0)

// 监听分页变化
watch(() => props.pagination, (newVal) => {
  currentPage.value = newVal.page || newVal.currentPage || 1
  pageSize.value = newVal.size || newVal.count || 10
  total.value = newVal.total || 0
}, { deep: true })

// 序号计算
const indexMethod = (index) => {
  return (currentPage.value - 1) * pageSize.value + index + 1
}

// 选择变化
const handleSelectionChange = (selection) => {
  emit('selection-change', selection)
}

// 排序变化
const handleSortChange = (sortInfo) => {
  emit('sort-change', sortInfo)
}

// 页码变化
const handlePageChange = (page) => {
  currentPage.value = page
  emit('page-change', page)
  emit('update:pagination', {
    ...props.pagination,
    page,
    currentPage: page
  })
}

// 每页数量变化
const handleSizeChange = (size) => {
  pageSize.value = size
  currentPage.value = 1
  emit('size-change', size)
  emit('update:pagination', {
    ...props.pagination,
    page: 1,
    size,
    count: size
  })
}
</script>

<style lang="scss" scoped>
.admin-table-wrapper {
  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>

