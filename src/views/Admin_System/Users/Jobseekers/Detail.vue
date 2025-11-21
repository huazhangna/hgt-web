<template>
  <div class="user-detail">
    <el-card>
      <template #header>
        <div class="card-header">
          <el-button type="text" @click="$router.back()">
            <el-icon><ArrowLeft /></el-icon> 返回
          </el-button>
          <span>用户详情</span>
          <el-button type="primary" @click="handleEdit">编辑</el-button>
        </div>
      </template>

      <div v-if="loading" class="loading-container">
        <el-skeleton :rows="10" animated />
      </div>

      <div v-else-if="userDetail" class="detail-content">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="基本信息" name="basic">
            <el-descriptions :column="2" border>
              <el-descriptions-item label="用户ID">{{ userDetail.id }}</el-descriptions-item>
              <el-descriptions-item label="用户名">{{ userDetail.username }}</el-descriptions-item>
              <el-descriptions-item label="昵称">{{ userDetail.nickname }}</el-descriptions-item>
              <el-descriptions-item label="手机号">{{ userDetail.phone }}</el-descriptions-item>
              <el-descriptions-item label="邮箱">{{ userDetail.email || '-' }}</el-descriptions-item>
              <el-descriptions-item label="性别">
                {{ userDetail.gender === 1 ? '男' : userDetail.gender === 2 ? '女' : '-' }}
              </el-descriptions-item>
              <el-descriptions-item label="地区">{{ userDetail.region || '-' }}</el-descriptions-item>
              <el-descriptions-item label="注册时间">{{ userDetail.registerTime || '-' }}</el-descriptions-item>
              <el-descriptions-item label="最后登录时间">{{ userDetail.lastLoginTime || '-' }}</el-descriptions-item>
              <el-descriptions-item label="状态">
                <el-tag :type="userDetail.status === 1 ? 'success' : 'danger'">
                  {{ userDetail.status === 1 ? '正常' : '禁用' }}
                </el-tag>
              </el-descriptions-item>
            </el-descriptions>
          </el-tab-pane>

          <el-tab-pane label="简历信息" name="resume">
            <el-descriptions :column="1" border>
              <el-descriptions-item label="最高学历">{{ userDetail.highestEducation || '-' }}</el-descriptions-item>
              <el-descriptions-item label="工作年限">{{ userDetail.workExperience || '-' }}</el-descriptions-item>
              <el-descriptions-item label="期望职位">{{ userDetail.expectedPosition || '-' }}</el-descriptions-item>
              <el-descriptions-item label="期望薪资">{{ userDetail.expectedSalary || '-' }}</el-descriptions-item>
              <el-descriptions-item label="期望城市">{{ userDetail.expectedWorkCity || '-' }}</el-descriptions-item>
              <el-descriptions-item label="个人优势">
                <div class="text-content">{{ userDetail.personalAdvantage || '-' }}</div>
              </el-descriptions-item>
            </el-descriptions>
          </el-tab-pane>

          <el-tab-pane label="操作记录" name="operations">
            <el-alert
              title="操作记录功能开发中..."
              type="info"
              :closable="false"
              show-icon
            />
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { adminAPI } from '@/apis/admin'
import { ElMessage } from 'element-plus'
import { ArrowLeft } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const userDetail = ref(null)
const activeTab = ref('basic')

// 获取用户详情
const fetchDetail = async () => {
  const userId = route.params.id
  if (!userId) {
    ElMessage.error('用户ID不存在')
    router.back()
    return
  }

  try {
    loading.value = true
    const res = await adminAPI.getJobseekerDetail(userId)
    if (res.code === 200) {
      userDetail.value = res.data
    } else {
      ElMessage.error('获取用户详情失败')
      router.back()
    }
  } catch (error) {
    console.error('获取用户详情失败:', error)
    ElMessage.error('获取用户详情失败')
    router.back()
  } finally {
    loading.value = false
  }
}

// 编辑
const handleEdit = () => {
  ElMessage.info('编辑功能待实现')
}

onMounted(() => {
  fetchDetail()
})
</script>

<style lang="scss" scoped>
.user-detail {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .loading-container {
    padding: 20px;
  }

  .detail-content {
    .text-content {
      white-space: pre-wrap;
      word-break: break-word;
    }
  }
}
</style>

