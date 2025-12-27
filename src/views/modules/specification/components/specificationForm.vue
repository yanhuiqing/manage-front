<template>
  <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
    <el-form-item label="规范名称" prop="name">
      <el-input v-model="form.name" placeholder="请输入规范名称" />
    </el-form-item>
    
    <el-form-item label="所属行业" prop="industry">
      <el-select v-model="form.industry" placeholder="请选择所属行业">
        <el-option label="海洋工程" value="oceanEngineering" />
        <el-option label="土木工程" value="civilEngineering" />
        <el-option label="水利工程" value="waterConservancy" />
        <el-option label="建筑工程" value="constructionEngineering" />
        <el-option label="地质工程" value="geologicalEngineering" />
      </el-select>
    </el-form-item>
    
    <el-form-item label="所属专业" prop="major">
      <el-select v-model="form.major" placeholder="请选择所属专业">
        <el-option label="测量技术" value="surveyingTechnology" />
        <el-option label="导航定位" value="navigationPositioning" />
        <el-option label="工程地质" value="engineeringGeology" />
        <el-option label="水文水资源" value="hydrologyWaterResources" />
        <el-option label="结构工程" value="structuralEngineering" />
      </el-select>
    </el-form-item>
    
    <el-form-item label="发布时间" prop="publishDate">
      <el-date-picker 
        v-model="form.publishDate" 
        type="date" 
        placeholder="选择发布时间" 
        style="width: 100%" 
        value-format="YYYY-MM-DD"
      />
    </el-form-item>
    
    <el-form-item label="有效期至" prop="expireDate">
      <el-date-picker 
        v-model="form.expireDate" 
        type="date" 
        placeholder="选择有效期至" 
        style="width: 100%" 
        value-format="YYYY-MM-DD"
      />
    </el-form-item>
    
    <el-form-item label="上传人" prop="uploader">
      <el-input v-model="form.uploader" placeholder="请输入上传人" :disabled="!isEdit" />
    </el-form-item>
    
    <el-form-item label="规范文件" prop="specFile">
      <el-upload
        ref="uploadRef"
        :auto-upload="false"
        :on-change="handleFileChange"
        :before-upload="beforeUpload"
        :file-list="fileList"
        :max-size="10 * 1024 * 1024"
        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
      >
        <el-button type="primary" :icon="Upload">选择文件</el-button>
        <template #tip>
          <div class="el-upload__tip">
            请上传PDF、Word、图片格式文件，最大10MB
          </div>
        </template>
      </el-upload>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Upload } from '@element-plus/icons-vue'
import { getUserInfo } from '@/utils/auth'

// 定义props
const props = defineProps({
  formData: {
    type: Object,
    default: () => ({})
  },
  isEdit: {
    type: Boolean,
    default: false
  }
})

// 定义emit
const emit = defineEmits(['validate'])

// 表单数据
const form = reactive({
  name: '',
  industry: '',
  major: '',
  publishDate: '',
  expireDate: '',
  uploader: '',
  specFile: null
})

// 文件列表
const fileList = ref([])

// 表单引用
const formRef = ref()
const uploadRef = ref()

// 表单验证规则
const rules = {
  name: [
    { required: true, message: '请输入规范名称', trigger: 'blur' },
    { min: 2, max: 100, message: '规范名称长度在 2 到 100 个字符', trigger: 'blur' }
  ],
  industry: [
    { required: true, message: '请选择所属行业', trigger: 'change' }
  ],
  major: [
    { required: true, message: '请选择所属专业', trigger: 'change' }
  ],
  publishDate: [
    { required: true, message: '请选择发布时间', trigger: 'change' }
  ],
  expireDate: [
    { required: true, message: '请选择有效期至', trigger: 'change' }
  ],
  uploader: [
    { required: true, message: '请输入上传人', trigger: 'blur' },
    { min: 2, max: 20, message: '上传人名称长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  specFile: [
    { required: !props.isEdit, message: '请选择规范文件', trigger: 'change' }
  ]
};

// 监听formData变化，更新表单数据
watch(() => props.formData, (newData) => {
  if (newData) {
    Object.assign(form, newData);
    
    // 如果是新增模式且uploader为空，自动设置为当前登录用户
    if (!props.isEdit && !form.uploader) {
      const userInfo = getUserInfo();
      if (userInfo) {
        form.uploader = userInfo.realName || userInfo.username || '';
      }
    }
  }
}, { immediate: true, deep: true });

// 文件上传前验证
const beforeUpload = (file) => {
  const allowedExtensions = ['.pdf', '.doc', '.docx', '.jpg', '.png', '.jpeg'];
  const fileExtension = file.name.substring(file.name.lastIndexOf('.'));
  const isAllowedType = allowedExtensions.includes(fileExtension.toLowerCase());
  const isLt10M = file.size / 1024 / 1024 < 10;

  if (!isAllowedType) {
    ElMessage.error('只支持.pdf, .doc, .docx, .jpg, .jpeg, .png格式的文件');
    return false;
  }
  if (!isLt10M) {
    ElMessage.error('文件大小不能超过10MB');
    return false;
  }
  return true;
};

// 文件选择变化处理
const handleFileChange = (file, fileList) => {
  if (fileList.length > 1) {
    // 只保留最新选择的文件
    fileList.splice(0, fileList.length - 1);
  }
  if (fileList.length > 0) {
    form.specFile = fileList[0].raw;
    
    // 自动设置规范名称为上传文件的文件名（不含扩展名）
    const fileName = fileList[0].name;
    const dotIndex = fileName.lastIndexOf('.');
    const nameWithoutExtension = dotIndex !== -1 ? fileName.substring(0, dotIndex) : fileName;
    form.name = nameWithoutExtension;
  }
};

// 验证表单
const validateForm = async () => {
  try {
    await formRef.value.validate();
    emit('validate', true, form);
    return true;
  } catch (error) {
    emit('validate', false);
    return false;
  }
};

// 重置表单
const resetForm = () => {
  formRef.value.resetFields();
  form.specFile = null;
  fileList.value = [];
  
  // 重置时如果是新增模式，重新设置上传人为当前登录用户
  if (!props.isEdit) {
    const userInfo = getUserInfo();
    if (userInfo) {
      form.uploader = userInfo.realName || userInfo.username || '';
    }
  }
};

// 暴露方法
defineExpose({
  validateForm,
  resetForm
})
</script>

<style scoped>
/* 组件样式 */
.specification-form-container {
  padding: 10px;
}
</style>