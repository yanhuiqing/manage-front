<template>
  <div class="project-detail-container">
    <el-card shadow="never">
      <div slot="header" class="card-header">
        <span>项目详情</span>
        <div class="header-actions">
          <el-button type="primary" @click="handleBack">返回列表</el-button>
          <el-button type="success" @click="handleEdit">编辑项目</el-button>
        </div>
      </div>
      
      <el-loading v-loading="loading">
        <div v-if="projectDetail" class="detail-content">
          <!-- 项目概览 -->
          <div class="overview-section">
            <h3 class="section-title">项目概览</h3>
            <div class="overview-grid">
              <div class="overview-item">
                <div class="overview-label">项目名称</div>
                <div class="overview-value">{{ projectDetail.name }}</div>
              </div>
              <div class="overview-item">
                <div class="overview-label">项目编号</div>
                <div class="overview-value">{{ projectDetail.code }}</div>
              </div>
              <div class="overview-item">
                <div class="overview-label">客户名称</div>
                <div class="overview-value">{{ projectDetail.clientName }}</div>
              </div>
              <div class="overview-item">
                <div class="overview-label">项目负责人</div>
                <div class="overview-value">{{ projectDetail.manager }}</div>
              </div>
              <div class="overview-item">
                <div class="overview-label">项目类型</div>
                <div class="overview-value">
                  <el-tag :type="getTypeTagType(projectDetail.type)">
                    {{ getTypeLabel(projectDetail.type) }}
                  </el-tag>
                </div>
              </div>
              <div class="overview-item">
                <div class="overview-label">项目状态</div>
                <div class="overview-value">
                  <el-tag :type="getStatusTagType(projectDetail.status)">
                    {{ getStatusLabel(projectDetail.status) }}
                  </el-tag>
                </div>
              </div>
              <div class="overview-item">
                <div class="overview-label">项目金额</div>
                <div class="overview-value highlight">¥{{ projectDetail.amount?.toFixed(2) || '0.00' }}</div>
              </div>
            </div>
          </div>
          
          <!-- 详细信息 -->
          <el-descriptions title="详细信息" border :column="{ xs: 1, sm: 2, md: 2, lg: 2, xl: 3, xxl: 3 }" style="margin-top: 24px">
            <el-descriptions-item label="开始日期">{{ projectDetail.startDate || '-' }}</el-descriptions-item>
            <el-descriptions-item label="结束日期">{{ projectDetail.endDate || '-' }}</el-descriptions-item>
            <el-descriptions-item label="上传人">{{ projectDetail.uploader || '-' }}</el-descriptions-item>
            <el-descriptions-item label="创建时间">{{ formatDateTime(projectDetail.createAt) }}</el-descriptions-item>
            <el-descriptions-item label="更新时间">{{ formatDateTime(projectDetail.updateAt) }}</el-descriptions-item>
            <el-descriptions-item label="备注" :span="{ xs: 1, sm: 2, md: 2, lg: 2, xl: 3, xxl: 3 }">
              {{ projectDetail.remark || '无' }}
            </el-descriptions-item>
          </el-descriptions>
          
          <!-- 合同信息 -->
          <div class="contract-section" style="margin-top: 24px">
            <h3 class="section-title">合同信息</h3>
            <div class="contract-content">
              <div class="contract-item">
                <div class="contract-label">合同文件</div>
                <div class="contract-value">
                  <el-button 
                    type="primary" 
                    @click="handleDownloadContract"
                    :disabled="!projectDetail._id"
                  >
                    <el-icon><Download /></el-icon> 下载合同
                  </el-button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div v-else class="empty-state">
          <el-empty description="暂无项目详情数据"></el-empty>
        </div>
      </el-loading>
    </el-card>
    
    <!-- 编辑项目弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      title="编辑项目"
      width="800px"
    >
      <ProjectForm :form-data="formData" :is-edit="true" ref="projectFormRef" />
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitForm">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { ElMessage, ElNotification, ElMessageBox } from 'element-plus';
import { useRouter, useRoute } from 'vue-router';
import { Download } from '@element-plus/icons-vue';
import ProjectForm from './components/ProjectForm.vue';
import { getProjectDetail, downloadContract, updateProject } from '../../../api/projectApi';
import { formatDateTime } from '../../../utils/format';

const router = useRouter();
const route = useRoute();
const loading = ref(true);
const projectDetail = ref(null);
const dialogVisible = ref(false);
const formData = ref({});
const projectFormRef = ref(null);

// 项目类型映射
const typeMap = {
  hydrological: '水文测量',
  topographic: '地形测量',
  engineering: '工程测量',
  oceanographic: '海洋测量',
  other: '其他'
};

// 项目类型标签颜色
const typeTagMap = {
  hydrological: 'primary',
  topographic: 'success',
  engineering: 'warning',
  oceanographic: 'info',
  other: 'default'
};

// 项目状态映射
const statusMap = {
  pending: '未开始',
  inProgress: '进行中',
  completed: '已完成',
  paused: '已暂停',
  cancelled: '已取消'
};

// 项目状态标签颜色
const statusTagMap = {
  pending: 'info',
  inProgress: 'success',
  completed: 'success',
  paused: 'warning',
  cancelled: 'danger'
};

