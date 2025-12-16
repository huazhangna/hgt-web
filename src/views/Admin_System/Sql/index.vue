<template>
  <div class="sql-executor-container">
    <el-card class="sql-card">
      <template #header>
        <div class="card-header">
          <span>SQL执行器</span>
          <div class="header-actions">
            <el-button type="primary" @click="executeQuery" :loading="queryLoading">
              <el-icon><Search /></el-icon>
              执行查询
            </el-button>
            <el-button type="success" @click="executeUpdate" :loading="updateLoading">
              <el-icon><Edit /></el-icon>
              执行更新
            </el-button>
            <el-button type="warning" @click="executeScript" :loading="scriptLoading">
              <el-icon><Document /></el-icon>
              执行脚本
            </el-button>
            <el-button type="danger" @click="executeMigration" :loading="migrationLoading">
              <el-icon><Tools /></el-icon>
              执行迁移脚本
            </el-button>
            <el-button @click="clearSql">
              <el-icon><Delete /></el-icon>
              清空
            </el-button>
          </div>
        </div>
      </template>

      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <!-- SQL执行标签页 -->
        <el-tab-pane label="SQL执行" name="execute">
          <div class="sql-editor-container">
            <el-input
              v-model="sqlContent"
              type="textarea"
              :rows="10"
              placeholder="请输入SQL语句，支持SELECT查询、INSERT/UPDATE/DELETE更新，或使用分号分隔的多条SQL语句..."
              class="sql-textarea"
            />
            <div class="sql-tips">
              <el-alert
                title="使用提示"
                type="info"
                :closable="false"
                show-icon
              >
                <template #default>
                  <ul class="tips-list">
                    <li>查询语句：使用"执行查询"按钮执行SELECT语句</li>
                    <li>更新语句：使用"执行更新"按钮执行INSERT/UPDATE/DELETE语句</li>
                    <li>脚本执行：使用"执行脚本"按钮执行多条SQL语句（用分号分隔）</li>
                    <li>迁移脚本：使用"执行迁移脚本"按钮执行DDL语句（CREATE、ALTER、DROP等），需要ADMIN_SQL_MIGRATION权限</li>
                    <li>安全限制：普通执行禁止DROP、TRUNCATE、ALTER TABLE等危险操作</li>
                  </ul>
                </template>
              </el-alert>
            </div>
          </div>

          <!-- 执行结果 -->
          <div v-if="executeResult" class="result-container">
            <el-divider>执行结果</el-divider>
            <div v-if="executeResult.success" class="result-success">
              <el-alert
                :title="executeResult.message"
                type="success"
                :closable="false"
                show-icon
              />
              <div v-if="executeResult.data" class="result-table">
                <el-table
                  :data="executeResult.data"
                  border
                  stripe
                  max-height="400"
                  style="width: 100%"
                >
                  <el-table-column
                    v-for="column in executeResult.columns"
                    :key="column"
                    :prop="column"
                    :label="column"
                    min-width="120"
                    show-overflow-tooltip
                  />
                </el-table>
                <div class="result-info">
                  <span>共 {{ executeResult.rowCount || 0 }} 条记录</span>
                </div>
              </div>
              <div v-else-if="executeResult.affectedRows !== undefined" class="result-info">
                <span>影响行数：{{ executeResult.affectedRows }}</span>
              </div>
              <div v-else-if="executeResult.results" class="script-results">
                <div class="script-summary">
                  <span>总语句数：{{ executeResult.totalStatements }}</span>
                  <span>成功：{{ executeResult.successCount }}</span>
                  <span>失败：{{ executeResult.failCount }}</span>
                </div>
                <el-collapse>
                  <el-collapse-item
                    v-for="(result, index) in executeResult.results"
                    :key="index"
                    :title="`语句 ${index + 1}: ${result.sql.substring(0, 50)}${result.sql.length > 50 ? '...' : ''}`"
                  >
                    <div :class="result.success ? 'script-success' : 'script-error'">
                      <el-alert
                        :title="result.message"
                        :type="result.success ? 'success' : 'error'"
                        :closable="false"
                        show-icon
                      />
                      <div v-if="result.rowCount !== undefined" class="result-info">
                        查询结果：{{ result.rowCount }} 条记录
                      </div>
                      <div v-if="result.affectedRows !== undefined" class="result-info">
                        影响行数：{{ result.affectedRows }}
                      </div>
                    </div>
                  </el-collapse-item>
                </el-collapse>
              </div>
            </div>
            <div v-else class="result-error">
              <el-alert
                :title="executeResult.message"
                type="error"
                :closable="false"
                show-icon
              />
            </div>
          </div>
        </el-tab-pane>

        <!-- 数据表浏览标签页 -->
        <el-tab-pane label="数据表浏览" name="tables">
          <div class="tables-container">
            <div class="tables-header">
              <el-button type="primary" @click="loadTableList" :loading="tablesLoading">
                <el-icon><Refresh /></el-icon>
                刷新表列表
              </el-button>
            </div>
            <el-table
              v-loading="tablesLoading"
              :data="tableList"
              border
              stripe
              style="width: 100%"
              @row-click="handleTableClick"
            >
              <el-table-column prop="tableName" label="表名" width="200" />
              <el-table-column prop="tableRows" label="行数" width="120">
                <template #default="{ row }">
                  {{ formatNumber(row.tableRows) }}
                </template>
              </el-table-column>
              <el-table-column prop="dataLength" label="数据大小" width="120">
                <template #default="{ row }">
                  {{ formatBytes(row.dataLength) }}
                </template>
              </el-table-column>
              <el-table-column prop="indexLength" label="索引大小" width="120">
                <template #default="{ row }">
                  {{ formatBytes(row.indexLength) }}
                </template>
              </el-table-column>
              <el-table-column prop="tableComment" label="表注释" show-overflow-tooltip />
              <el-table-column label="操作" width="200" fixed="right">
                <template #default="{ row }">
                  <el-button
                    type="primary"
                    size="small"
                    @click.stop="viewTableStructure(row.tableName)"
                  >
                    查看结构
                  </el-button>
                  <el-button
                    type="success"
                    size="small"
                    @click.stop="viewTableData(row.tableName)"
                  >
                    查看数据
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 表结构对话框 -->
    <el-dialog
      v-model="structureDialogVisible"
      :title="`表结构：${currentTableName}`"
      width="80%"
      :close-on-click-modal="false"
    >
      <div v-loading="structureLoading">
        <el-table
          v-if="tableStructure"
          :data="tableStructure.columns"
          border
          stripe
          style="width: 100%"
        >
          <el-table-column prop="columnName" label="列名" width="150" />
          <el-table-column prop="dataType" label="数据类型" width="120" />
          <el-table-column prop="columnType" label="完整类型" width="150" />
          <el-table-column prop="isNullable" label="允许NULL" width="100">
            <template #default="{ row }">
              <el-tag :type="row.isNullable === 'YES' ? 'success' : 'danger'">
                {{ row.isNullable === 'YES' ? '是' : '否' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="columnDefault" label="默认值" width="120" />
          <el-table-column prop="columnKey" label="键" width="100">
            <template #default="{ row }">
              <el-tag v-if="row.columnKey === 'PRI'" type="warning">主键</el-tag>
              <el-tag v-else-if="row.columnKey === 'UNI'" type="success">唯一</el-tag>
              <el-tag v-else-if="row.columnKey === 'MUL'" type="info">索引</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="extra" label="额外信息" width="120" />
          <el-table-column prop="columnComment" label="注释" show-overflow-tooltip />
        </el-table>
      </div>
    </el-dialog>

    <!-- 表数据对话框 -->
    <el-dialog
      v-model="dataDialogVisible"
      :title="`表数据：${currentTableName}`"
      width="90%"
      :close-on-click-modal="false"
    >
      <div v-loading="dataLoading">
        <el-table
          v-if="tableData"
          :data="tableData.data"
          border
          stripe
          max-height="500"
          style="width: 100%"
        >
          <el-table-column
            v-for="column in tableData.columns"
            :key="column"
            :prop="column"
            :label="column"
            min-width="120"
            show-overflow-tooltip
          />
        </el-table>
        <div class="pagination-container">
          <el-pagination
            :current-page="dataPage"
            :page-size="dataSize"
            :total="tableData?.total || 0"
            :page-sizes="[10, 20, 50, 100]"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleDataSizeChange"
            @current-change="handleDataPageChange"
          />
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Edit, Document, Delete, Refresh, Tools } from '@element-plus/icons-vue'
import { adminAPI } from '@/apis/admin'
import { handleApiError } from '@/utils/errorHandler'

const activeTab = ref('execute')
const sqlContent = ref('')
const queryLoading = ref(false)
const updateLoading = ref(false)
const scriptLoading = ref(false)
const migrationLoading = ref(false)
const executeResult = ref(null)

const tablesLoading = ref(false)
const tableList = ref([])

const structureDialogVisible = ref(false)
const structureLoading = ref(false)
const currentTableName = ref('')
const tableStructure = ref(null)

const dataDialogVisible = ref(false)
const dataLoading = ref(false)
const tableData = ref(null)
const dataPage = ref(1)
const dataSize = ref(10)

// 执行查询
const executeQuery = async () => {
  if (!sqlContent.value.trim()) {
    ElMessage.warning('请输入SQL语句')
    return
  }

  try {
    queryLoading.value = true
    executeResult.value = null
    
    const res = await adminAPI.executeSqlQuery(sqlContent.value)
    if (res.code === 200) {
      executeResult.value = res.data
      ElMessage.success('查询执行成功')
    } else {
      ElMessage.error(res.message || '查询执行失败')
      executeResult.value = {
        success: false,
        message: res.message || '查询执行失败'
      }
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '查询执行失败' })
    executeResult.value = {
      success: false,
      message: error.message || '查询执行失败'
    }
  } finally {
    queryLoading.value = false
  }
}

