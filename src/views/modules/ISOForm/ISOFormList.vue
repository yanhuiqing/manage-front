<template>
  <div class="iso-form-list-container">
    <!-- 查询表单 -->
    <div class="search-bar">
      <el-form :model="searchForm" label-width="80px" inline>
        <el-form-item label="表单类型">
          <el-select 
            v-model="searchForm.type" 
            placeholder="请选择表单类型" 
            clearable
            style="width: 300px"
          >
            <el-option 
              v-for="(label, value) in typeOptions" 
              :key="value" 
              :label="label" 
              :value="value" 
            />
          </el-select>
        </el-form-item>
        <el-form-item label="有效期">
          <el-select 
            v-model="searchForm.expireStatus" 
            placeholder="请选择有效期状态" 
            clearable
            style="width: 300px"
          >
            <el-option label="正常" value="normal" />
            <el-option label="即将到期" value="expiring" />
            <el-option label="已过期" value="expired" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getList">查询</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    
    <!-- 搜索栏 + 新增按钮 -->
    <div class="header-bar">
      <el-button type="primary" @click="handleAddISOForm">新增ISO表单</el-button>
    </div>


    <el-table
      :data="isoFormList"
      border
      stripe
      style="width: 100%; margin-top: 16px"
      v-loading="loading"
    >
      <el-table-column prop="name" label="表单名称" min-width="180" />
      <el-table-column prop="type" label="表单类型" min-width="120">
        <template #default="scope">
          <el-tag :type="getTypeTagType(scope.row.type)">
            {{ getTypeLabel(scope.row.type) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="version" label="版本" min-width="80" />
      <el-table-column prop="effectiveDate" label="生效日期" min-width="120" />
      <el-table-column prop="expiryDate" label="失效日期" min-width="120" />
      <el-table-column prop="uploader" label="上传人" min-width="100" />
      <el-table-column prop="createAt" label="创建时间" min-width="180" />
      <el-table-column label="有效期状态" min-width="120">
        <template #default="scope">
          <el-tag :type="getExpireStatusType(scope.row.expiryDate)">
            {{ getExpireStatus(scope.row.expiryDate) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" min-width="250" fixed="right">
        <template #default="scope">
          <el-button type="link" @click="handleEditISOForm(scope.row)">编辑</el-button>
          <el-button 
            type="link"
            @click="handleDownloadISOForm(scope.row)"
          >
            <el-icon><Download /></el-icon> 下载表单
          </el-button>
          <el-button type="link" link="danger" @click="handleDeleteISOForm(scope.row._id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 新增/编辑ISO表单弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑ISO表单' : '新增ISO表单'"
      width="800px"
    >
      <ISOForm :form-data="formData" :is-edit="isEdit" ref="isoFormRef" />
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
import ISOForm from './components/ISOForm.vue';
import { 
  getISOFormList, 
  createISOForm, 
  deleteISOForm, 
  updateISOForm,
  downloadISOForm
} from '../../../api/isoFormApi';

const router = useRouter();
const loading = ref(false);
const isoFormList = ref([]);
const dialogVisible = ref(false);
const isEdit = ref(false);
const formData = ref({});
const isoFormRef = ref(null);

// 查询表单
const searchForm = ref({
  type: '',
  expireStatus: ''
});

// 表单类型选项
const typeOptions = {
  projectInitiation: '项目启动',
  projectPlanning: '项目策划',
  projectImplementation: '项目实施',
  projectPublication: '项目出版',
  projectClosure: '项目收尾'
};

// 获取ISO表单列表
const getList = async () => {
  loading.value = true;
  try {
    // 构建查询参数
    const params = {
      ...searchForm.value
    };
    
    // 移除空值参数
    Object.keys(params).forEach(key => {
      if (!params[key]) {
        delete params[key];
      }
    });
    
    const res = await getISOFormList(params);
    
    // 处理API响应数据
    let isoForms = [];
    
    // 检查不同的数据结构
    if (Array.isArray(res)) {
      isoForms = res;
    } else if (Array.isArray(res.data)) {
      isoForms = res.data;
    } else if (Array.isArray(res.list)) {
      isoForms = res.list;
    }
    
    isoFormList.value = isoForms;
  } catch (err) {
    console.error('获取ISO表单列表失败：', err);
    isoFormList.value = [];
  } finally {
    loading.value = false;
  }
};

// 重置查询表单
const resetForm = () => {
  searchForm.value = {
    type: '',
    expireStatus: ''
  };
  getList();
};

// 新增ISO表单
const handleAddISOForm = () => {
  isEdit.value = false;
  formData.value = {
    name: '',
    type: 'projectInitiation',
    version: '',
    effectiveDate: '',
    expiryDate: '',
    uploader: '',
    isoFile: null
  };
  dialogVisible.value = true;
};

// 编辑ISO表单
const handleEditISOForm = (row) => {
  formData.value = { ...row };
  isEdit.value = true;
  dialogVisible.value = true;
};

// 删除ISO表单
const handleDeleteISOForm = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除该ISO表单吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    });
    await deleteISOForm(id);
    ElMessage.success('删除ISO表单成功');
    getList(); // 重新获取列表
  } catch (err) {
    ElMessage.info('已取消删除');
    console.error('删除ISO表单失败：', err);
  }
};