// 获取项目详情
const fetchProjectDetail = async () => {
  try {
    loading.value = true;
    const id = route.params.id;
    if (!id) {
      ElMessage.error('项目ID不存在');
      return;
    }
    const res = await getProjectDetail(id);
    projectDetail.value = res.data || res;
  } catch (err) {
    console.error('获取项目详情失败：', err);
    ElMessage.error('获取项目详情失败：' + (err.response?.data?.message || err.message));
    // 返回列表页
    setTimeout(() => {
      router.push({ name: 'ProjectList' });
    }, 1500);
  } finally {
    loading.value = false;
  }
};

// 返回列表
const handleBack = () => {
  router.push({ name: 'ProjectList' });
};

// 编辑项目
const handleEdit = () => {
  formData.value = { ...projectDetail.value };
  dialogVisible.value = true;
};

// 提交编辑表单
const handleSubmitForm = async () => {
  try {
    // 校验表单并获取表单数据
    const formData = await projectFormRef.value.validateForm();
    if (!formData) return;

    // 转换为FormData格式，支持文件上传
    const formDataToSubmit = new FormData();
    
    // 添加所有表单字段
    Object.keys(formData).forEach(key => {
      if (key !== 'contractFile') {
        // 确保日期格式正确
        let value = formData[key];
        if (value instanceof Date) {
          const year = value.getFullYear();
          const month = String(value.getMonth() + 1).padStart(2, '0');
          const day = String(value.getDate()).padStart(2, '0');
          value = `${year}-${month}-${day}`;
        }
        formDataToSubmit.append(key, value);
      }
    });
    
    // 添加合同文件（如果有）
    if (formData.contractFile) {
      formDataToSubmit.append('contractFile', formData.contractFile);
    }

    // 更新项目
    await updateProject(formData._id, formDataToSubmit);
    ElMessage.success('编辑项目成功');
    
    // 关闭弹窗并重新获取详情
    dialogVisible.value = false;
    fetchProjectDetail();
  } catch (err) {
    console.error('编辑项目失败：', err);
    ElMessage.error('编辑项目失败：' + (err.response?.data?.message || err.message));
  }
};

// 下载合同
const handleDownloadContract = async (row) => {
  try {
    const response = await downloadContract(row._id);
    
    // 获取Content-Type
    const contentType = response.headers['content-type'] || 'application/octet-stream';
    
    // 从原始文件名获取扩展名
    let fileExtension = '.pdf'; // 默认扩展名
    
    // 优先从后端返回的originalName字段获取扩展名
    if (row.originalName) {
      const extMatch = row.originalName.match(/\.[^.]+$/);
      if (extMatch && extMatch[0]) {
        fileExtension = extMatch[0];
      }
    }
    
    // 使用列表中的合同名称作为文件名，加上正确的扩展名
    let fileName = `${row.contractFileName}${fileExtension}`;
    
    // 创建下载链接
    const blob = new Blob([response.data], { type: contentType });
    const url = URL.createObjectURL(blob);
    
    // 创建下载元素并触发下载
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    
    // 清理
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    ElMessage.success('合同文件下载成功');
  } catch (err) {
    console.error('下载合同失败：', err);
    ElMessage.error('下载合同失败：' + (err.response?.data?.message || err.message));
  }
};

// 获取项目类型标签类型
const getTypeTagType = (type) => {
  return typeTagMap[type] || 'info';
};

// 获取项目类型标签文本
const getTypeLabel = (type) => {
  return typeMap[type] || type;
};

// 获取项目状态标签类型
const getStatusTagType = (status) => {
  return statusTagMap[status] || 'info';
};

// 获取项目状态标签文本
const getStatusLabel = (status) => {
  return statusMap[status] || status;
};

// 监听路由变化，重新获取详情
watch(() => route.params.id, () => {
  fetchProjectDetail();
});

// 组件挂载时获取详情
onMounted(() => {
  fetchProjectDetail();
});
</script>

<style scoped>
.project-detail-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 120px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-actions {
  display: flex;
  gap: 10px;
}

.detail-content {
  margin-top: 20px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #333;
  border-bottom: 2px solid #409EFF;
  padding-bottom: 8px;
}

/* 概览部分样式 */
.overview-section {
  margin-bottom: 24px;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.overview-item {
  background: #f9f9f9;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #eaeaea;
}

.overview-label {
  font-size: 14px;
  color: #606266;
  margin-bottom: 8px;
}

.overview-value {
  font-size: 18px;
  font-weight: 500;
  color: #303133;
}

.overview-value.highlight {
  color: #67C23A;
  font-weight: 600;
}

/* 合同部分样式 */
.contract-section {
  margin-top: 24px;
}

.contract-content {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
}

.contract-item {
  display: flex;
  align-items: center;
  gap: 20px;
}

.contract-label {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
  min-width: 100px;
}

.empty-state {
  margin: 50px 0;
}

/* 响应式样式 */
@media (max-width: 768px) {
  .project-detail-container {
    padding: 10px;
  }
  
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .header-actions {
    width: 100%;
    flex-direction: column;
  }
  
  .overview-grid {
    grid-template-columns: 1fr;
  }
  
  .contract-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>