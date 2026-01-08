<template>
  <div class="company-detail-content">
    <!-- 公司基本信息卡片 -->
    <el-card class="company-info-card" style="margin-bottom: 20px;" v-if="company">
      <div class="company-header">
        <el-image 
          v-if="company.companyLogo" 
          :src="company.companyLogo" 
          style="width: 80px; height: 80px; border-radius: 8px; margin-right: 20px;" 
          fit="cover"
        />
        <div class="company-info">
          <h3>{{ company.companyName || '未填写' }}</h3>
          <div class="company-meta">
            <el-tag :type="getVerifiedTag(company.isVerified)" size="large" style="margin-right: 12px;">
              {{ getVerifiedText(company.isVerified) }}
            </el-tag>
            <span v-if="company.city" style="margin-right: 12px;">
              <el-icon><Location /></el-icon>
              {{ company.city }}
            </span>
            <span v-if="company.companyIndustry" style="margin-right: 12px;">
              <el-icon><OfficeBuilding /></el-icon>
              {{ company.companyIndustry }}
            </span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 基本信息 -->
    <el-card title="基本信息" style="margin-bottom: 20px;" v-if="company">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="公司ID">{{ company.companyId || company.id || '-' }}</el-descriptions-item>
        <el-descriptions-item label="公司名称">{{ company.companyName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="统一社会信用代码">{{ company.unifiedSocialCreditCode || company.creditCode || '-' }}</el-descriptions-item>
        <el-descriptions-item label="法人代表">{{ company.legalRepresentative || '-' }}</el-descriptions-item>
        <el-descriptions-item label="行业">{{ company.companyIndustry || company.industry || '-' }}</el-descriptions-item>
        <el-descriptions-item label="规模">{{ company.companyScale || company.scale || '-' }}</el-descriptions-item>
        <el-descriptions-item label="公司类型">{{ company.companyType || '-' }}</el-descriptions-item>
        <el-descriptions-item label="城市">{{ company.city || '-' }}</el-descriptions-item>
        <el-descriptions-item label="地址" :span="2">{{ company.address || '-' }}</el-descriptions-item>
        <el-descriptions-item label="网站">
          <a v-if="company.website" :href="company.website" target="_blank" style="color: #409eff;">
            {{ company.website }}
          </a>
          <span v-else>-</span>
        </el-descriptions-item>
        <el-descriptions-item label="成立年份">{{ company.establishmentYear || '-' }}</el-descriptions-item>
        <el-descriptions-item label="融资阶段">{{ company.financingStage || '-' }}</el-descriptions-item>
        <el-descriptions-item label="公司规模">{{ company.companyScale || '-' }}</el-descriptions-item>
        <el-descriptions-item label="公司简介" :span="2" v-if="company.description">
          <div class="content-text">{{ company.description }}</div>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ formatDateTime(company.createTime) }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ formatDateTime(company.updateTime) }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <!-- HR列表 -->
    <el-card title="HR列表" style="margin-bottom: 20px;" v-if="company.hrList && company.hrList.length > 0">
      <el-table :data="company.hrList" border style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="hrName" label="姓名" width="120" />
        <el-table-column prop="hrTitle" label="职位" width="120" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="email" label="邮箱" width="180" show-overflow-tooltip />
        <el-table-column prop="department" label="部门" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
              {{ row.status === 1 ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="isPrimary" label="主要联系人" width="120">
          <template #default="{ row }">
            <el-tag v-if="row.isPrimary === 1" type="success" size="small">是</el-tag>
            <span v-else>-</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <el-card title="HR列表" style="margin-bottom: 20px;" v-else>
      <el-empty description="暂无HR信息" />
    </el-card>
  </div>
</template>

<script setup>
import { Location, OfficeBuilding } from '@element-plus/icons-vue'

const props = defineProps({
  company: {
    type: Object,
    required: true
  }
})

// 格式化日期时间
const formatDateTime = (dateTime) => {
  if (!dateTime) return '-'
  try {
    return new Date(dateTime).toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  } catch (e) {
    return dateTime
  }
}

// 获取认证状态标签类型
const getVerifiedTag = (isVerified) => {
  if (isVerified === 1 || isVerified === true) {
    return 'success'
  } else if (isVerified === 0 || isVerified === false) {
    return 'info'
  }
  return 'warning'
}

// 获取认证状态文本
const getVerifiedText = (isVerified) => {
  if (isVerified === 1 || isVerified === true) {
    return '已认证'
  } else if (isVerified === 0 || isVerified === false) {
    return '未认证'
  }
  return '待审核'
}
</script>

<style scoped>
.company-detail-content {
  padding: 0;
}

.company-info-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.company-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.company-info h3 {
  margin: 0 0 12px 0;
  color: white;
  font-size: 24px;
  font-weight: 600;
}

.company-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}

.content-text {
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.8;
  color: #606266;
}
</style>

