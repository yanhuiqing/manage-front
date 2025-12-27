<template>
  <div class="employee-form-container">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      label-width="100px"
      class="employee-form"
    >
      <!-- 基本信息 -->
      <el-divider content-position="left">基本信息</el-divider>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="姓名" prop="name">
            <el-input v-model="formData.name" placeholder="请输入员工姓名" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="工号" prop="employeeId">
            <el-input v-model="formData.employeeId" placeholder="请输入员工工号" />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="电话" prop="phone">
            <el-input v-model="formData.phone" placeholder="请输入员工电话" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="性别" prop="gender">
            <el-select v-model="formData.gender" placeholder="请选择性别">
              <el-option label="男" value="male" />
              <el-option label="女" value="female" />
              <el-option label="其他" value="other" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="出生日期" prop="birthDate">
            <el-date-picker
              v-model="formData.birthDate"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="请选择出生日期"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="身份证号" prop="idCard">
            <el-input v-model="formData.idCard" placeholder="请输入身份证号码" />
          </el-form-item>
        </el-col>
      </el-row>
      
      <!-- 职业信息 -->
      <el-divider content-position="left">职业信息</el-divider>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="岗位" prop="position">
            <el-input v-model="formData.position" placeholder="请输入岗位" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="职称" prop="professionalTitle">
            <el-input v-model="formData.professionalTitle" placeholder="请输入职称" />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="职务" prop="duty">
            <el-input v-model="formData.duty" placeholder="请输入职务" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="职务级别" prop="positionLevel">
            <el-select v-model="formData.positionLevel" placeholder="请选择职务级别">
              <el-option label="初级" value="primary" />
              <el-option label="中级" value="intermediate" />
              <el-option label="高级" value="senior" />
              <el-option label="经理" value="manager" />
              <el-option label="总监" value="director" />
              <el-option label="高管" value="executive" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="编制类别" prop="staffType">
            <el-select v-model="formData.staffType" placeholder="请选择编制类别">
              <el-option label="正式" value="regular" />
              <el-option label="合同" value="contract" />
              <el-option label="临时" value="temporary" />
              <el-option label="外包" value="outsourced" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      
      <!-- 合同信息 -->
      <el-divider content-position="left">合同信息</el-divider>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="合同签订日" prop="contractStartDate">
            <el-date-picker
              v-model="formData.contractStartDate"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="请选择合同签订日"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="合同到期日" prop="contractEndDate">
            <el-date-picker
              v-model="formData.contractEndDate"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="请选择合同到期日"
            />
          </el-form-item>
        </el-col>
      </el-row>
      
      <!-- 在员工证书部分添加证书名称和上传人字段 -->
      <!-- 员工证书 -->
      <el-divider content-position="left">员工证书</el-divider>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="证书名称" prop="certificateName">
            <el-input v-model="formData.certificateName" placeholder="请输入证书名称" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="上传人" prop="certificateUploader">
            <el-input v-model="formData.certificateUploader" placeholder="请输入上传人姓名" />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-form-item label="证书文件" prop="certificateFile">
        <el-upload
          v-model:file-list="fileList"
          :action="''"
          :auto-upload="false"
          :on-change="handleFileChange"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          :limit="1"
          :before-upload="beforeUpload"
        >
          <el-button type="primary">点击上传</el-button>
          <template #tip>
            <div class="el-upload__tip">
              支持 PDF、Word、图片格式，最大 10MB
            </div>
          </template>
        </el-upload>
      </el-form-item>
      
    </el-form>
  </div>
</template>

<script setup>
// 在 EmployeeForm.vue 的导入部分
import { ref, watch, reactive } from 'vue';
import { ElMessage } from 'element-plus';

// 表单引用
const formRef = ref(null);

// 表单数据
const formData = ref({
  name: '',
  employeeId: '',
  phone: '',
  gender: '',
  birthDate: '',
  idCard: '',
  position: '',
  professionalTitle: '',
  duty: '',
  positionLevel: '',
  staffType: '',
  contractStartDate: '',
  contractEndDate: '',
  certificateFile: null,
  // 新增证书相关字段
  certificateName: '',
  certificateUploader: ''
});

// 文件列表
const fileList = ref([]);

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
});

// 定义emit
const emit = defineEmits(['update:formData']);

// 监听props.formData的变化，更新内部表单数据
watch(() => props.formData, (newVal) => {
  if (newVal) {
    formData.value = { ...newVal };
    // 更新文件列表
    if (newVal.certificateFile) {
      fileList.value = [{
        name: newVal.certificateFile.name,
        url: URL.createObjectURL(newVal.certificateFile),
        uid: Date.now()
      }];
    }
  }
}, { deep: true });

// 监听内部formData的变化，更新外部表单数据
watch(formData, (newVal) => {
  emit('update:formData', newVal);
}, { deep: true });

