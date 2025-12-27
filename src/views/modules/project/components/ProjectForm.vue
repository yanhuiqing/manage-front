d:\vue\用户注册管理\manage-front\src\views\modules\project\components\ProjectForm.vue
<template>
  <div class="project-form-container">
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="120px"
      label-position="left"
    >
      <!-- 项目基础信息 -->
      <el-divider content-position="left">项目基础信息</el-divider>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="项目编号" prop="projectNo">
            <el-input v-model="form.projectNo" placeholder="请输入项目编号" maxlength="50" show-word-limit />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="项目名称" prop="projectName">
            <el-input v-model="form.projectName" placeholder="请输入项目名称" maxlength="100" show-word-limit />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="项目负责人" prop="projectManager">
            <el-input v-model="form.projectManager" placeholder="请输入项目负责人" maxlength="50" show-word-limit />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="业主单位" prop="clientUnit">
            <el-input v-model="form.clientUnit" placeholder="请输入业主单位" maxlength="100" show-word-limit />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="合格总价" prop="qualifiedTotal">
            <el-input 
              v-model.number="form.qualifiedTotal" 
              type="number" 
              placeholder="请输入合格总价" 
              prefix="¥"
              :min="0"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="勘察合同总价" prop="surveyContractTotal">
            <el-input 
              v-model.number="form.surveyContractTotal" 
              type="number" 
              placeholder="请输入勘察合同总价" 
              prefix="¥"
              :min="0"
            />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="最后结算总价" prop="finalSettlement">
            <el-input 
              v-model.number="form.finalSettlement" 
              type="number" 
              placeholder="请输入最后结算总价" 
              prefix="¥"
              :min="0"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="勘察最后结算总价" prop="surveyFinalSettlement">
            <el-input 
              v-model.number="form.surveyFinalSettlement" 
              type="number" 
              placeholder="请输入勘察最后结算总价" 
              prefix="¥"
              :min="0"
            />
          </el-form-item>
        </el-col>
      </el-row>
      
      <!-- 合同相关信息 -->
      <el-divider content-position="left">合同相关信息</el-divider>
      
      <el-form-item label="合同签订时间" prop="contractSignDate">
        <el-date-picker 
          v-model="form.contractSignDate" 
          type="date" 
          placeholder="选择合同签订时间" 
          style="width: 100%" 
        />
      </el-form-item>
      
      <el-form-item label="合同编号" prop="contractNo">
        <el-input v-model="form.contractNo" placeholder="请输入合同编号" maxlength="50" show-word-limit />
      </el-form-item>
      
      <el-form-item label="合同名称" prop="contractFileName">
        <el-input v-model="form.contractFileName" placeholder="请输入合同名称" maxlength="255" show-word-limit />
      </el-form-item>
      
      <el-form-item label="合同文件" prop="contractFile">
        <el-upload
          ref="uploadRef"
          :auto-upload="false"
          :on-change="handleFileChange"
          :before-upload="beforeUpload"
          :file-list="fileList"
          :max-size="50 * 1024 * 1024"
          accept=".pdf,.doc,.docx,.xlsx,.xls"
        >
          <el-button type="primary" :icon="Upload">选择合同文件</el-button>
          <template #tip>
            <div class="el-upload__tip">
              请上传PDF、Word、Excel格式文件，最大50MB
            </div>
          </template>
        </el-upload>
      </el-form-item>
      
      <!-- 开票与收款统计 -->
      <el-divider content-position="left">开票与收款统计</el-divider>
      
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="已开票次数" prop="invoiceCount">
            <el-input 
              v-model.number="form.invoiceCount" 
              type="number" 
              placeholder="请输入已开票次数" 
              :min="0"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="已开票总价" prop="totalInvoiceAmount">
            <el-input 
              v-model.number="form.totalInvoiceAmount" 
              type="number" 
              placeholder="请输入已开票总价" 
              prefix="¥"
              :min="0"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="勘察已开票总价" prop="surveyTotalInvoiceAmount">
            <el-input 
              v-model.number="form.surveyTotalInvoiceAmount" 
              type="number" 
              placeholder="请输入勘察已开票总价" 
              prefix="¥"
              :min="0"
            />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="已收款次数" prop="receivedCount">
            <el-input 
              v-model.number="form.receivedCount" 
              type="number" 
              placeholder="请输入已收款次数" 
              :min="0"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="已收款总价" prop="totalReceivedAmount">
            <el-input 
              v-model.number="form.totalReceivedAmount" 
              type="number" 
              placeholder="请输入已收款总价" 
              prefix="¥"
              :min="0"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="勘察已收款总价" prop="surveyTotalReceivedAmount">
            <el-input 
              v-model.number="form.surveyTotalReceivedAmount" 
              type="number" 
              placeholder="请输入勘察已收款总价" 
              prefix="¥"
              :min="0"
            />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="已计划收款次数" prop="plannedReceiptCount">
            <el-input 
              v-model.number="form.plannedReceiptCount" 
              type="number" 
              placeholder="请输入已计划收款次数" 
              :min="0"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="已计划收款总价" prop="plannedReceiptTotal">
            <el-input 
              v-model.number="form.plannedReceiptTotal" 
              type="number" 
              placeholder="请输入已计划收款总价" 
              prefix="¥"
              :min="0"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="勘察已计划收款总价" prop="surveyPlannedReceiptTotal">
            <el-input 
              v-model.number="form.surveyPlannedReceiptTotal" 
              type="number" 
              placeholder="请输入勘察已计划收款总价" 
              prefix="¥"
              :min="0"
            />
          </el-form-item>
        </el-col>
      </el-row>
      
      <!-- 项目类型和状态 -->
      <el-divider content-position="left">项目类型和状态</el-divider>
      
      <el-form-item label="项目类型" prop="projectType">
        <el-select v-model="form.projectType" placeholder="请选择项目类型">
          <el-option label="自营" value="自营" />
          <el-option label="合作" value="合作" />
          <el-option label="其它" value="其它" />
        </el-select>
      </el-form-item>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="开始日期" prop="startDate">
            <el-date-picker 
              v-model="form.startDate" 
              type="date" 
              placeholder="选择开始日期" 
              style="width: 100%" 
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="结束日期" prop="endDate">
            <el-date-picker 
              v-model="form.endDate" 
              type="date" 
              placeholder="选择结束日期" 
              style="width: 100%" 
            />
          </el-form-item>
        </el-col>
      </el-row>
      
      <el-form-item label="项目状态" prop="status">
        <el-select v-model="form.status" placeholder="请选择项目状态">
          <el-option label="策划" value="策划" />
          <el-option label="实施" value="实施" />
          <el-option label="完成" value="完成" />
          <el-option label="暂停" value="暂停" />
          <el-option label="其它" value="其它" />
        </el-select>
      </el-form-item>
      
      <!-- 项目登记人 -->
      <el-divider content-position="left">项目登记</el-divider>
      
      <el-form-item label="项目登记人" prop="registrant">
        <el-input v-model="form.registrant" placeholder="请输入项目登记人" maxlength="50" show-word-limit :disabled="!isEdit" />
      </el-form-item>
      
      <!-- 项目备注 -->
      <el-divider content-position="left">项目备注</el-divider>
      
      <el-form-item label="备注" prop="remark">
        <el-input 
          v-model="form.remark" 
          type="textarea" 
          rows="4" 
          placeholder="请输入备注信息" 
          maxlength="500" 
          show-word-limit
        />
      </el-form-item>
    </el-form>
  </div>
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
  // 项目基础信息
  projectNo: '',
  projectName: '',
  projectManager: '',
  clientUnit: '',
  qualifiedTotal: 0,
  surveyContractTotal: 0,
  finalSettlement: 0,
  surveyFinalSettlement: 0,
  
  // 合同相关字段
  contractSignDate: '',
  contractNo: '',
  contractFileName: '',
  contractFile: null,
  contractFileSize: 0,
  
  // 开票与收款统计
  invoiceCount: 0,
  totalInvoiceAmount: 0,
  surveyTotalInvoiceAmount: 0,
  receivedCount: 0,
  totalReceivedAmount: 0,
  surveyTotalReceivedAmount: 0,
  plannedReceiptCount: 0,
  plannedReceiptTotal: 0,
  surveyPlannedReceiptTotal: 0,
  
  // 项目类型和状态
  projectType: '其它',
  startDate: '',
  endDate: '',
  status: '策划',
  
  // 项目登记人
  registrant: '',
  
  // 项目备注
  remark: ''
})

