<template>
  <div class="admin-cms-homepage">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>首页管理</span>
          <el-button type="primary" @click="handleRefresh">刷新</el-button>
        </div>
      </template>
      
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <!-- 功能模块 -->
        <el-tab-pane label="功能模块" name="function-modules">
          <div class="tab-content">
            <div class="toolbar">
              <el-button type="primary" @click="handleAddFunctionModule">新增功能模块</el-button>
            </div>
            <el-table v-loading="functionModuleLoading" :data="functionModuleList" border>
              <el-table-column prop="title" label="标题" width="200" />
              <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
              <el-table-column prop="icon" label="图标" width="100">
                <template #default="{ row }">
                  <el-icon v-if="row.icon" :size="24">
                    <component :is="row.icon" />
                  </el-icon>
                  <span v-else>--</span>
                </template>
              </el-table-column>
              <el-table-column prop="type" label="模块类型" width="120" />
              <el-table-column prop="targetUrl" label="跳转地址" min-width="150" show-overflow-tooltip />
              <el-table-column prop="sortWeight" label="排序权重" width="100" />
              <el-table-column prop="enabled" label="状态" width="100">
                <template #default="{ row }">
                  <el-tag :type="row.enabled ? 'success' : 'info'">
                    {{ row.enabled ? '启用' : '禁用' }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="200" fixed="right">
                <template #default="{ row }">
                  <el-button type="primary" link @click="handleEditFunctionModule(row)">编辑</el-button>
                  <el-button type="danger" link @click="handleDeleteFunctionModule(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>

        <!-- 产品优势 -->
        <el-tab-pane label="产品优势" name="product-advantages">
          <div class="tab-content">
            <div class="toolbar">
              <el-button type="primary" @click="handleAddProductAdvantage">新增产品优势</el-button>
            </div>
            <el-row :gutter="20">
              <!-- 求职者 -->
              <el-col :span="12">
                <el-card shadow="hover" class="product-advantage-card">
                  <template #header>
                    <div class="card-header">
                      <span class="card-title">求职者</span>
                      <el-button type="primary" size="small" @click="handleAddProductAdvantageForTarget('求职者')">
                        新增
                      </el-button>
                    </div>
                  </template>
                  <el-table 
                    v-loading="productAdvantageLoading" 
                    :data="jobseekerAdvantageList" 
                    border
                    size="small"
                  >
                    <el-table-column prop="title" label="标题" width="150" show-overflow-tooltip />
                    <el-table-column prop="description" label="描述" min-width="150" show-overflow-tooltip />
                    <el-table-column prop="icon" label="图标" width="80">
                      <template #default="{ row }">
                        <el-icon v-if="row.icon" :size="20">
                          <component :is="row.icon" />
                        </el-icon>
                        <span v-else>--</span>
                      </template>
                    </el-table-column>
                    <el-table-column prop="sortOrder" label="排序" width="60" />
                    <el-table-column prop="enabled" label="状态" width="80">
                      <template #default="{ row }">
                        <el-tag :type="row.enabled ? 'success' : 'info'" size="small">
                          {{ row.enabled ? '启用' : '禁用' }}
                        </el-tag>
                      </template>
                    </el-table-column>
                    <el-table-column label="操作" width="150" fixed="right">
                      <template #default="{ row }">
                        <el-button type="primary" link size="small" @click="handleEditProductAdvantage(row)">编辑</el-button>
                        <el-button type="danger" link size="small" @click="handleDeleteProductAdvantage(row)">删除</el-button>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-card>
              </el-col>
              
              <!-- 企业 -->
              <el-col :span="12">
                <el-card shadow="hover" class="product-advantage-card">
                  <template #header>
                    <div class="card-header">
                      <span class="card-title">企业</span>
                      <el-button type="primary" size="small" @click="handleAddProductAdvantageForTarget('企业')">
                        新增
                      </el-button>
                    </div>
                  </template>
                  <el-table 
                    v-loading="productAdvantageLoading" 
                    :data="companyAdvantageList" 
                    border
                    size="small"
                  >
                    <el-table-column prop="title" label="标题" width="150" show-overflow-tooltip />
                    <el-table-column prop="description" label="描述" min-width="150" show-overflow-tooltip />
                    <el-table-column prop="icon" label="图标" width="80">
                      <template #default="{ row }">
                        <el-icon v-if="row.icon" :size="20">
                          <component :is="row.icon" />
                        </el-icon>
                        <span v-else>--</span>
                      </template>
                    </el-table-column>
                    <el-table-column prop="sortOrder" label="排序" width="60" />
                    <el-table-column prop="enabled" label="状态" width="80">
                      <template #default="{ row }">
                        <el-tag :type="row.enabled ? 'success' : 'info'" size="small">
                          {{ row.enabled ? '启用' : '禁用' }}
                        </el-tag>
                      </template>
                    </el-table-column>
                    <el-table-column label="操作" width="150" fixed="right">
                      <template #default="{ row }">
                        <el-button type="primary" link size="small" @click="handleEditProductAdvantage(row)">编辑</el-button>
                        <el-button type="danger" link size="small" @click="handleDeleteProductAdvantage(row)">删除</el-button>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-card>
              </el-col>
            </el-row>
          </div>
        </el-tab-pane>

        <!-- 成功案例 -->
        <el-tab-pane label="成功案例" name="success-cases">
          <div class="tab-content">
            <div class="toolbar">
              <el-button type="primary" @click="handleAddSuccessCase">新增成功案例</el-button>
            </div>
            <el-table v-loading="successCaseLoading" :data="successCaseList" border>
              <el-table-column prop="name" label="姓名" width="120" />
              <el-table-column prop="avatar" label="头像" width="100">
                <template #default="{ row }">
                  <el-image
                    v-if="row.avatar"
                    :src="row.avatar"
                    style="width: 60px; height: 60px; border-radius: 50%"
                    fit="cover"
                    preview-teleported
                  />
                  <span v-else>--</span>
                </template>
              </el-table-column>
              <el-table-column prop="position" label="身份职业" width="120" />
              <el-table-column prop="company" label="当前公司" width="150" show-overflow-tooltip />
              <el-table-column prop="jobTitle" label="职位名称" width="120" />
              <el-table-column prop="industry" label="行业" width="100" />
              <el-table-column prop="testimonial" label="个人评价" min-width="200" show-overflow-tooltip />
              <el-table-column prop="sortWeight" label="排序" width="80" />
              <el-table-column prop="enabled" label="状态" width="100">
                <template #default="{ row }">
                  <el-tag :type="row.enabled ? 'success' : 'info'" size="small">
                    {{ row.enabled ? '启用' : '禁用' }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="200" fixed="right">
                <template #default="{ row }">
                  <el-button type="primary" link @click="handleEditSuccessCase(row)">编辑</el-button>
                  <el-button type="danger" link @click="handleDeleteSuccessCase(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>

        <!-- 优秀企业 -->
        <el-tab-pane label="优秀企业" name="excellent-companies">
          <div class="tab-content">
            <div class="toolbar">
              <el-button type="primary" @click="handleAddExcellentCompany">新增优秀企业</el-button>
            </div>
            <el-table v-loading="excellentCompanyLoading" :data="excellentCompanyList" border>
              <el-table-column prop="companyName" label="企业名称" width="200" />
              <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
              <el-table-column prop="logo" label="Logo" width="120">
                <template #default="{ row }">
                  <el-image
                    v-if="row.logo"
                    :src="row.logo"
                    style="width: 80px; height: 60px"
                    fit="cover"
                    preview-teleported
                  />
                  <span v-else>--</span>
                </template>
              </el-table-column>
              <el-table-column prop="link" label="链接" min-width="150" show-overflow-tooltip />
              <el-table-column prop="sortOrder" label="排序" width="80" />
              <el-table-column label="操作" width="200" fixed="right">
                <template #default="{ row }">
                  <el-button type="primary" link @click="handleEditExcellentCompany(row)">编辑</el-button>
                  <el-button type="danger" link @click="handleDeleteExcellentCompany(row)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 功能模块对话框 -->
    <el-dialog
      v-model="functionModuleDialogVisible"
      :title="functionModuleDialogTitle"
      width="600px"
      @close="handleCloseFunctionModuleDialog"
    >
      <el-form
        ref="functionModuleFormRef"
        :model="functionModuleForm"
        :rules="functionModuleRules"
        label-width="100px"
      >
        <el-form-item label="标题" prop="title">
          <el-input v-model="functionModuleForm.title" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="functionModuleForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入描述"
          />
        </el-form-item>
        <el-form-item label="图标" prop="icon">
          <el-input v-model="functionModuleForm.icon" placeholder="请输入图标名称" />
        </el-form-item>
        <el-form-item label="模块类型" prop="type">
          <el-input v-model="functionModuleForm.type" placeholder="请输入模块类型" />
        </el-form-item>
        <el-form-item label="跳转地址" prop="targetUrl">
          <el-input v-model="functionModuleForm.targetUrl" placeholder="请输入跳转页面地址" />
        </el-form-item>
        <el-form-item label="排序权重" prop="sortWeight">
          <el-input-number v-model="functionModuleForm.sortWeight" :min="0" />
        </el-form-item>
        <el-form-item label="状态" prop="enabled">
          <el-switch v-model="functionModuleForm.enabled" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="functionModuleDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitFunctionModule" :loading="functionModuleSubmitting">
          确定
        </el-button>
      </template>
    </el-dialog>

    <!-- 产品优势对话框 -->
    <el-dialog
      v-model="productAdvantageDialogVisible"
      :title="productAdvantageDialogTitle"
      width="600px"
      @close="handleCloseProductAdvantageDialog"
    >
      <el-form
        ref="productAdvantageFormRef"
        :model="productAdvantageForm"
        :rules="productAdvantageRules"
        label-width="100px"
      >
        <el-form-item label="标题" prop="title">
          <el-input v-model="productAdvantageForm.title" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="productAdvantageForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入描述"
          />
        </el-form-item>
        <el-form-item label="图标" prop="icon">
          <el-input v-model="productAdvantageForm.icon" placeholder="请输入图标名称" />
        </el-form-item>
        <el-form-item label="目标用户" prop="targetUser">
          <el-select v-model="productAdvantageForm.targetUser" placeholder="请选择目标用户" style="width: 100%">
            <el-option label="求职者" value="jobseeker" />
            <el-option label="企业" value="company" />
          </el-select>
        </el-form-item>
        <el-form-item label="排序" prop="sortOrder">
          <el-input-number v-model="productAdvantageForm.sortOrder" :min="0" />
        </el-form-item>
        <el-form-item label="状态" prop="enabled">
          <el-switch v-model="productAdvantageForm.enabled" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="productAdvantageDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitProductAdvantage" :loading="productAdvantageSubmitting">
          确定
        </el-button>
      </template>
    </el-dialog>

    <!-- 成功案例对话框 -->
    <el-dialog
      v-model="successCaseDialogVisible"
      :title="successCaseDialogTitle"
      width="600px"
      @close="handleCloseSuccessCaseDialog"
    >
      <el-form
        ref="successCaseFormRef"
        :model="successCaseForm"
        :rules="successCaseRules"
        label-width="120px"
      >
        <el-form-item label="姓名" prop="name">
          <el-input v-model="successCaseForm.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="头像" prop="avatar">
          <el-input v-model="successCaseForm.avatar" placeholder="请输入头像URL" />
        </el-form-item>
        <el-form-item label="身份职业" prop="position">
          <el-input v-model="successCaseForm.position" placeholder="请输入身份职业" />
        </el-form-item>
        <el-form-item label="当前公司" prop="company">
          <el-input v-model="successCaseForm.company" placeholder="请输入当前公司" />
        </el-form-item>
        <el-form-item label="职位名称" prop="jobTitle">
          <el-input v-model="successCaseForm.jobTitle" placeholder="请输入职位名称" />
        </el-form-item>
        <el-form-item label="所属行业" prop="industry">
          <el-input v-model="successCaseForm.industry" placeholder="请输入所属行业" />
        </el-form-item>
        <el-form-item label="工作年限" prop="workYears">
          <el-input-number v-model="successCaseForm.workYears" :min="0" placeholder="请输入工作年限" />
        </el-form-item>
        <el-form-item label="个人评价" prop="testimonial">
          <el-input
            v-model="successCaseForm.testimonial"
            type="textarea"
            :rows="3"
            placeholder="请输入个人评价"
          />
        </el-form-item>
        <el-form-item label="成功经历" prop="experience">
          <el-input
            v-model="successCaseForm.experience"
            type="textarea"
            :rows="3"
            placeholder="请输入成功经历描述"
          />
        </el-form-item>
        <el-form-item label="薪资涨幅" prop="salaryIncrease">
          <el-input v-model="successCaseForm.salaryIncrease" placeholder="例如：30%" />
        </el-form-item>
        <el-form-item label="排序权重" prop="sortWeight">
          <el-input-number v-model="successCaseForm.sortWeight" :min="0" />
        </el-form-item>
        <el-form-item label="启用状态" prop="enabled">
          <el-switch v-model="successCaseForm.enabled" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="successCaseDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitSuccessCase" :loading="successCaseSubmitting">
          确定
        </el-button>
      </template>
    </el-dialog>

    <!-- 优秀企业对话框 -->
    <el-dialog
      v-model="excellentCompanyDialogVisible"
      :title="excellentCompanyDialogTitle"
      width="600px"
      @close="handleCloseExcellentCompanyDialog"
    >
      <el-form
        ref="excellentCompanyFormRef"
        :model="excellentCompanyForm"
        :rules="excellentCompanyRules"
        label-width="100px"
      >
        <el-form-item label="企业名称" prop="companyName">
          <el-input v-model="excellentCompanyForm.companyName" placeholder="请输入企业名称" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="excellentCompanyForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入描述"
          />
        </el-form-item>
        <el-form-item label="Logo" prop="logo">
          <el-input v-model="excellentCompanyForm.logo" placeholder="请输入Logo URL" />
        </el-form-item>
        <el-form-item label="链接" prop="link">
          <el-input v-model="excellentCompanyForm.link" placeholder="请输入链接" />
        </el-form-item>
        <el-form-item label="排序" prop="sortOrder">
          <el-input-number v-model="excellentCompanyForm.sortOrder" :min="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="excellentCompanyDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitExcellentCompany" :loading="excellentCompanySubmitting">
          确定
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { adminAPI } from '@/apis/admin'
import { ElMessage, ElMessageBox } from 'element-plus'
import { handleApiError, showSuccess } from '@/utils/errorHandler'

const activeTab = ref('function-modules')

// 功能模块
const functionModuleLoading = ref(false)
const functionModuleList = ref([])
const functionModuleDialogVisible = ref(false)
const functionModuleDialogTitle = ref('新增功能模块')
const functionModuleSubmitting = ref(false)
const functionModuleFormRef = ref(null)
const functionModuleForm = reactive({
  id: null,
  title: '',
  description: '',
  icon: '',
  type: '',
  targetUrl: '',
  sortWeight: 0,
  enabled: true
})
const functionModuleRules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  type: [{ required: true, message: '请输入模块类型', trigger: 'blur' }],
  targetUrl: [{ required: true, message: '请输入跳转页面地址', trigger: 'blur' }],
  sortWeight: [{ required: true, message: '请输入排序权重', trigger: 'blur' }]
}

// 产品优势
const productAdvantageLoading = ref(false)
const productAdvantageList = ref([])
const jobseekerAdvantageList = ref([])
const companyAdvantageList = ref([])
const productAdvantageDialogVisible = ref(false)
const productAdvantageDialogTitle = ref('新增产品优势')
const productAdvantageSubmitting = ref(false)
const productAdvantageFormRef = ref(null)
const productAdvantageForm = reactive({
  id: null,
  title: '',
  description: '',
  icon: '',
  targetUser: '',
  sortOrder: 0,
  enabled: true
})
const productAdvantageRules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  targetUser: [{ required: true, message: '请选择目标用户', trigger: 'change' }]
}

