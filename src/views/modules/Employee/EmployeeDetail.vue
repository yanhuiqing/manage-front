<template>
  <div class="employee-detail-container">
    <!-- 页面头部 -->
    <div class="header-bar">
      <h2 class="page-title">员工详情</h2>
      <el-button type="primary" @click="handleBack">返回列表</el-button>
    </div>

    <!-- 员工详情卡片 -->
    <el-card class="employee-detail-card" shadow="hover" v-if="employeeInfo">
      <!-- 基本信息区域 -->
      <div class="detail-section">
        <h3 class="section-title">基本信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">员工ID：</span>
            <span class="info-value">{{ employeeInfo._id }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">姓名：</span>
            <span class="info-value">{{ employeeInfo.name }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">工号：</span>
            <span class="info-value">{{ employeeInfo.employeeId }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">部门：</span>
            <span class="info-value">{{ employeeInfo.department }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">职位：</span>
            <span class="info-value">{{ employeeInfo.position }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">邮箱：</span>
            <span class="info-value">{{ employeeInfo.email }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">电话：</span>
            <span class="info-value">{{ employeeInfo.phone }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">状态：</span>
            <span class="info-value">
              <el-tag :type="getStatusType(employeeInfo.status)">
                {{ getStatusLabel(employeeInfo.status) }}
              </el-tag>
            </span>
          </div>
        </div>
      </div>

      <!-- 证书信息区域 -->
      <div class="detail-section" v-if="employeeInfo.certificate">
        <h3 class="section-title">证书信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">证书名称：</span>
            <span class="info-value">{{ employeeInfo.certificate.name }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">证书类型：</span>
            <span class="info-value">{{ employeeInfo.certificate.type }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">上传时间：</span>
            <span class="info-value">{{ employeeInfo.certificate.uploadDate }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">证书操作：</span>
            <span class="info-value">
              <el-button type="primary" size="small" @click="handleDownloadCertificate">
                <el-icon><Download /></el-icon> 下载证书
              </el-button>
            </span>
          </div>
        </div>
      </div>

      <!-- 时间信息区域 -->
      <div class="detail-section">
        <h3 class="section-title">时间信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">创建时间：</span>
            <span class="info-value">{{ employeeInfo.createAt }}</span>
          </div>
          <div class="info-item" v-if="employeeInfo.updateAt">
            <span class="info-label">更新时间：</span>
            <span class="info-value">{{ employeeInfo.updateAt }}</span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 加载中状态 -->
    <div class="loading-container" v-else>
      <el-empty description="加载员工详情中..." />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage, ElNotification } from 'element-plus';
import { Download } from '@element-plus/icons-vue';
import { getEmployeeDetail, downloadCertificate } from '../../../api/employeeApi';

// 路由相关
const route = useRoute();
const router = useRouter();

// 响应式数据
const employeeInfo = ref(null);
const loading = ref(true);

// 根据状态获取标签类型
const getStatusType = (status) => {
  switch (status) {
    case 'active':
      return 'success';
    case 'inactive':
      return 'warning';
    default:
      return 'info';
  }
};

// 根据状态获取标签文本
const getStatusLabel = (status) => {
  switch (status) {
    case 'active':
      return '启用';
    case 'inactive':
      return '禁用';
    default:
      return '未知状态';
  }
};

// 获取员工详情
const fetchEmployeeDetail = async () => {
  try {
    loading.value = true;
    const id = route.params.id;
    const res = await getEmployeeDetail(id);
    employeeInfo.value = res.data;
  } catch (err) {
    console.error('获取员工详情失败：', err);
    ElMessage.error('获取员工详情失败');
  } finally {
    loading.value = false;
  }
};

// 下载员工证书
const handleDownloadCertificate = async () => {
  try {
    const id = route.params.id;
    const response = await downloadCertificate(id);
    
    // 创建下载链接
    const blob = new Blob([response.data]);
    const url = window.URL.createObjectURL(blob);
    
    // 创建a标签并触发下载
    const link = document.createElement('a');
    link.href = url;
    link.download = `employee_${employeeInfo.value.employeeId}_certificate.pdf`;
    document.body.appendChild(link);
    link.click();
    
    // 清理
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    ElNotification.success({
      title: '下载成功',
      message: '证书文件已开始下载',
      duration: 3000
    });
  } catch (err) {
    console.error('下载证书失败：', err);
    ElMessage.error('下载证书失败');
  }
};

// 返回员工列表
const handleBack = () => {
  router.push({ name: 'EmployeeList' });
};

// 页面挂载时获取员工详情
onMounted(() => {
  fetchEmployeeDetail();
});
</script>

<style scoped>
.employee-detail-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 120px);
}

.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-title {
  margin: 0;
  font-size: 20px;
  font-weight: bold;
  color: #333;
}

.employee-detail-card {
  margin-bottom: 20px;
}

.detail-section {
  margin-bottom: 24px;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.section-title {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: bold;
  color: #606266;
  border-left: 3px solid #409eff;
  padding-left: 10px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.info-item {
  display: flex;
  align-items: center;
  padding: 8px 0;
}

.info-label {
  width: 100px;
  font-weight: 500;
  color: #606266;
}

.info-value {
  flex: 1;
  color: #303133;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
}
</style>