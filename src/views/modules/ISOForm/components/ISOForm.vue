<template>
  <el-form ref="formRef" :model="formData" :rules="rules" label-width="120px">
    <!-- 基础信息 -->
    <el-card shadow="never" title="基础信息">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="表单名称" prop="name">
            <el-input
              v-model="formData.name"
              placeholder="请输入表单名称"
              maxlength="100"
              show-word-limit
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="表单类型" prop="type">
            <el-select
              v-model="formData.type"
              placeholder="请选择表单类型"
              style="width: 100%"
            >
              <el-option label="项目启动" value="projectInitiation"></el-option>
              <el-option label="项目策划" value="projectPlanning"></el-option>
              <el-option label="项目实施" value="projectImplementation"></el-option>
              <el-option label="项目出版" value="projectPublication"></el-option>
              <el-option label="项目收尾" value="projectClosure"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="版本号" prop="version">
            <el-input
              v-model="formData.version"
              placeholder="请输入版本号"
              maxlength="20"
              show-word-limit
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="生效日期" prop="effectiveDate">
            <el-date-picker
              v-model="formData.effectiveDate"
              type="date"
              placeholder="选择生效日期"
              style="width: 100%"
            ></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="失效日期" prop="expiryDate">
            <el-date-picker
              v-model="formData.expiryDate"
              type="date"
              placeholder="选择失效日期"
              style="width: 100%"
            ></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
    </el-card>

    <!-- 文件上传 -->
    <el-card shadow="never" title="文件上传" style="margin-top: 20px">
      <el-form-item label="ISO表单" prop="isoFile">
        <el-upload
          v-model:file-list="fileList"
          :auto-upload="false"
          :on-change="handleFileChange"
          accept=".pdf,.doc,.docx,.xls,.xlsx"
          :show-file-list="false"
        >
          <el-button type="primary">点击上传</el-button>
          <template #tip>
            <div class="el-upload__tip">
            </div>
          </template>
        </el-upload>
        <div v-if="formData.isoFile" style="margin-top: 10px">
          <el-tag type="success">{{ formData.isoFile.name }}</el-tag>
        </div>
      </el-form-item>
    </el-card>
  </el-form>
</template>

<script setup>
import { ref, watch } from 'vue';
import { ElMessage } from 'element-plus';
import { getUserInfo } from '../../../../utils/auth';

// 表单引用
const formRef = ref(null);

// 表单数据
const formData = ref({
  name: '',
  type: 'projectInitiation',
  version: '',
  effectiveDate: '',
  expiryDate: '',
  uploader: '',
  isoFile: null
});

// 定义props
const props = defineProps({
  // 表单数据，用于编辑
  initialFormData: {
    type: Object,
    default: () => ({})
  },
  // 是否为编辑模式
  isEdit: {
    type: Boolean,
    default: false
  }
});

// 文件列表
const fileList = ref([]);

// 表单验证规则
const rules = {
  name: [
    { required: true, message: '请输入表单名称', trigger: 'blur' },
    { min: 2, max: 100, message: '表单名称长度在 2 到 100 个字符', trigger: 'blur' }
  ],
  type: [
    { required: true, message: '请选择表单类型', trigger: 'change' },
    {
      type: String,
      message: '表单类型只能是：项目启动/项目策划/项目实施/项目出版/项目收尾',
      trigger: 'change'
    }
  ],
  version: [
    { required: true, message: '请输入版本号', trigger: 'blur' }
  ],
  effectiveDate: [
    { required: true, message: '请选择生效日期', trigger: 'change' }
  ],
  expiryDate: [
    { required: true, message: '请选择失效日期', trigger: 'change' }
  ],
  isoFile: [
    { required: !props.isEdit, message: '请上传ISO表单', trigger: 'change' }
  ]
};

// 监听初始表单数据变化（用于编辑模式）
watch(
  () => props.initialFormData,
  (newVal) => {
    if (newVal && Object.keys(newVal).length > 0) {
      formData.value = { ...newVal };
      // 如果有文件信息，显示文件名
      if (newVal.isoFile) {
        fileList.value = [newVal.isoFile];
      }
    }
  },
  { immediate: true, deep: true }
);

// 处理文件选择
const handleFileChange = (file, fileList) => {
  // 检查文件大小（10MB）
  if (file.size > 10 * 1024 * 1024) {
    ElMessage.error('文件大小不能超过 10MB');
    return;
  }

  // 检查文件类型
  const validTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ];
  
  if (!validTypes.includes(file.raw.type)) {
    ElMessage.error('文件类型不正确，请上传 PDF, DOC, DOCX, XLS, XLSX 格式的文件');
    return;
  }

  // 设置表单数据中的文件
  formData.value.isoFile = file.raw;
  
  // 自动设置表单名称为文件名（去掉扩展名）
  const fileName = file.raw.name;
  // 去掉扩展名，处理没有扩展名的文件
  const dotIndex = fileName.lastIndexOf('.');
  const nameWithoutExtension = dotIndex > 0 ? fileName.substring(0, dotIndex) : fileName;
  formData.value.name = nameWithoutExtension;
};

// 表单验证
const validateForm = async () => {
  try {
    await formRef.value.validate();
    
    // 设置上传者信息（使用真实姓名）
    const userInfo = getUserInfo();
    if (userInfo) {
      // 优先使用realName或name字段作为真实姓名，如果都不存在再使用username
      formData.value.uploader = userInfo.realName || userInfo.name || userInfo.username;
    }
    
    return formData.value;
  } catch (error) {
    return null;
  }
};

// 重置表单
const resetForm = () => {
  formRef.value.resetFields();
  formData.value = {
    name: '',
    type: 'projectInitiation',
    version: '',
    effectiveDate: '',
    expiryDate: '',
    uploader: '',
    isoFile: null
  };
  fileList.value = [];
};

// 暴露方法给父组件
defineExpose({
  validateForm,
  resetForm
});
</script>

<style scoped>
/* 表单样式 */
.el-form-item__label {
  font-weight: 500;
}

/* 上传按钮样式 */
:deep(.el-upload__tip) {
  color: #999;
  font-size: 12px;
  margin-top: 5px;
}
</style>