// 成功案例
const successCaseLoading = ref(false)
const successCaseList = ref([])
const successCaseDialogVisible = ref(false)
const successCaseDialogTitle = ref('新增成功案例')
const successCaseSubmitting = ref(false)
const successCaseFormRef = ref(null)
const successCaseForm = reactive({
  id: null,
  name: '',
  avatar: '',
  position: '',
  company: '',
  jobTitle: '',
  industry: '',
  workYears: null,
  testimonial: '',
  experience: '',
  salaryIncrease: '',
  sortWeight: 0,
  enabled: true
})
const successCaseRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  position: [{ required: true, message: '请输入身份职业', trigger: 'blur' }],
  testimonial: [{ required: true, message: '请输入个人评价', trigger: 'blur' }],
  sortWeight: [{ required: true, message: '请输入排序权重', trigger: 'blur' }]
}

// 优秀企业
const excellentCompanyLoading = ref(false)
const excellentCompanyList = ref([])
const excellentCompanyDialogVisible = ref(false)
const excellentCompanyDialogTitle = ref('新增优秀企业')
const excellentCompanySubmitting = ref(false)
const excellentCompanyFormRef = ref(null)
const excellentCompanyForm = reactive({
  id: null,
  companyName: '',
  description: '',
  logo: '',
  link: '',
  sortOrder: 0
})
const excellentCompanyRules = {
  companyName: [{ required: true, message: '请输入企业名称', trigger: 'blur' }]
}

