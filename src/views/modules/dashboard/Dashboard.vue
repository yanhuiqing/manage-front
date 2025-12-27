<template>
  <div class="dashboard-container">
    <!-- 标题+退出按钮容器（这是退出按钮的核心布局，必须存在） -->
    <div class="title-bar">
      <div class="dashboard-title">欢迎进入后台管理系统</div>
      <!-- 退出登录按钮（必须存在） -->
      <el-button
        type="danger"
        @click="handleLogout"
        size="default"
        class="logout-btn"
      >
        退出登录
      </el-button>
    </div>

    <!-- 原有卡片内容（不变） -->
    <div class="dashboard-card-list">
      <div
        class="dashboard-card"
        v-for="card in dashboardCards"
        :key="card.path"
        @click="handleJump(card.path)"
      >
        <div class="card-icon" :class="card.iconClass">
          <el-icon><component :is="card.icon" /></el-icon>
        </div>
        <div class="card-content">
          <div class="card-title">{{ card.title }}</div>
          <div class="card-desc">{{ card.desc }}</div>
        </div>
        <div class="card-arrow">
          <el-icon><ArrowRight /></el-icon>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { User, Document, Folder, ArrowRight } from '@element-plus/icons-vue';
import { ref, computed } from 'vue';
import { useUserStore } from '@/store/userStore';
import { getUserInfo } from '@/utils/auth'; // 确保路径正确

const router = useRouter();
const userStore = useUserStore();

// 获取当前用户信息
const currentUser = computed(() => {
  try {
    const userInfo = getUserInfo();
    return userInfo ? userInfo.realName || userInfo.username : '';
  } catch (e) {
    return '';
  }
});

// 卡片配置
const dashboardCards = ref([
  {
    path: '/user/list',
    title: '用户管理',
    desc: '管理系统用户的新增、编辑、删除及状态控制',
    icon: User,
    iconClass: 'user-icon'
  },
  {
    path: '/certificate/list',
    title: '证书管理',
    desc: '管理设备证书的上传、编辑、续期及删除操作',
    icon: Document,
    iconClass: 'cert-icon'
  },
  {
    path: '/employee/list',
    title: '员工管理',
    desc: '管理员工信息的新增、编辑、删除及状态控制',
    icon: User,
    iconClass: 'employee-icon'
  },
  {
    path: '/project/list',
    title: '项目管理',
    desc: '管理项目信息的新增、编辑、查询及状态跟踪',
    icon: Folder,
    iconClass: 'project-icon'
  },
  {
    path: '/specification/list',
    title: '规范管理',
    desc: '管理技术规范的上传、编辑、查询及删除操作',
    icon: Document,
    iconClass: 'spec-icon'
  }
]);

// 模块跳转
const handleJump = (path) => {
  try {
    const targetCard = dashboardCards.value.find(card => card.path === path);
    if (!targetCard) {
      ElMessage.warning('模块不存在');
      return;
    }
    
    router.push(path).then(() => {
      ElMessage.success(`跳转到${targetCard.title}`);
    }).catch(err => {
      console.error('跳转失败:', err);
      ElMessage.error('跳转失败，请稍后重试');
    });
  } catch (err) {
    console.error('处理跳转时出错:', err);
    ElMessage.error('操作失败，请稍后重试');
  }
};

// 退出登录
const handleLogout = () => {
  try {
    userStore.clearUserInfo();
    ElMessage.success('退出登录成功');
    router.push('/login');
  } catch (err) {
    console.error('退出登录失败:', err);
    ElMessage.error('退出登录失败，请稍后重试');
  }
};
</script>

<style scoped>
.dashboard-container {
  padding: 20px;
  background-color: #f5f7fa;
  height: 100%;
}

.title-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.dashboard-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
}

.dashboard-card-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.dashboard-card {
  background-color: #fff;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.dashboard-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.card-icon {
  width: 56px;
  height: 56px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  font-size: 28px;
}

.user-icon {
  background-color: #e6f7ff;
  color: #409eff;
}

.cert-icon {
  background-color: #f6ffed;
  color: #67c23a;
}

.employee-icon {
  background-color: #fffbe6;
  color: #e6a23c;
}

.project-icon {
  background-color: #f0f5ff;
  color: #667eea;
}

.spec-icon {
  background-color: #f9f0ff;
  color: #9254de;
}

.card-content {
  flex: 1;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.card-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
}

.card-arrow {
  margin-top: 16px;
  text-align: right;
  color: #999;
  font-size: 16px;
}

.logout-btn {
  height: 40px;
}

@media (max-width: 768px) {
  .dashboard-card-list {
    grid-template-columns: 1fr;
  }
  
  .title-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>