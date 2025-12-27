<template>
  <div class="employee-list-container">
    <!-- 搜索栏 + 新增按钮 -->
    <div class="header-bar">
      <el-button type="primary" @click="handleAddEmployee">新增员工</el-button>
    </div>

    <!-- 员工表格 -->
    <el-table
      :data="employeeList"
      border
      stripe
      style="width: 100%; margin-top: 16px"
      v-loading="loading"
    >
      <el-table-column prop="name" label="姓名" min-width="120" />
      <el-table-column prop="employeeId" label="工号" min-width="100" />
      <el-table-column prop="position" label="岗位" min-width="120" />
      <el-table-column prop="professionalTitle" label="职称" min-width="120" />
      <el-table-column prop="phone" label="电话" min-width="120" />
      <!-- 添加证书名称列 -->
      <el-table-column label="证书名称" min-width="150">
        <template #default="scope">
          {{ scope.row.certificateName || '-' }}
        </template>
      </el-table-column>
      <el-table-column prop="createAt" label="创建时间" min-width="180" />
      <el-table-column label="操作" min-width="220" fixed="right">
        <template #default="scope">
          <el-button type="link" @click="handleViewDetail(scope.row)">查看</el-button>
          <el-button type="link" @click="handleEditEmployee(scope.row)">编辑</el-button>
          <!-- 添加下载证书按钮 -->
          <el-button 
            type="link" 
            @click="handleDownloadCertificate(scope.row)"
            :disabled="!scope.row.certificateName"
          >
            <el-icon><Download /></el-icon> 下载证书
          </el-button>
          <el-button type="link" link="danger" @click="handleDeleteEmployee(scope.row._id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/编辑员工弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑员工' : '新增员工'"
      width="800px"
    >
      <EmployeeForm :form-data="formData" :is-edit="isEdit" ref="employeeFormRef" />
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitForm">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox, ElNotification } from 'element-plus';
import { useRouter } from 'vue-router';
import { Download } from '@element-plus/icons-vue';
import EmployeeForm from './components/EmployeeForm.vue';
import { 
  getEmployeeList, 
  createEmployee, 
  deleteEmployee, 
  updateEmployee,
  downloadCertificate 
} from '../../../api/employeeApi';

const router = useRouter();
const loading = ref(false);
const employeeList = ref([]);
const dialogVisible = ref(false);
const isEdit = ref(false);
const formData = ref({});
const employeeFormRef = ref(null);

// 获取员工列表
const getList = async () => {
  loading.value = true;
  try {
    console.log('开始获取员工列表...');
    const res = await getEmployeeList();
    console.log('获取员工列表响应:', res);
    
    // 参照CertificateList.vue的实现，处理API响应
    // 根据API响应结构，可能需要访问res.data.list或res.data
    const responseData = res.data || {};
    
    // 检查响应数据结构，尝试多种可能的路径
    let employees = [];
    if (Array.isArray(res)) {
      // 直接是数组
      employees = res;
    } else if (Array.isArray(responseData.list)) {
      // 类似证书API的结构：res.data.list
      employees = responseData.list;
    } else if (Array.isArray(responseData.data)) {
      // 另一种可能：res.data.data
      employees = responseData.data;
    } else if (Array.isArray(responseData)) {
      // 另一种可能：res.data
      employees = responseData;
    }
    
    // 确保employeeList.value始终是数组
    employeeList.value = employees;
    console.log('最终员工列表:', employeeList.value);
    console.log('员工列表长度:', employeeList.value.length);
  } catch (err) {
    console.error('获取员工列表失败：', err);
    // 打印完整的错误信息
    if (err.response) {
      console.error('响应状态:', err.response.status);
      console.error('响应数据:', err.response.data);
    }
    // 发生错误时重置为数组
    employeeList.value = [];
  } finally {
    loading.value = false;
  }
};

// 新增员工
const handleAddEmployee = () => {
  isEdit.value = false;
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
    certificateFile: null
  };
  dialogVisible.value = true;
};

// 编辑员工
const handleEditEmployee = (row) => {
  formData.value = { ...row };
  dialogVisible.value = true;
};