// 标签页切换
const handleTabChange = (tab) => {
  if (tab === 'function-modules') {
    fetchFunctionModules()
  } else if (tab === 'product-advantages') {
    fetchProductAdvantages()
  } else if (tab === 'success-cases') {
    fetchSuccessCases()
  } else if (tab === 'excellent-companies') {
    fetchExcellentCompanies()
  }
}

// 刷新
const handleRefresh = () => {
  handleTabChange(activeTab.value)
}

// ==================== 功能模块 ====================
const fetchFunctionModules = async () => {
  try {
    functionModuleLoading.value = true
    const res = await adminAPI.getAllFunctionModules()
    // 兼容两种返回格式：{code: 200, data: [...]} 或直接返回数组
    if (res.code === 200 && res.data) {
      functionModuleList.value = res.data
    } else if (Array.isArray(res)) {
      functionModuleList.value = res
    } else {
      functionModuleList.value = []
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取功能模块列表失败' })
    functionModuleList.value = []
  } finally {
    functionModuleLoading.value = false
  }
}

const handleAddFunctionModule = () => {
  Object.assign(functionModuleForm, {
    id: null,
    title: '',
    description: '',
    icon: '',
    type: '',
    targetUrl: '',
    sortWeight: 0,
    enabled: true
  })
  functionModuleDialogTitle.value = '新增功能模块'
  functionModuleDialogVisible.value = true
}

const handleEditFunctionModule = (row) => {
  Object.assign(functionModuleForm, {
    id: row.id,
    title: row.title,
    description: row.description || '',
    icon: row.icon || '',
    type: row.type || '',
    targetUrl: row.targetUrl || '',
    sortWeight: row.sortWeight !== undefined && row.sortWeight !== null ? row.sortWeight : 0,
    enabled: row.enabled !== false
  })
  functionModuleDialogTitle.value = '编辑功能模块'
  functionModuleDialogVisible.value = true
}

const handleDeleteFunctionModule = (row) => {
  ElMessageBox.confirm('确定要删除该功能模块吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.deleteFunctionModule(row.id)
      showSuccess('删除成功')
      fetchFunctionModules()
    } catch (error) {
      handleApiError(error, { defaultMessage: '删除失败' })
    }
  }).catch(() => {})
}

