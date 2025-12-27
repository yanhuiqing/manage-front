<template>
  <div class="user-list-container">
    <!-- 搜索栏 + 新增按钮 -->
    <div class="header-bar">
      <el-button type="primary" @click="handleAddUser">新增用户</el-button>
    </div>

    <!-- 用户表格 -->
    <el-table
      :data="userList"
      border
      stripe
      style="width: 100%; margin-top: 16px"
      v-loading="loading"
    >
      <el-table-column prop="username" label="用户名" min-width="120" />
      <el-table-column prop="realName" label="真实姓名" min-width="120" />
      <el-table-column prop="employeeId" label="工号" min-width="100" />
      <el-table-column prop="role" label="角色" min-width="100" />
      <el-table-column prop="status" label="状态" min-width="100">
        <template #default="scope">
          <el-tag :type="scope.row.status === 'active' ? 'success' : 'danger'">
            {{ scope.row.status === 'active' ? '启用' : scope.row.status === 'inactive' ? '禁用' : '冻结' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createAt" label="创建时间" min-width="180" />
      <el-table-column label="操作" min-width="180" fixed="right">
        <template #default="scope">
          <!-- 第32-34行左右 -->
          <el-button type="link" @click="handleViewDetail(scope.row)">查看</el-button>
          <el-button type="link" @click="handleEditUser(scope.row)">编辑</el-button>
          <el-button type="link" link="danger" @click="handleDeleteUser(scope.row._id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/编辑用户弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑用户' : '新增用户'"
      width="600px"
      @close="handleDialogClose"
    >
      <UserForm :form-data="formData" :is-edit="isEdit" ref="userFormRef" />
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitForm">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useRouter } from 'vue-router';
import UserForm from './components/UserForm.vue';
import { getUserList, createUser, deleteUser, updateUser } from '../../../api/userApi';

const router = useRouter();
const loading = ref(false);
const userList = ref([]);
const dialogVisible = ref(false);
const isEdit = ref(false);
const formData = ref({});
const userFormRef = ref(null);

// 获取用户列表
const getList = async () => {
  loading.value = true;
  try {
    const res = await getUserList();
    userList.value = res.data;
  } catch (err) {
    console.error('获取用户列表失败：', err);
  } finally {
    loading.value = false;
  }
};

// 新增用户
const handleAddUser = () => {
  isEdit.value = false;
  formData.value = {
    username: '',
    password: '',
    realName: '',
    employeeId: '',
    role: 'user',
    status: 'active'
  };
  dialogVisible.value = true;
};

// 编辑用户
const handleEditUser = (row) => {
  isEdit.value = true;
  formData.value = { ...row };
  delete formData.value.password; // 编辑时不回显密码
  dialogVisible.value = true;
};

// 删除用户
const handleDeleteUser = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除该用户吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    });
    await deleteUser(id);
    ElMessage.success('删除用户成功');
    getList(); // 重新获取列表
  } catch (err) {
    ElMessage.info('已取消删除');
    console.error('删除用户失败：', err);
  }
};

// 查看用户详情
const handleViewDetail = (row) => {
  router.push({ name: 'UserDetail', params: { id: row._id } });
};

// 提交表单（新增/编辑）
const handleSubmitForm = async () => {
  // 校验表单
  const valid = await userFormRef.value.validateForm();
  if (!valid) return;

  try {
    if (isEdit.value) {
      // 编辑用户
      await updateUser(formData.value._id, formData.value);
      ElMessage.success('编辑用户成功');
    } else {
      // 新增用户
      await createUser(formData.value);
      ElMessage.success('新增用户成功');
    }
    dialogVisible.value = false;
    getList(); // 重新获取列表
  } catch (err) {
    console.error('提交用户表单失败：', err);
  }
};

// 关闭弹窗重置表单
const handleDialogClose = () => {
  userFormRef.value.resetForm();
};

// 页面挂载时获取列表
onMounted(() => {
  getList();
});
</script>

<style scoped>
.user-list-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 120px);
}

.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>