// 执行更新
const executeUpdate = async () => {
  if (!sqlContent.value.trim()) {
    ElMessage.warning('请输入SQL语句')
    return
  }

  try {
    updateLoading.value = true
    executeResult.value = null
    
    const res = await adminAPI.executeSqlUpdate(sqlContent.value)
    if (res.code === 200) {
      executeResult.value = res.data
      ElMessage.success('更新执行成功')
    } else {
      ElMessage.error(res.message || '更新执行失败')
      executeResult.value = {
        success: false,
        message: res.message || '更新执行失败'
      }
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '更新执行失败' })
    executeResult.value = {
      success: false,
      message: error.message || '更新执行失败'
    }
  } finally {
    updateLoading.value = false
  }
}

// 执行脚本
const executeScript = async () => {
  if (!sqlContent.value.trim()) {
    ElMessage.warning('请输入SQL脚本')
    return
  }

  try {
    scriptLoading.value = true
    executeResult.value = null
    
    const res = await adminAPI.executeSqlScript(sqlContent.value)
    if (res.code === 200) {
      executeResult.value = res.data
      ElMessage.success('脚本执行成功')
    } else {
      ElMessage.error(res.message || '脚本执行失败')
      executeResult.value = {
        success: false,
        message: res.message || '脚本执行失败'
      }
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '脚本执行失败' })
    executeResult.value = {
      success: false,
      message: error.message || '脚本执行失败'
    }
  } finally {
    scriptLoading.value = false
  }
}

