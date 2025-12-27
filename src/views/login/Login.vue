<template>
  <!-- 关键：ref 正确绑定到 el-form 上，确保 loginFormRef 能获取到表单实例 -->
  <div class="login-container">
    <div class="login-card">
      <div class="login-title">后台管理系统登录</div>
      <el-form
        :model="loginForm"
        :rules="loginRules"
        ref="loginFormRef" 
        label-width="80px"
      >
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            clearable
          />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            clearable
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            class="login-btn"
            @click="handleLogin"
            :loading="loading"
          >
            登录
          </el-button>
        </el-form-item>
      </el-form> <!-- el-form 正确闭合 -->
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';
import { setToken, setUserInfo } from '../../utils/auth';
import { userLogin } from '../../api/userApi'; // 导入登录API

const router = useRouter();
const loading = ref(false);
const loginFormRef = ref(null);

const loginForm = ref({
  username: '',
  password: ''
});

const loginRules = ref({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
});

// 修改后的登录处理函数
const handleLogin = async () => {
  if (!loginFormRef.value) {
    ElMessage.error('表单组件未初始化，请刷新页面重试');
    return;
  }

  try {
    await loginFormRef.value.validate();
  } catch (error) {
    ElMessage.error('请完善必填项后再登录');
    return;
  }

  loading.value = true;
  try {
    // 使用真实的后台登录接口
    const res = await userLogin(loginForm.value);
    
    if (res.code === 200) {
      // 保存认证信息
      setToken(res.data.token);
      setUserInfo(res.data.userInfo);
      ElMessage.success('登录成功，即将跳转至后台首页');

      // 页面跳转
      setTimeout(() => {
        router.push('/dashboard');
      }, 800);
    } else {
      ElMessage.error(res.msg || '登录失败');
    }
  } catch (error) {
    console.error('登录接口请求失败：', error);
    ElMessage.error('用户名或密码错误，请重试');
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  console.log('Login 组件挂载成功，表单 ref 初始化状态：', loginFormRef.value);
});
</script>

<style scoped>
/* 样式完整，无语法错误，确保组件正常渲染 */
.login-container {
  width: 100vw;
  height: 100vh;
  background-color: #f5f7fa;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.login-card {
  width: 420px;
  padding: 36px;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  box-sizing: border-box;
}

.login-title {
  font-size: 22px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  margin-bottom: 24px;
}

.login-btn {
  width: 100%;
  height: 44px;
  font-size: 16px;
  background-color: #409eff;
  border: none;
}

/* 优化表单项间距，提升渲染效果 */
.el-form-item {
  margin-bottom: 20px;
}

.el-input {
  height: 42px;
}
</style>