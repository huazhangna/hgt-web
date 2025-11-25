/**
 * 导出工具函数
 */
import { ElMessage } from 'element-plus'

/**
 * 导出为CSV
 * @param {Array} data - 数据数组
 * @param {Array} columns - 列配置 [{key: 'name', label: '名称'}]
 * @param {string} filename - 文件名
 */
export const exportToCSV = (data, columns, filename = 'export.csv') => {
  if (!data || data.length === 0) {
    ElMessage.warning('没有数据可导出')
    return
  }

  // CSV头部
  const headers = columns.map(col => col.label).join(',')
  
  // CSV数据行
  const rows = data.map(item => {
    return columns.map(col => {
      const value = item[col.key] || ''
      // 处理包含逗号的值
      if (typeof value === 'string' && value.includes(',')) {
        return `"${value}"`
      }
      return value
    }).join(',')
  })

  // 组合CSV内容
  const csvContent = [headers, ...rows].join('\n')
  
  // 添加BOM以支持中文
  const BOM = '\uFEFF'
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' })
  
  // 创建下载链接
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  
  ElMessage.success('导出成功')
}

/**
 * 导出为Excel (使用xlsx库，需要安装)
 * @param {Array} data - 数据数组
 * @param {Array} columns - 列配置
 * @param {string} filename - 文件名
 */
export const exportToExcel = async (data, columns, filename = 'export.xlsx') => {
  try {
    // 动态导入xlsx库
    const XLSX = await import('xlsx')
    
    if (!data || data.length === 0) {
      ElMessage.warning('没有数据可导出')
      return
    }

    // 准备数据
    const worksheetData = [
      columns.map(col => col.label), // 表头
      ...data.map(item => columns.map(col => item[col.key] || '')) // 数据行
    ]

    // 创建工作簿
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1')

    // 导出文件
    XLSX.writeFile(workbook, filename)
    ElMessage.success('导出成功')
  } catch (error) {
    console.error('导出Excel失败:', error)
    ElMessage.error('导出失败，请检查是否安装了xlsx库')
  }
}

/**
 * 格式化日期
 * @param {Date|string} date - 日期
 * @param {string} format - 格式
 */
export const formatDate = (date, format = 'YYYY-MM-DD HH:mm:ss') => {
  if (!date) return ''
  
  const d = new Date(date)
  if (isNaN(d.getTime())) return ''
  
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')
  
  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

