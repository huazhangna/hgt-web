import { h } from 'vue'
import { ElTag } from 'element-plus'

/**
 * 求职者列表配置
 */
export const jobseekerConfig = {
  title: '求职者列表',
  apiParam: {
    userType: 'jobseeker'  // 后端使用小写，不支持 role 参数
  },
  detailPath: '/admin/users/jobseekers',
  exportFileName: '求职者列表',
  operationWidth: 280,
  showDetailDialog: false,
  showEditDialog: false,
  searchFields: [
    {
      key: 'keyword',
      label: '关键词',
      type: 'input',
      placeholder: '姓名/手机号'
    },
    {
      key: 'region',
      label: '地区',
      type: 'input',
      placeholder: '地区'
    },
    {
      key: 'gender',
      label: '性别',
      type: 'select',
      placeholder: '请选择',
      options: [
        { label: '全部', value: null },
        { label: '男', value: 1 },
        { label: '女', value: 2 }
      ]
    },
    {
      key: 'status',
      label: '状态',
      type: 'select',
      placeholder: '请选择',
      options: [
        { label: '全部', value: null },
        { label: '启用', value: true },
        { label: '禁用', value: false }
      ]
    }
  ],
  tableColumns: [
    {
      prop: 'id',
      label: 'ID',
      width: 80,
      sortable: true
    },
    {
      prop: 'nickname',
      label: '姓名',
      width: 120,
      sortable: true
    },
    {
      prop: 'phone',
      label: '手机号',
      width: 130
    },
    {
      prop: 'gender',
      label: '性别',
      width: 80,
      sortable: true,
      render: (row) => {
        if (row.gender === 1) {
          return h(ElTag, { type: 'primary', size: 'small' }, () => '男')
        } else if (row.gender === 2) {
          return h(ElTag, { type: 'danger', size: 'small' }, () => '女')
        }
        return h('span', '-')
      }
    },
    {
      prop: 'region',
      label: '地区',
      width: 120
    },
    {
      prop: 'status',
      label: '状态',
      width: 100,
      sortable: true,
      render: (row) => {
        // 兼容 status (1/0) 和 enabled (true/false) 两种格式
        const isEnabled = row.status === 1 || row.status === '1' || row.enabled === true || row.enabled === 'true'
        return h(ElTag, {
          type: isEnabled ? 'success' : 'danger',
          size: 'small'
        }, () => isEnabled ? '启用' : '禁用')
      }
    },
    {
      prop: 'createTime',
      label: '注册时间',
      width: 180,
      sortable: true,
      formatter: (value, row) => {
        // 兼容 createTime 和 registerTime 两种字段名
        const time = value || row.registerTime || row.createTime
        if (!time) return '-'
        try {
          return new Date(time).toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          })
        } catch (e) {
          return time
        }
      }
    },
    {
      prop: 'hasResume',
      label: '简历状态',
      width: 120,
      render: (row) => {
        if (row.hasResume) {
          return h(ElTag, { 
            type: 'success', 
            size: 'small',
            style: { cursor: 'pointer' }
          }, () => '有简历')
        } else {
          return h(ElTag, { 
            type: 'info', 
            size: 'small',
            style: { cursor: 'pointer' }
          }, () => '无简历')
        }
      }
    }
  ],
  extraActions: [
    {
      command: 'resetPassword',
      label: '重置密码'
    },
    {
      command: 'deactivate',
      label: '注销账号'
    }
  ],
  // 简历查看回调
  onViewResume: null  // 将在组件中设置
}

/**
 * 招聘者列表配置
 */
export const recruiterConfig = {
  title: '招聘者管理',
  apiParam: {
    userType: 'recruiter'  // 后端使用小写
  },
  detailPath: '/admin/users/recruiters',
  exportFileName: '招聘者列表',
  operationWidth: 280,
  showDetailDialog: true,
  showEditDialog: true,
  detailDialogTitle: '招聘者详情',
  editDialogTitle: '编辑招聘者',
  searchFields: [
    {
      key: 'keyword',
      label: '关键词',
      type: 'input',
      placeholder: '姓名/手机号'
    },
    {
      key: 'companyName',
      label: '公司名称',
      type: 'input',
      placeholder: '公司名称'
    },
    {
      key: 'industry',
      label: '行业',
      type: 'input',
      placeholder: '行业'
    },
    {
      key: 'status',
      label: '状态',
      type: 'select',
      placeholder: '请选择',
      options: [
        { label: '全部', value: null },
        { label: '启用', value: true },
        { label: '禁用', value: false }
      ]
    }
  ],
  tableColumns: [
    {
      prop: 'id',
      label: 'ID',
      width: 80,
      sortable: true
    },
    {
      prop: 'nickname',
      label: '姓名',
      width: 120,
      sortable: true
    },
    {
      prop: 'phone',
      label: '手机号',
      width: 130
    },
    {
      prop: 'companyName',
      label: '公司名称',
      width: 200,
      showOverflowTooltip: true
    },
    {
      prop: 'industry',
      label: '行业',
      width: 120
    },
    {
      prop: 'enabled',
      label: '状态',
      width: 100,
      sortable: true,
      render: (row) => {
        return h(ElTag, {
          type: row.enabled ? 'success' : 'danger',
          size: 'small'
        }, () => row.enabled ? '启用' : '禁用')
      }
    },
    {
      prop: 'registerTime',
      label: '注册时间',
      width: 180,
      sortable: true
    }
  ],
  detailFields: [
    { key: 'id', label: '用户ID' },
    { key: 'nickname', label: '姓名' },
    { key: 'phone', label: '手机号' },
    { 
      key: 'email', 
      label: '邮箱',
      formatter: (value) => value || '-'
    },
    { 
      key: 'companyName', 
      label: '公司名称',
      formatter: (value) => value || '-'
    },
    { 
      key: 'industry', 
      label: '行业',
      formatter: (value) => value || '-'
    },
    {
      key: 'enabled',
      label: '状态',
      render: (row) => {
        return h(ElTag, {
          type: row.enabled ? 'success' : 'danger'
        }, () => row.enabled ? '启用' : '禁用')
      }
    },
    {
      key: 'registerTime',
      label: '注册时间',
      formatter: (value) => {
        if (!value) return '-'
        return new Date(value).toLocaleString('zh-CN')
      }
    }
  ],
  editFields: [
    {
      key: 'nickname',
      label: '姓名',
      type: 'input',
      placeholder: '请输入姓名',
      required: true
    },
    {
      key: 'phone',
      label: '手机号',
      type: 'input',
      placeholder: '请输入手机号',
      required: true
    },
    {
      key: 'email',
      label: '邮箱',
      type: 'input',
      placeholder: '请输入邮箱'
    },
    {
      key: 'enabled',
      label: '状态',
      type: 'switch',
      defaultValue: true
    }
  ]
}