// 删除员工
const handleDeleteEmployee = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除该员工吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    });
    await deleteEmployee(id);
    ElMessage.success('删除员工成功');
    getList(); // 重新获取列表
  } catch (err) {
    ElMessage.info('已取消删除');
    console.error('删除员工失败：', err);
  }
};

// 查看员工详情
const handleViewDetail = (row) => {
  router.push({ name: 'EmployeeDetail', params: { id: row._id } });
};

// 下载员工证书
const handleDownloadCertificate = async (row) => {
  try {
    const response = await downloadCertificate(row._id);
    
    // 定义Content-Type到扩展名的映射
    const contentTypeToExtension = {
      'application/pdf': '.pdf',
      'application/msword': '.doc',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
      'image/jpeg': '.jpg',
      'image/png': '.png',
      'image/gif': '.gif'
    };
    
    // 获取Content-Type
    const contentType = response.headers['content-type'] || 'application/octet-stream';
    let fileExtension = '.pdf'; // 默认扩展名
    
    // 优先从Content-Type获取扩展名
    if (contentTypeToExtension[contentType]) {
      fileExtension = contentTypeToExtension[contentType];
    }
    
    // 从响应头获取文件名和扩展名（作为备选）
    const contentDisposition = response.headers['content-disposition'];
    let originalFileName = `${row.certificateName}${fileExtension}`;
    
    if (contentDisposition) {
      // 改进的正则表达式，处理带引号和不带引号的文件名
      const fileNameMatch = contentDisposition.match(/filename=("?)([^";]+)\1/);
      if (fileNameMatch && fileNameMatch[2]) {
        originalFileName = decodeURIComponent(fileNameMatch[2]);
      }
    }
    
    // 创建Blob对象
    const blob = new Blob([response.data], {
      type: contentType
    });
    
    // 创建下载链接并触发下载
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = originalFileName;
    document.body.appendChild(link); // 确保元素被添加到DOM中
    link.click();
    
    // 清理资源
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 100);
    
    ElNotification.success({
      title: '下载成功',
      message: '证书文件已开始下载',
      duration: 3000
    });
  } catch (err) {
    console.error('下载证书失败：', err);
    ElMessage.error('下载证书失败');
  }
};

// 提交表单（新增/编辑）
const handleSubmitForm = async () => {
  // 校验表单
  const valid = await employeeFormRef.value.validateForm();
  if (!valid) return;

  try {
    // 获取最新的表单数据
    const latestFormData = employeeFormRef.value.getFormData();
    console.log('提交的表单数据:', latestFormData); // 检查表单数据
    
    // 创建 FormData 对象用于文件上传
    const formDataToSubmit = new FormData();
    
    // 添加所有表单字段
    Object.keys(latestFormData).forEach(key => {
      if (key !== 'certificateFile') {
        // 确保日期格式正确
        let value = latestFormData[key];
        if (value) {
          const date = new Date(value);
          if (!isNaN(date.getTime())) {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            value = `${year}-${month}-${day}`;
          }
        }
        formDataToSubmit.append(key, value);
      }
    });
    
    // 添加证书文件（如果有） - 使用与后端一致的字段名
    if (latestFormData.certificateFile) {
      formDataToSubmit.append('certificateFile', latestFormData.certificateFile);
    }

    if (isEdit.value) {
      // 编辑员工
      await updateEmployee(latestFormData._id, formDataToSubmit);
      ElMessage.success('编辑员工成功');
    } else {
      // 新增员工
      await createEmployee(formDataToSubmit);
      ElMessage.success('新增员工成功');
    }
    dialogVisible.value = false;
    getList(); // 重新获取列表
  } catch (err) {
    console.error('提交员工表单失败：', err);
    // 打印完整的错误信息，包括响应数据
    if (err.response) {
      console.error('响应状态:', err.response.status);
      console.error('响应数据:', err.response.data);
      console.error('响应头:', err.response.headers);
    }
  }
};

// 关闭弹窗重置表单
const handleDialogClose = () => {
  employeeFormRef.value.resetForm();
};

// 页面挂载时获取列表
onMounted(() => {
  getList();
});
</script>

<style scoped>
.employee-list-container {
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