<template>
  <div class="user-detail-container">
    <!-- 页面头部 -->
    <div class="header-bar">
      <h2 class="page-title">用户详情</h2>
      <el-button type="primary" @click="handleBack">返回列表</el-button>
    </div>

    <!-- 用户详情卡片 -->
    <el-card class="user-detail-card" shadow="hover" v-if="userInfo">
      <!-- 基本信息区域 -->
      <div class="detail-section">
        <h3 class="section-title">基本信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">用户ID：</span>
            <span class="info-value">{{ userInfo._id }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">用户名：</span>
            <span class="info-value">{{ userInfo.username }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">真实姓名：</span>
            <span class="info-value">{{ userInfo.realName }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">工号：</span>
            <span class="info-value">{{ userInfo.employeeId }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">用户角色：</span>
            <span class="info-value">
              <el-tag :type="getRoleType(userInfo.role)">
                {{ getRoleLabel(userInfo.role) }}
              </el-tag>
            </span>
          </div>
          <div class="info-item">
            <span class="info-label">用户状态：</span>
            <span class="info-value">
              <el-tag :type="getStatusType(userInfo.status)">
                {{ getStatusLabel(userInfo.status) }}
              </el-tag>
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
            <span class="info-value">{{ userInfo.createAt }}</span>
          </div>
          <div class="info-item" v-if="userInfo.updateAt">
            <span class="info-label">更新时间：</span>
            <span class="info-value">{{ userInfo.updateAt }}</span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 加载中状态 -->
    <div class="loading-container" v-else>
      <el-empty description="加载用户详情中..." />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { getUserDetail } from '../../../api/userApi';

// 路由相关
const route = useRoute();
const router = useRouter();

// 响应式数据
const userInfo = ref(null);
const loading = ref(true);

// 根据角色获取标签类型
const getRoleType = (role) => {
  switch (role) {
    case 'admin':
      return 'danger';
    case 'manager':
      return 'warning';
    case 'user':
      return 'success';
    default:
      return 'info';
  }
};

// 根据角色获取标签文本
const getRoleLabel = (role) => {
  switch (role) {
    case 'admin':
      return '管理员';
    case 'manager':
      return '普通管理员';
    case 'user':
      return '普通用户';
    default:
      return '未知角色';
  }
};

// 根据状态获取标签类型
const getStatusType = (status) => {
  switch (status) {
    case 'active':
      return 'success';
    case 'inactive':
      return 'warning';
    case 'suspended':
      return 'danger';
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
    case 'suspended':
      return '冻结';
    default:
      return '未知状态';
  }
};

// 获取用户详情
const fetchUserDetail = async () => {
  try {
    loading.value = true;
    const id = route.params.id;
    const res = await getUserDetail(id);
    userInfo.value = res.data;
  } catch (err) {
    console.error('获取用户详情失败：', err);
    ElMessage.error('获取用户详情失败');
  } finally {
    loading.value = false;
  }
};

// 返回用户列表
const handleBack = () => {
  router.push({ name: 'UserList' });
};

// 页面挂载时获取用户详情
onMounted(() => {
  fetchUserDetail();
});
</script>

<style scoped>
.user-detail-container {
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

.user-detail-card {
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