// 文件列表
const fileList = ref([])

// 表单引用
const formRef = ref(null)
const uploadRef = ref(null)

// 表单验证规则
const rules = {
  // 项目基础信息
  projectNo: [
    { required: true, message: '请输入项目编号', trigger: 'blur' },
    { max: 50, message: '项目编号不能超过50个字符', trigger: 'blur' }
  ],
  projectName: [
    { required: true, message: '请输入项目名称', trigger: 'blur' },
    { max: 100, message: '项目名称不能超过100个字符', trigger: 'blur' }
  ],
  projectManager: [
    { required: true, message: '请输入项目负责人', trigger: 'blur' },
    { max: 50, message: '项目负责人不能超过50个字符', trigger: 'blur' }
  ],
  clientUnit: [
    { required: true, message: '请输入业主单位', trigger: 'blur' },
    { max: 100, message: '业主单位不能超过100个字符', trigger: 'blur' }
  ],
  qualifiedTotal: [
    { required: true, message: '请输入合格总价', trigger: 'blur' },
    { type: 'number', min: 0, message: '合格总价必须大于等于0', trigger: 'blur' }
  ],
  surveyContractTotal: [
    { required: true, message: '请输入勘察合同总价', trigger: 'blur' },
    { type: 'number', min: 0, message: '勘察合同总价必须大于等于0', trigger: 'blur' }
  ],
  finalSettlement: [
    { required: true, message: '请输入最后结算总价', trigger: 'blur' },
    { type: 'number', min: 0, message: '最后结算总价必须大于等于0', trigger: 'blur' }
  ],
  surveyFinalSettlement: [
    { required: true, message: '请输入勘察最后结算总价', trigger: 'blur' },
    { type: 'number', min: 0, message: '勘察最后结算总价必须大于等于0', trigger: 'blur' }
  ],
  
  // 合同相关字段
  contractSignDate: [
    { required: true, message: '请选择合同签订时间', trigger: 'change' }
  ],
  contractNo: [
    { max: 50, message: '合同编号不能超过50个字符', trigger: 'blur' }
  ],
  contractFileName: [
    { required: true, message: '请输入合同名称', trigger: 'blur' },
    { max: 255, message: '合同名称不能超过255个字符', trigger: 'blur' }
  ],
  contractFile: [
    { required: !props.isEdit, message: '请选择合同文件', trigger: 'change' }
  ],
  
  // 开票与收款统计
  invoiceCount: [
    { required: true, message: '请输入已开票次数', trigger: 'blur' },
    { type: 'number', min: 0, message: '已开票次数必须大于等于0', trigger: 'blur' }
  ],
  totalInvoiceAmount: [
    { required: true, message: '请输入已开票总价', trigger: 'blur' },
    { type: 'number', min: 0, message: '已开票总价必须大于等于0', trigger: 'blur' }
  ],
  surveyTotalInvoiceAmount: [
    { required: true, message: '请输入勘察已开票总价', trigger: 'blur' },
    { type: 'number', min: 0, message: '勘察已开票总价必须大于等于0', trigger: 'blur' }
  ],
  receivedCount: [
    { required: true, message: '请输入已收款次数', trigger: 'blur' },
    { type: 'number', min: 0, message: '已收款次数必须大于等于0', trigger: 'blur' }
  ],
  totalReceivedAmount: [
    { required: true, message: '请输入已收款总价', trigger: 'blur' },
    { type: 'number', min: 0, message: '已收款总价必须大于等于0', trigger: 'blur' }
  ],
  surveyTotalReceivedAmount: [
    { required: true, message: '请输入勘察已收款总价', trigger: 'blur' },
    { type: 'number', min: 0, message: '勘察已收款总价必须大于等于0', trigger: 'blur' }
  ],
  plannedReceiptCount: [
    { required: true, message: '请输入已计划收款次数', trigger: 'blur' },
    { type: 'number', min: 0, message: '已计划收款次数必须大于等于0', trigger: 'blur' }
  ],
  plannedReceiptTotal: [
    { required: true, message: '请输入已计划收款总价', trigger: 'blur' },
    { type: 'number', min: 0, message: '已计划收款总价必须大于等于0', trigger: 'blur' }
  ],
  surveyPlannedReceiptTotal: [
    { required: true, message: '请输入勘察已计划收款总价', trigger: 'blur' },
    { type: 'number', min: 0, message: '勘察已计划收款总价必须大于等于0', trigger: 'blur' }
  ],
  
  // 项目类型和状态
  projectType: [
    { required: true, message: '请选择项目类型', trigger: 'change' }
  ],
  startDate: [
    { required: true, message: '请选择开始日期', trigger: 'change' }
  ],
  endDate: [
    { required: true, message: '请选择结束日期', trigger: 'change' }
  ],
  status: [
    { required: true, message: '请选择项目状态', trigger: 'change' }
  ],
  
  // 项目登记人
  registrant: [
    { required: true, message: '请输入项目登记人', trigger: 'blur' },
    { max: 50, message: '项目登记人不能超过50个字符', trigger: 'blur' }
  ]
};

