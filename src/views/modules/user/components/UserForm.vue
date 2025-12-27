<template>
  <el-form :model="formData" :rules="formRules" ref="formRef" label-width="100px">
    <!-- 用户名：el-input 自闭合 -->
    <el-form-item label="用户名" prop="username">
      <el-input
        v-model="formData.username"
        placeholder="请输入用户名（3-30个字符）"
        :disabled="isEdit" 
      />
    </el-form-item>

    <!-- 密码：el-input 自闭合 -->
    <el-form-item
      label="密码"
      prop="password"
      :rules="isEdit ? [] : formRules.password"
    >
      <el-input
        v-model="formData.password"
        type="password"
        placeholder="请输入密码（至少6个字符）"
      />
    </el-form-item>

    <!-- 真实姓名：el-input 自闭合 -->
    <el-form-item label="真实姓名" prop="realName">
      <el-input
        v-model="formData.realName"
        placeholder="请输入真实姓名（2-30个字符）"
      />
    </el-form-item>

    <!-- 工号：el-input 自闭合 -->
    <el-form-item label="工号" prop="employeeId">
      <el-input
        v-model="formData.employeeId"
        placeholder="请输入工号（唯一）"
      />
    </el-form-item>

    <!-- 角色：el-select + el-option 均正确闭合 -->
    <el-form-item label="用户角色" prop="role">
      <el-select v-model="formData.role" placeholder="请选择用户角色">
        <el-option label="管理员" value="admin" />
        <el-option label="普通管理员" value="manager" />
        <el-option label="普通用户" value="user" />
      </el-select>
    </el-form-item>

    <!-- 状态：el-select + el-option 均正确闭合 -->
    <el-form-item label="用户状态" prop="status">
      <el-select v-model="formData.status" placeholder="请选择用户状态">
        <el-option label="启用" value="active" />
        <el-option label="禁用" value="inactive" />
        <el-option label="冻结" value="suspended" />
      </el-select>
    </el-form-item>
  </el-form> <!-- el-form 成对闭合 -->
</template>

<script setup>
import { ref, defineProps, defineExpose } from 'vue';

// 接收父组件传递的参数
const props = defineProps({
  // 表单数据
  formData: {
    type: Object,
    required: true,
    default: () => ({})
  },
  // 是否为编辑状态
  isEdit: {
    type: Boolean,
    required: false,
    default: false
  }
});

// 表单引用
const formRef = ref(null);

// 表单校验规则
const formRules = ref({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 30, message: '用户名长度在3-30个字符之间', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度至少6个字符', trigger: 'blur' }
  ],
  realName: [
    { required: true, message: '请输入真实姓名', trigger: 'blur' },
    { min: 2, max: 30, message: '真实姓名长度在2-30个字符之间', trigger: 'blur' }
  ],
  employeeId: [
    { required: false, message: '请输入工号', trigger: 'blur' }
  ],
  role: [
    { required: true, message: '请选择用户角色', trigger: 'change' }
  ],
  status: [
    { required: true, message: '请选择用户状态', trigger: 'change' }
  ]
});

// 表单校验方法（暴露给父组件调用）
const validateForm = async () => {
  return await formRef.value.validate();
};

// 表单重置方法（暴露给父组件调用）
const resetForm = () => {
  formRef.value.resetFields();
};

// 暴露方法给父组件
defineExpose({
  validateForm,
  resetForm
});
</script>

<style scoped>
/* 可选：添加表单间距样式 */
.el-form {
  margin-top: 10px;
}

.el-form-item {
  margin-bottom: 20px;
}
</style>