// 执行迁移脚本
const executeMigration = async () => {
  if (!sqlContent.value.trim()) {
    ElMessage.warning('请输入SQL迁移脚本')
    return
  }

  try {
    await ElMessageBox.confirm(
      '执行迁移脚本将执行DDL语句（CREATE、ALTER、DROP等），这可能会修改数据库结构。确定要继续吗？',
      '确认执行迁移脚本',
      {
        confirmButtonText: '确定执行',
        cancelButtonText: '取消',
        type: 'warning',
        dangerouslyUseHTMLString: false
      }
    )
  } catch {
    return // 用户取消
  }

  try {
    migrationLoading.value = true
    executeResult.value = null
    
    const res = await adminAPI.executeSqlMigration(sqlContent.value)
    if (res.code === 200) {
      executeResult.value = res.data
      ElMessage.success('迁移脚本执行成功')
    } else {
      ElMessage.error(res.message || '迁移脚本执行失败')
      executeResult.value = {
        success: false,
        message: res.message || '迁移脚本执行失败'
      }
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '迁移脚本执行失败' })
    executeResult.value = {
      success: false,
      message: error.message || '迁移脚本执行失败'
    }
  } finally {
    migrationLoading.value = false
  }
}

// 清空SQL
const clearSql = () => {
  sqlContent.value = ''
  executeResult.value = null
}