// 监听formData变化，更新表单数据
watch(() => props.formData, (newData) => {
  if (newData) {
    Object.assign(form, newData)
    
    // 如果是新增模式且registrant为空，自动设置为当前登录用户
    if (!props.isEdit && !form.registrant) {
      const userInfo = getUserInfo()
      if (userInfo) {
        form.registrant = userInfo.realName || userInfo.username || ''
      }
    }
    
    // 如果有合同文件信息，设置文件列表
    if (newData.contractFileName && newData.contractFile) {
      fileList.value = [{
        name: newData.contractFileName,
        url: newData.contractFile,
        size: newData.contractFileSize
      }]
    }
  }
}, { immediate: true, deep: true })

// 文件上传前验证
const beforeUpload = (file) => {
  const allowedExtensions = ['.pdf', '.doc', '.docx', '.xlsx', '.xls']
  const fileExtension = file.name.substring(file.name.lastIndexOf('.'))
  const isAllowedType = allowedExtensions.includes(fileExtension.toLowerCase())
  const isLt50M = file.size / 1024 / 1024 < 50

  if (!isAllowedType) {
    ElMessage.error('只支持.pdf, .doc, .docx, .xlsx, .xls格式的文件')
    return false
  }
  if (!isLt50M) {
    ElMessage.error('文件大小不能超过50MB')
    return false
  }
  return true
}