const handleSubmitFunctionModule = async () => {
  if (!functionModuleFormRef.value) return
  await functionModuleFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        functionModuleSubmitting.value = true
        if (functionModuleForm.id) {
          await adminAPI.updateFunctionModule(functionModuleForm.id, functionModuleForm)
          showSuccess('更新成功')
        } else {
          await adminAPI.createFunctionModule(functionModuleForm)
          showSuccess('创建成功')
        }
        functionModuleDialogVisible.value = false
        fetchFunctionModules()
      } catch (error) {
        handleApiError(error, { defaultMessage: '操作失败' })
      } finally {
        functionModuleSubmitting.value = false
      }
    }
  })
}

const handleCloseFunctionModuleDialog = () => {
  functionModuleFormRef.value?.resetFields()
}

// ==================== 产品优势 ====================
const fetchProductAdvantages = async () => {
  try {
    productAdvantageLoading.value = true
    const res = await adminAPI.getAllProductAdvantages()
    // 兼容两种返回格式：{code: 200, data: [...]} 或直接返回数组
    let allAdvantages = []
    if (res.code === 200 && res.data) {
      allAdvantages = res.data
    } else if (Array.isArray(res)) {
      allAdvantages = res
    } else {
      allAdvantages = []
    }
    
    productAdvantageList.value = allAdvantages
    // 按目标用户分类
    // 后端使用：company-企业，jobseeker-求职者
    jobseekerAdvantageList.value = allAdvantages.filter(item => {
      const targetUser = item.targetUser?.toLowerCase() || ''
      return targetUser === 'jobseeker' || targetUser === '求职者'
    })
    companyAdvantageList.value = allAdvantages.filter(item => {
      const targetUser = item.targetUser?.toLowerCase() || ''
      return targetUser === 'company' || targetUser === '企业'
    })
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取产品优势列表失败' })
    productAdvantageList.value = []
    jobseekerAdvantageList.value = []
    companyAdvantageList.value = []
  } finally {
    productAdvantageLoading.value = false
  }
}