// 验证合同到期日不能早于签订日
const validateContractEndDate = (rule, value, callback) => {
  if (value && formData.value.contractStartDate) {
    if (new Date(value) < new Date(formData.value.contractStartDate)) {
      callback(new Error('合同到期日不能早于签订日'));
    } else {
      callback();
    }
  } else {
    callback();
  }
};

// 表单验证规则
const rules = reactive({
  name: [
    { required: true, message: '请输入员工姓名', trigger: 'blur' },
    { min: 2, max: 20, message: '姓名长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  employeeId: [
    { required: true, message: '请输入员工工号', trigger: 'blur' },
    { pattern: /^[A-Z0-9]+$/, message: '工号只能包含大写字母和数字', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号码', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号码', trigger: 'blur' }
  ],
  gender: [
    { required: true, message: '请选择性别', trigger: 'change' }
  ],
  birthDate: [
    { required: true, message: '请选择出生日期', trigger: 'change' },
    { pattern: /^\d{4}-\d{2}-\d{2}$/, message: '日期格式错误，应为YYYY-MM-DD', trigger: 'change' }
  ],
  idCard: [
    { required: true, message: '请输入身份证号码', trigger: 'blur' },
    { pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/, message: '请输入有效的身份证号码', trigger: 'blur' }
  ],
  position: [
    { required: true, message: '请输入岗位', trigger: 'blur' }
  ],
  professionalTitle: [
    { required: true, message: '请输入职称', trigger: 'blur' }
  ],
  duty: [
    { required: true, message: '请输入职务', trigger: 'blur' }
  ],
  positionLevel: [
    { required: true, message: '请选择职务级别', trigger: 'change' }
  ],
  staffType: [
    { required: true, message: '请选择编制类别', trigger: 'change' }
  ],
  contractStartDate: [
    { required: true, message: '请选择合同签订日', trigger: 'change' },
    { pattern: /^\d{4}-\d{2}-\d{2}$/, message: '日期格式错误，应为YYYY-MM-DD', trigger: 'change' }
  ],
  contractEndDate: [
    { required: true, message: '请选择合同到期日', trigger: 'change' },
    { pattern: /^\d{4}-\d{2}-\d{2}$/, message: '日期格式错误，应为YYYY-MM-DD', trigger: 'change' },
    { validator: validateContractEndDate, message: '合同到期日不能早于签订日', trigger: 'change' }
  ],
  // 新增证书相关字段的验证规则
  certificateName: [
    { required: true, message: '请输入证书名称', trigger: 'blur' }
  ],
  certificateUploader: [
    { required: true, message: '请输入上传人姓名', trigger: 'blur' }
  ]
});

// 文件上传前的验证
const beforeUpload = (file) => {
  // 验证文件类型
  const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png', 'image/jpg'];
  if (!allowedTypes.includes(file.type)) {
    ElMessage.error('只能上传 PDF、Word、图片格式的文件');
    return false;
  }
  // 验证文件大小（10MB）
  const maxSize = 10 * 1024 * 1024;
  if (file.size > maxSize) {
    ElMessage.error('文件大小不能超过 10MB');
    return false;
  }
  return true;
};

// 处理文件变化
const handleFileChange = (file, fileList) => {
  if (file.raw) {
    // 文件已选择，直接获取文件
    formData.value.certificateFile = file.raw;
    // 自动将证书名称设为上传的文件名（不含扩展名）
    const fileName = file.name.split('.')[0];
    formData.value.certificateName = fileName;
  } else if (file.status === 'removed') {
    // 文件已移除
    formData.value.certificateFile = null;
    formData.value.certificateName = '';
  }
  // 更新外部表单数据
  emit('update:formData', formData.value);
};
// 表单验证
const validateForm = async () => {
  if (!formRef.value) return false;
  try {
    await formRef.value.validate();
    return true;
  } catch (error) {
    console.error('表单验证失败:', error);
    return false;
  }
};

// 重置表单
const resetForm = () => {
  if (formRef.value) {
    formRef.value.resetFields();
  }
  formData.value = {
    name: '',
    employeeId: '',
    phone: '',
    gender: '',
    birthDate: '',
    idCard: '',
    position: '',
    professionalTitle: '',
    duty: '',
    positionLevel: '',
    staffType: '',
    contractStartDate: '',
    contractEndDate: '',
    certificateFile: null,
    certificateName: '',
    certificateUploader: ''
  };
  fileList.value = [];
  // 更新外部表单数据
  emit('update:formData', formData.value);
};

// 获取表单数据
const getFormData = () => {
  return formData.value;
};

// 暴露方法给父组件
defineExpose({
  validateForm,
  resetForm,
  getFormData
});
</script>

<style scoped>
.employee-form-container {
  padding: 20px;
}

.employee-form {
  width: 100%;
}
</style>