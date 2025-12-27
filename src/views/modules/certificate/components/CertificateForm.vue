<template>
  <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
    <el-form-item label="证书名称" prop="name">
      <el-input v-model="form.name" placeholder="请输入证书名称" />
    </el-form-item>
    
    <el-form-item label="仪器类别" prop="category">
      <el-select v-model="form.category" placeholder="请选择仪器类别">
       <el-option label="定位设备" value="position" />
        <el-option label="测深设备" value="depth" />
        <el-option label="声速仪" value="sound" />
        <el-option label="全站仪" value="totalStation" />
        <el-option label="水准仪" value="level" />
      </el-select>
    </el-form-item>
    
    <el-form-item label="检定年份" prop="year">
      <el-input 
        v-model.number="form.year" 
        type="number" 
        placeholder="请输入检定年份"
        min="2020" 
        max="2040"
        @blur="handleYearBlur"
      />
    </el-form-item>
    
    <el-form-item label="有效期至" prop="expireDate">
      <el-date-picker 
        v-model="form.expireDate" 
        type="date" 
        placeholder="选择有效期至" 
        style="width: 100%" 
      />
    </el-form-item>
    
    <el-form-item label="上传人" prop="uploader">
      <!-- 添加disabled属性，非编辑模式下禁止修改 -->
      <el-input v-model="form.uploader" placeholder="请输入上传人" :disabled="!isEdit" />
    </el-form-item>
    
    <el-form-item label="证书文件" prop="certFile">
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
import { ref, reactive, watch, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Upload } from '@element-plus/icons-vue'
import { getUserInfo } from '@/utils/auth' // 导入getUserInfo方法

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
  category: '',
  year: null,
  expireDate: '',
  uploader: '',
  certFile: null
})

// 文件列表
const fileList = ref([])

// 表单引用
const formRef = ref()
const uploadRef = ref()

// 年份验证器 - 移到rules对象之前定义
const validateYear = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请输入检定年份'))
  } else if (typeof value !== 'number') {
    callback(new Error('年份必须是数字类型'))
  } else if (value < 1900 || value > 2100) {
    callback(new Error('年份必须在1900-2100之间'))
  } else {
    callback()
  }
};

// 表单验证规则 - 现在可以正确引用validateYear了
const rules = {
  name: [
    { required: true, message: '请输入证书名称', trigger: 'blur' },
    { min: 2, max: 100, message: '证书名称长度在 2 到 100 个字符', trigger: 'blur' }
  ],
  category: [
    { required: true, message: '请选择仪器类别', trigger: 'change' }
  ],
  year: [
    { required: true, message: '请输入检定年份', trigger: 'blur' },
    { type: 'number', message: '年份必须是数字类型', trigger: 'blur' },
    { validator: validateYear, trigger: 'blur' }
  ],
  expireDate: [
    { required: true, message: '请选择到期日期', trigger: 'change' }
  ],
  uploader: [
    { required: true, message: '请输入上传人', trigger: 'blur' },
    { max: 50, message: '上传人不能超过50个字符', trigger: 'blur' }
  ],
  certFile: [
    { required: !props.isEdit, message: '请选择证书文件', trigger: 'change' }
  ]
};

// 监听formData变化，更新表单数据
watch(() => props.formData, (newData) => {
  if (newData) {
    Object.assign(form, newData);
    // 如果是编辑模式且有年份，确保是数字类型
    if (newData.year) {
      form.year = Number(newData.year);
    }
    
    // 新增：如果是新增模式且uploader为空，自动设置为当前登录用户
    if (!props.isEdit && !form.uploader) {
      const userInfo = getUserInfo();
      if (userInfo) {
        form.uploader = userInfo.realName || userInfo.username || '';
      }
    }
    
    // 新增：如果是新增模式且year为空，自动设置为当前年份
    if (!props.isEdit && !form.year) {
      form.year = new Date().getFullYear();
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
    form.certFile = fileList[0].raw;
    
    // 自动设置证书名称为上传文件的文件名（不含扩展名）
    const fileName = fileList[0].name;
    const dotIndex = fileName.lastIndexOf('.');
    const nameWithoutExtension = dotIndex !== -1 ? fileName.substring(0, dotIndex) : fileName;
    form.name = nameWithoutExtension;
  }
};

// 年份失焦处理
const handleYearBlur = () => {
  if (form.year !== null && form.year !== undefined && form.year !== '') {
    form.year = parseInt(form.year, 10);
    // 验证范围
    if (form.year < 1900 || form.year > 2100) {
      ElMessage.warning('年份必须在1900-2100之间');
    }
  }
};

// 验证表单
const validateForm = async () => {
  try {
    await formRef.value.validate();
    // 确保年份是数字类型
    if (form.year !== null && form.year !== undefined) {
      form.year = parseInt(form.year, 10);
    }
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
  form.certFile = null;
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
</style>