// 为目标用户新增产品优势
const handleAddProductAdvantageForTarget = (targetUserLabel) => {
  // 将中文标签转换为后端值：求职者 -> jobseeker，企业 -> company
  const targetUserValue = targetUserLabel === '求职者' ? 'jobseeker' : 'company'
  Object.assign(productAdvantageForm, {
    id: null,
    title: '',
    description: '',
    icon: '',
    targetUser: targetUserValue,
    sortOrder: 0,
    enabled: true
  })
  productAdvantageDialogTitle.value = `新增产品优势 - ${targetUserLabel}`
  productAdvantageDialogVisible.value = true
}

const handleAddProductAdvantage = () => {
  Object.assign(productAdvantageForm, {
    id: null,
    title: '',
    description: '',
    icon: '',
    targetUser: '',
    sortOrder: 0,
    enabled: true
  })
  productAdvantageDialogTitle.value = '新增产品优势'
  productAdvantageDialogVisible.value = true
}

const handleEditProductAdvantage = (row) => {
  Object.assign(productAdvantageForm, {
    id: row.id,
    title: row.title,
    description: row.description || '',
    icon: row.icon || '',
    targetUser: row.targetUser || '',
    sortOrder: row.sortOrder || 0,
    enabled: row.enabled !== false
  })
  productAdvantageDialogTitle.value = '编辑产品优势'
  productAdvantageDialogVisible.value = true
}

