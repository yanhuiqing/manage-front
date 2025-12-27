<template>
  <div class="iso-form-detail-container">
    <el-card shadow="never">
      <div slot="header" class="card-header">
        <span>ISO表单详情</span>
        <el-button type="primary" @click="handleBack">返回列表</el-button>
      </div>
      
      <el-loading v-loading="loading">
        <div class="detail-content">
          <!-- 基础信息 -->
          <el-descriptions title="基础信息" border column="2" :column="1">
            <el-descriptions-item label="表单名称">{{ isoFormDetail.name }}</el-descriptions-item>
            <el-descriptions-item label="表单类型">
              <el-tag :type="getTypeTagType(isoFormDetail.type)">
                {{ getTypeLabel(isoFormDetail.type) }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="表单版本">{{ isoFormDetail.version }}</el-descriptions-item>
            <el-descriptions-item label="上传人">{{ isoFormDetail.uploader }}</el-descriptions-item>
            <el-descriptions-item label="生效日期">{{ isoFormDetail.effectiveDate }}</el-descriptions-item>
            <el-descriptions-item label="失效日期">{{ isoFormDetail.expiryDate }}</el-descriptions-item>
            <el-descriptions-item label="创建时间">{{ isoFormDetail.createAt }}</el-descriptions-item>
            <el-descriptions-item label="更新时间">{{ isoFormDetail.updateAt }}</el-descriptions-item>
          </el-descriptions>
          
          <!-- 审核信息 -->
          <el-descriptions title="审核信息" border column="2" :column="1" style="margin-top: 16px">
            <el-descriptions-item label="审核状态">
              <el-tag :type="getApprovalStatusTagType(isoFormDetail.approvalStatus)">
                {{ getApprovalStatusLabel(isoFormDetail.approvalStatus) }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="审核人">{{ isoFormDetail.approver || '-' }}</el-descriptions-item>
            <el-descriptions-item label="审核日期">{{ isoFormDetail.approvalDate || '-' }}</el-descriptions-item>
            <el-descriptions-item label="审核备注">{{ isoFormDetail.approvalRemark || '-' }}</el-descriptions-item>
          </el-descriptions>
          
          <!-- 文件信息 -->
          <el-descriptions title="文件信息" border column="2" :column="1" style="margin-top: 16px">
            <el-descriptions-item label="原始文件名">{{ isoFormDetail.originalName }}</el-descriptions-item>
            <el-descriptions-item label="文件大小">{{ formatFileSize(isoFormDetail.fileSize) }}</el-descriptions-item>
            <el-descriptions-item label="上传时间">{{ isoFormDetail.uploadTime }}</el-descriptions-item>
            <el-descriptions-item label="操作">
              <el-button 
                type="primary" 
                @click="handleDownloadISOForm"
                :disabled="isoFormDetail.approvalStatus !== 'approved'"
              >
                <el-icon><Download /></el-icon> 下载文件
              </el-button>
            </el-descriptions-item>
          </el-descriptions>
        </div>
      </el-loading>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage, ElNotification } from 'element-plus';
import { useRouter, useRoute } from 'vue-router';
import { Download } from '@element-plus/icons-vue';
import { getISOFormDetail, downloadISOForm } from '../../../api/isoFormApi';
import { formatFileSize } from '../../../utils/format';

const router = useRouter();
const route = useRoute();
const loading = ref(true);
const isoFormDetail = ref({});

// 获取ISO表单详情
const fetchISOFormDetail = async () => {
  try {
    loading.value = true;
    const id = route.params.id;
    const res = await getISOFormDetail(id);
    isoFormDetail.value = res.data || res;
  } catch (err) {
    console.error('获取ISO表单详情失败：', err);
    ElMessage.error('获取ISO表单详情失败');
  } finally {
    loading.value = false;
  }
};

// 返回列表
const handleBack = () => {
  router.push({ name: 'ISOFormList' });
};

// 下载ISO表单
const handleDownloadISOForm = async () => {
  try {
    const response = await downloadISOForm(isoFormDetail.value._id);
    
    // 定义Content-Type到扩展名的映射
    const contentTypeToExtension = {
      'application/pdf': '.pdf',
      'application/msword': '.doc',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
      'application/vnd.ms-excel': '.xls',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx'
    };
    
    // 获取Content-Type
    const contentType = response.headers['content-type'] || 'application/octet-stream';
    
    // 从原始文件名获取扩展名
    let fileExtension = '.pdf'; // 默认扩展名
    
    // 优先从isoFormDetail.originalName获取扩展名
    if (isoFormDetail.value.originalName) {
      const extMatch = isoFormDetail.value.originalName.match(/\.[^.]+$/);
      if (extMatch && extMatch[0]) {
        fileExtension = extMatch[0];
      }
    } else {
      // 从Content-Disposition头获取文件名和扩展名
      const contentDisposition = response.headers['content-disposition'];
      if (contentDisposition) {
        const fileNameMatch = contentDisposition.match(/filename=([^;]+)/i);
        if (fileNameMatch && fileNameMatch[1]) {
          const originalFileName = decodeURIComponent(fileNameMatch[1].replace(/"/g, ''));
          const extMatch = originalFileName.match(/\.[^.]+$/);
          if (extMatch && extMatch[0]) {
            fileExtension = extMatch[0];
          }
        }
      } else {
        // 从Content-Type获取扩展名
        if (contentTypeToExtension[contentType]) {
          fileExtension = contentTypeToExtension[contentType];
        }
      }
    }
    
    // 使用"表单名称+扩展名"作为下载文件名
    const fileName = `${isoFormDetail.value.name}${fileExtension}`;
    
    // 创建Blob对象
    const blob = new Blob([response.data], {
      type: contentType
    });
    
    // 创建下载链接并触发下载
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    
    // 清理资源
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 100);
    
    ElNotification.success({
      title: '下载成功',
      message: 'ISO表单文件已开始下载',
      duration: 3000
    });
  } catch (err) {
    console.error('下载ISO表单失败：', err);
    ElMessage.error('下载ISO表单失败');
  }
};

// 获取表单类型标签类型
const getTypeTagType = (type) => {
  const typeMap = {
    projectInitiation: 'primary',
    projectPlanning: 'success',
    projectImplementation: 'warning',
    projectPublication: 'info',
    projectClosure: 'danger'
  };
  return typeMap[type] || 'info';
};

// 获取表单类型标签文本
const getTypeLabel = (type) => {
  const typeMap = {
    projectInitiation: '项目启动',
    projectPlanning: '项目策划',
    projectImplementation: '项目实施',
    projectPublication: '项目出版',
    projectClosure: '项目收尾'
  };
  return typeMap[type] || type;
};

// 获取审核状态标签类型
const getApprovalStatusTagType = (status) => {
  const statusMap = {
    pending: 'info',
    approved: 'success',
    rejected: 'danger'
  };
  return statusMap[status] || 'info';
};

// 获取审核状态标签文本
const getApprovalStatusLabel = (status) => {
  const statusMap = {
    pending: '待审批',
    approved: '已通过',
    rejected: '已拒绝'
  };
  return statusMap[status] || status;
};

// 组件挂载时获取详情
onMounted(() => {
  fetchISOFormDetail();
});
</script>

<style scoped>
.iso-form-detail-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 120px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.detail-content {
  margin-top: 20px;
}
</style>