// 文件选择变化处理
const handleFileChange = (file, fileList) => {
  if (fileList.length > 1) {
    // 只保留最新选择的文件
    fileList.splice(0, fileList.length - 1)
  }
  if (fileList.length > 0) {
    form.contractFile = fileList[0].raw
    
    // 上传合同文件后，自动将合同文件名设为上传的文件名（去除扩展名）
    const fileName = fileList[0].name
    const dotIndex = fileName.lastIndexOf('.')
    form.contractFileName = dotIndex > -1 ? fileName.substring(0, dotIndex) : fileName
    
    form.contractFileSize = fileList[0].size
  }
}

// 验证表单
const validateForm = async () => {
  try {
    await formRef.value.validate()
    emit('validate', true, form)
    return form
  } catch (error) {
    emit('validate', false)
    return false
  }
}

// 重置表单
const resetForm = () => {
  formRef.value.resetFields()
  form.contractFile = null
  form.contractFileName = ''
  form.contractFileSize = 0
  fileList.value = []
  
  // 重置时如果是新增模式，重新设置登记人为当前登录用户
  if (!props.isEdit) {
    const userInfo = getUserInfo()
    if (userInfo) {
      form.registrant = userInfo.realName || userInfo.username || ''
    }
  }
}

// 暴露方法
defineExpose({
  validateForm,
  resetForm
})
</script>

<style scoped>
/* 组件样式 */
.el-divider {
  margin: 20px 0;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}
</style>