const handleDeleteProductAdvantage = (row) => {
  ElMessageBox.confirm('确定要删除该产品优势吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.deleteProductAdvantage(row.id)
      showSuccess('删除成功')
      fetchProductAdvantages()
    } catch (error) {
      handleApiError(error, { defaultMessage: '删除失败' })
    }
  }).catch(() => {})
}

const handleSubmitProductAdvantage = async () => {
  if (!productAdvantageFormRef.value) return
  await productAdvantageFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        productAdvantageSubmitting.value = true
        if (productAdvantageForm.id) {
          await adminAPI.updateProductAdvantage(productAdvantageForm.id, productAdvantageForm)
          showSuccess('更新成功')
        } else {
          await adminAPI.createProductAdvantage(productAdvantageForm)
          showSuccess('创建成功')
        }
        productAdvantageDialogVisible.value = false
        fetchProductAdvantages()
      } catch (error) {
        handleApiError(error, { defaultMessage: '操作失败' })
      } finally {
        productAdvantageSubmitting.value = false
      }
    }
  })
}

const handleCloseProductAdvantageDialog = () => {
  productAdvantageFormRef.value?.resetFields()
}

// ==================== 成功案例 ====================
const fetchSuccessCases = async () => {
  try {
    successCaseLoading.value = true
    const res = await adminAPI.getSuccessCasePage({ page: 1, count: 100 })
    // 兼容不同的返回格式
    // PageResponseVO 的字段是 items，不是 records
    if (res.code === 200 && res.data) {
      // 如果 data 是 PageResponseVO 对象
      if (res.data.items) {
        successCaseList.value = res.data.items
      } else if (res.data.records) {
        successCaseList.value = res.data.records
      } else if (Array.isArray(res.data)) {
        successCaseList.value = res.data
      } else {
        successCaseList.value = []
      }
    } else if (res.items) {
      // 直接返回 PageResponseVO
      successCaseList.value = res.items
    } else if (res.records) {
      successCaseList.value = res.records
    } else if (Array.isArray(res)) {
      successCaseList.value = res
    } else {
      successCaseList.value = []
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取成功案例列表失败' })
    successCaseList.value = []
  } finally {
    successCaseLoading.value = false
  }
}

const handleAddSuccessCase = () => {
  Object.assign(successCaseForm, {
    id: null,
    name: '',
    avatar: '',
    position: '',
    company: '',
    jobTitle: '',
    industry: '',
    workYears: null,
    testimonial: '',
    experience: '',
    salaryIncrease: '',
    sortWeight: 0,
    enabled: true
  })
  successCaseDialogTitle.value = '新增成功案例'
  successCaseDialogVisible.value = true
}

const handleEditSuccessCase = (row) => {
  Object.assign(successCaseForm, {
    id: row.id,
    name: row.name || '',
    avatar: row.avatar || '',
    position: row.position || '',
    company: row.company || '',
    jobTitle: row.jobTitle || '',
    industry: row.industry || '',
    workYears: row.workYears || null,
    testimonial: row.testimonial || '',
    experience: row.experience || '',
    salaryIncrease: row.salaryIncrease || '',
    sortWeight: row.sortWeight || 0,
    enabled: row.enabled !== false
  })
  successCaseDialogTitle.value = '编辑成功案例'
  successCaseDialogVisible.value = true
}

const handleDeleteSuccessCase = (row) => {
  ElMessageBox.confirm('确定要删除该成功案例吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.deleteSuccessCase(row.id)
      showSuccess('删除成功')
      fetchSuccessCases()
    } catch (error) {
      handleApiError(error, { defaultMessage: '删除失败' })
    }
  }).catch(() => {})
}

