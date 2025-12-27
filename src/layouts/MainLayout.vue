<template>
  <div class="main-layout">
    <!-- 侧边栏 -->
    <aside class="sidebar">
      <div class="logo">
        <h1>后台管理系统</h1>
      </div>
      <el-menu
        default-active="/dashboard" 
        router
        text-color="#333"
        active-text-color="#409EFF"
        background-color="#f5f7fa"
        width="100%"
      >
        <!-- 新增：首页菜单项（放在最前面） -->
        <el-menu-item index="/dashboard">
          <el-icon><House /></el-icon>
          <template #title>后台首页</template>
        </el-menu-item>

        <!-- 用户管理菜单 -->
        <el-menu-item index="/user/list">
          <el-icon><User /></el-icon>
          <template #title>用户管理</template>
        </el-menu-item>

        <!-- 证书管理菜单 -->
        <el-menu-item index="/certificate/list">
          <el-icon><Document /></el-icon>
          <template #title>证书管理</template>
        </el-menu-item>

        <!-- 项目管理菜单（预留） -->
        <el-menu-item index="/project/list">
          <el-icon><Folder /></el-icon>
          <template #title>项目管理</template>
        </el-menu-item>

        <!-- 新增：员工管理菜单 -->
        <el-menu-item index="/employee/list">
          <el-icon><User /></el-icon>
          <template #title>员工管理</template>
        </el-menu-item>

        <!-- 新增：规范管理菜单 -->
        <el-menu-item index="/specification/list">
          <el-icon><Document /></el-icon>
          <template #title>规范管理</template>
        </el-menu-item>

        <!-- 新增：ISO表单管理菜单 -->
        <el-menu-item index="/isoForm/list">
          <el-icon><Document /></el-icon>
          <template #title>ISO表单管理</template>
        </el-menu-item>
      </el-menu>
    </aside>

    <!-- 主内容区 -->
    <main class="main-content">
      <!-- 头部 -->
      <header class="header">
        <div class="header-left">
          <el-button type="text" @click="toggleSidebar" class="sidebar-toggle">
            <el-icon><Menu /></el-icon>
          </el-button>
        </div>
        <div class="header-right">
          <el-dropdown>
            <span class="user-info">
              <el-icon><User /></el-icon>
              <span>{{ userInfo?.username || '未登录' }}</span>
              <el-icon class="el-icon--right"><ArrowDown /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>

      <!-- 内容区域 -->
      <div class="content">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { House, User, Document, Folder, Menu, ArrowDown } from '@element-plus/icons-vue';
import { useUserStore } from '../store/userStore';

// 路由相关
const router = useRouter();

// 用户状态管理
const userStore = useUserStore();

// 侧边栏折叠状态
const sidebarCollapsed = ref(false);

// 用户信息
const userInfo = computed(() => userStore.userInfo);

// 切换侧边栏折叠状态
const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value;
};

// 退出登录
const handleLogout = () => {
  userStore.clearUserInfo();
  ElMessage.success('退出登录成功');
  router.push('/login');
};
</script>

<style scoped>
.main-layout {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

/* 侧边栏样式 */
.sidebar {
  width: 200px;
  background-color: #f5f7fa;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
  transition: width 0.3s;
}

.sidebar.collapsed {
  width: 64px;
}

.logo {
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid #e4e7ed;
}

.logo h1 {
  margin: 0;
  font-size: 18px;
  color: #409eff;
}

/* 主内容区样式 */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 头部样式 */
.header {
  height: 60px;
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.header-left {
  display: flex;
  align-items: center;
}

.sidebar-toggle {
  margin-right: 20px;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.user-info .el-icon {
  margin-right: 5px;
}

/* 内容区域样式 */
.content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #f5f7fa;
}
</style>