// 加载表列表
const loadTableList = async () => {
  try {
    tablesLoading.value = true
    const res = await adminAPI.getSqlTableList()
    if (res.code === 200) {
      tableList.value = res.data || []
    } else {
      ElMessage.error(res.message || '获取表列表失败')
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取表列表失败' })
  } finally {
    tablesLoading.value = false
  }
}

// 查看表结构
const viewTableStructure = async (tableName) => {
  currentTableName.value = tableName
  structureDialogVisible.value = true
  
  try {
    structureLoading.value = true
    const res = await adminAPI.getSqlTableStructure(tableName)
    if (res.code === 200) {
      tableStructure.value = res.data
    } else {
      ElMessage.error(res.message || '获取表结构失败')
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取表结构失败' })
  } finally {
    structureLoading.value = false
  }
}

// 查看表数据
const viewTableData = async (tableName) => {
  currentTableName.value = tableName
  dataDialogVisible.value = true
  dataPage.value = 1
  await loadTableData()
}

// 加载表数据
const loadTableData = async () => {
  try {
    dataLoading.value = true
    const res = await adminAPI.getSqlTableData(currentTableName.value, dataPage.value, dataSize.value)
    if (res.code === 200) {
      tableData.value = res.data
    } else {
      ElMessage.error(res.message || '获取表数据失败')
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取表数据失败' })
  } finally {
    dataLoading.value = false
  }
}

// 表点击事件
const handleTableClick = (row) => {
  viewTableStructure(row.tableName)
}

// 标签页切换
const handleTabChange = (tabName) => {
  if (tabName === 'tables' && tableList.value.length === 0) {
    loadTableList()
  }
}

// 分页变化
const handleDataPageChange = () => {
  loadTableData()
}

const handleDataSizeChange = () => {
  dataPage.value = 1
  loadTableData()
}

// 格式化数字
const formatNumber = (num) => {
  if (num == null) return '-'
  return Number(num).toLocaleString()
}

// 格式化字节
const formatBytes = (bytes) => {
  if (bytes == null || bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

onMounted(() => {
  // 默认加载表列表
  if (activeTab.value === 'tables') {
    loadTableList()
  }
})
</script>

<style lang="scss" scoped>
.sql-executor-container {
  padding: 0;

  .sql-card {
    :deep(.el-card__body) {
      padding: 20px;
    }
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 16px;
    font-weight: 600;

    .header-actions {
      display: flex;
      gap: 10px;
    }
  }

  .sql-editor-container {
    margin-bottom: 20px;

    .sql-textarea {
      margin-bottom: 15px;

      :deep(.el-textarea__inner) {
        font-family: 'Courier New', monospace;
        font-size: 14px;
        line-height: 1.6;
      }
    }

    .sql-tips {
      .tips-list {
        margin: 0;
        padding-left: 20px;
        line-height: 1.8;

        li {
          margin-bottom: 5px;
        }
      }
    }
  }

  .result-container {
    margin-top: 20px;

    .result-success,
    .result-error {
      margin-bottom: 15px;
    }

    .result-table {
      margin-top: 15px;
    }

    .result-info {
      margin-top: 10px;
      padding: 10px;
      background-color: #f5f7fa;
      border-radius: 4px;
      font-size: 14px;
      color: #606266;
    }

    .script-results {
      margin-top: 15px;

      .script-summary {
        display: flex;
        gap: 20px;
        margin-bottom: 15px;
        padding: 10px;
        background-color: #f5f7fa;
        border-radius: 4px;
        font-size: 14px;
        font-weight: 600;
      }

      .script-success,
      .script-error {
        margin-bottom: 10px;
      }
    }
  }

  .tables-container {
    .tables-header {
      margin-bottom: 15px;
      display: flex;
      justify-content: flex-end;
    }
  }

  .pagination-container {
    margin-top: 15px;
    display: flex;
    justify-content: flex-end;
  }
}
</style>