const handleSubmitSuccessCase = async () => {
  if (!successCaseFormRef.value) return
  await successCaseFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        successCaseSubmitting.value = true
        if (successCaseForm.id) {
          await adminAPI.updateSuccessCase(successCaseForm.id, successCaseForm)
          showSuccess('更新成功')
        } else {
          await adminAPI.createSuccessCase(successCaseForm)
          showSuccess('创建成功')
        }
        successCaseDialogVisible.value = false
        fetchSuccessCases()
      } catch (error) {
        handleApiError(error, { defaultMessage: '操作失败' })
      } finally {
        successCaseSubmitting.value = false
      }
    }
  })
}

const handleCloseSuccessCaseDialog = () => {
  successCaseFormRef.value?.resetFields()
}

// ==================== 优秀企业 ====================
const fetchExcellentCompanies = async () => {
  try {
    excellentCompanyLoading.value = true
    const res = await adminAPI.getExcellentCompanyPage({ page: 1, count: 100 })
    // 兼容不同的返回格式
    // PageResponseVO 的字段是 items，不是 records
    if (res.code === 200 && res.data) {
      // 如果 data 是 PageResponseVO 对象
      if (res.data.items) {
        excellentCompanyList.value = res.data.items
      } else if (res.data.records) {
        excellentCompanyList.value = res.data.records
      } else if (Array.isArray(res.data)) {
        excellentCompanyList.value = res.data
      } else {
        excellentCompanyList.value = []
      }
    } else if (res.items) {
      // 直接返回 PageResponseVO
      excellentCompanyList.value = res.items
    } else if (res.records) {
      excellentCompanyList.value = res.records
    } else if (Array.isArray(res)) {
      excellentCompanyList.value = res
    } else {
      excellentCompanyList.value = []
    }
  } catch (error) {
    handleApiError(error, { defaultMessage: '获取优秀企业列表失败' })
    excellentCompanyList.value = []
  } finally {
    excellentCompanyLoading.value = false
  }
}