// 下载ISO表单
const handleDownloadISOForm = async (row) => {
  try {
    const response = await downloadISOForm(row._id);
    
    // 定义Content-Type到扩展名的映射
    const contentTypeToExtension = {
      'application/pdf': '.pdf',
      'application/msword': '.doc',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
      'application/vnd.ms-excel': '.xls',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx'
    };
    
    // 获取Content-Type
    const contentType = response.headers['content-type'] || 'application/octet-stream';
    
    // 从原始文件名获取扩展名
    let fileExtension = '.pdf'; // 默认扩展名
    
    // 优先从row.originalName获取扩展名
    if (row.originalName) {
      const extMatch = row.originalName.match(/\.[^.]+$/);
      if (extMatch && extMatch[0]) {
        fileExtension = extMatch[0];
      }
    } else {
      // 从Content-Disposition头获取文件名和扩展名
      const contentDisposition = response.headers['content-disposition'];
      if (contentDisposition) {
        const fileNameMatch = contentDisposition.match(/filename=([^;]+)/i);
        if (fileNameMatch && fileNameMatch[1]) {
          const originalFileName = decodeURIComponent(fileNameMatch[1].replace(/"/g, ''));
          const extMatch = originalFileName.match(/\.[^.]+$/);
          if (extMatch && extMatch[0]) {
            fileExtension = extMatch[0];
          }
        }
      } else {
        // 从Content-Type获取扩展名
        if (contentTypeToExtension[contentType]) {
          fileExtension = contentTypeToExtension[contentType];
        }
      }
    }
    
    // 使用"表单名称+扩展名"作为下载文件名
    const fileName = `${row.name}${fileExtension}`;
    
    // 创建Blob对象
    const blob = new Blob([response.data], {
      type: contentType
    });
    
    // 创建下载链接并触发下载
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    
    // 清理资源
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 100);
    
    ElNotification.success({
      title: '下载成功',
      message: 'ISO表单文件已开始下载',
      duration: 3000
    });
  } catch (err) {
    console.error('下载ISO表单失败：', err);
    ElMessage.error('下载ISO表单失败');
  }
};

// 提交表单（新增/编辑）
const handleSubmitForm = async () => {
  try {
    // 校验表单并获取表单数据（validateForm已返回表单数据）
    const latestFormData = await isoFormRef.value.validateForm();
    if (!latestFormData) return;

    console.log('表单数据:', latestFormData); // 调试日志

    if (isEdit.value) {
      // 编辑ISO表单 - 传递普通对象，不使用FormData
      const updateData = { ...latestFormData };
      
      // 确保日期格式正确
      if (updateData.effectiveDate) {
        const date = new Date(updateData.effectiveDate);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        updateData.effectiveDate = `${year}-${month}-${day}`;
      }
      
      if (updateData.expiryDate) {
        const date = new Date(updateData.expiryDate);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        updateData.expiryDate = `${year}-${month}-${day}`;
      }
      
      // 移除文件字段（编辑时不更新文件）
      delete updateData.isoFile;
      
      await updateISOForm(latestFormData._id, updateData);
    } else {
      // 新增ISO表单 - 使用FormData
      const formDataToSubmit = new FormData();
      
      // 添加所有表单字段
      Object.keys(latestFormData).forEach(key => {
        if (key !== 'isoFile') {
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
      
      // 添加ISO文件（如果有）
      if (latestFormData.isoFile) {
        formDataToSubmit.append('isoFile', latestFormData.isoFile);
      }

      // 打印FormData内容用于调试
      console.log('FormData内容:');
      for (let [key, value] of formDataToSubmit.entries()) {
        console.log(key, value);
      }
      
      await createISOForm(formDataToSubmit);
      ElMessage.success('新增ISO表单成功');
    }
    dialogVisible.value = false;
    getList(); // 重新获取列表
  } catch (err) {
    console.error('提交ISO表单失败：', err);
    // 添加更详细的错误信息
    if (err.response) {
      console.error('响应数据:', err.response.data);
      console.error('响应头:', err.response.headers);
      ElMessage.error('提交失败：' + (err.response?.data?.message || err.response?.data?.msg || err.message));
    } else if (err.request) {
      console.error('请求数据:', err.request);
      ElMessage.error('提交失败：无法连接到服务器');
    } else {
      console.error('错误信息:', err.message);
      ElMessage.error('提交失败：' + err.message);
    }
  }
};

// 获取表单类型标签类型
const getTypeTagType = (type) => {
  const typeMap = {
    projectInitiation: 'primary',
    projectPlanning: 'success',
    projectImplementation: 'warning',
    projectPublication: 'info',
    projectClosure: 'danger'
  };
  return typeMap[type] || 'info';
};

// 获取表单类型标签文本
const getTypeLabel = (type) => {
  return typeOptions[type] || type;
};

// 计算有效期状态
const getExpireStatus = (expiryDate) => {
  if (!expiryDate) return '未设置';
  
  const now = new Date();
  const expireDate = new Date(expiryDate);
  const diffDays = Math.ceil((expireDate - now) / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) {
    return '已过期';
  } else if (diffDays <= 30) {
    return '即将到期';
  } else {
    return '正常';
  }
};

// 获取有效期状态标签类型
const getExpireStatusType = (expiryDate) => {
  const status = getExpireStatus(expiryDate);
  
  if (status === '已过期') {
    return 'danger';
  } else if (status === '即将到期') {
    return 'warning';
  } else {
    return 'success';
  }
};

// 页面挂载时获取列表
onMounted(() => {
  getList();
});
</script>

<style scoped>
.iso-form-list-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 120px);
}

.search-bar {
  margin-bottom: 16px;
  padding: 16px;
  background: #f5f7fa;
  border-radius: 4px;
}

.header-bar {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: 16px;
}
</style>