const handleAddExcellentCompany = () => {
  Object.assign(excellentCompanyForm, {
    id: null,
    companyName: '',
    description: '',
    logo: '',
    link: '',
    sortOrder: 0
  })
  excellentCompanyDialogTitle.value = '新增优秀企业'
  excellentCompanyDialogVisible.value = true
}

const handleEditExcellentCompany = (row) => {
  Object.assign(excellentCompanyForm, {
    id: row.id,
    companyName: row.companyName,
    description: row.description || '',
    logo: row.logo || '',
    link: row.link || '',
    sortOrder: row.sortOrder || 0
  })
  excellentCompanyDialogTitle.value = '编辑优秀企业'
  excellentCompanyDialogVisible.value = true
}

const handleDeleteExcellentCompany = (row) => {
  ElMessageBox.confirm('确定要删除该优秀企业吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await adminAPI.deleteExcellentCompany(row.id)
      showSuccess('删除成功')
      fetchExcellentCompanies()
    } catch (error) {
      handleApiError(error, { defaultMessage: '删除失败' })
    }
  }).catch(() => {})
}

const handleSubmitExcellentCompany = async () => {
  if (!excellentCompanyFormRef.value) return
  await excellentCompanyFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        excellentCompanySubmitting.value = true
        if (excellentCompanyForm.id) {
          await adminAPI.updateExcellentCompany(excellentCompanyForm.id, excellentCompanyForm)
          showSuccess('更新成功')
        } else {
          await adminAPI.createExcellentCompany(excellentCompanyForm)
          showSuccess('创建成功')
        }
        excellentCompanyDialogVisible.value = false
        fetchExcellentCompanies()
      } catch (error) {
        handleApiError(error, { defaultMessage: '操作失败' })
      } finally {
        excellentCompanySubmitting.value = false
      }
    }
  })
}

const handleCloseExcellentCompanyDialog = () => {
  excellentCompanyFormRef.value?.resetFields()
}

onMounted(() => {
  fetchFunctionModules()
})
</script>

<style lang="scss" scoped>
.admin-cms-homepage {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 18px;
    font-weight: 600;
  }
  
  .tab-content {
    .toolbar {
      margin-bottom: 20px;
    }
  }
  
  .product-advantage-card {
    margin-bottom: 20px;
    
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .card-title {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
      }
    }
    
    :deep(.el-card__body) {
      padding: 15px;
    }
  }
}
</style>

