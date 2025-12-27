<template>
  <div class="certificate-list-container">
    <!-- 到期提醒 -->
    <el-alert 
      v-if="expiringCertificatesCount > 0" 
      type="warning" 
      :title="`有 ${expiringCertificatesCount} 个证书即将到期，请及时处理！`" 
      show-icon
      style="margin-bottom: 16px;"
    >
      <template #default>
        <el-button type="text" @click="showExpiringCertificates">查看即将到期的证书</el-button>
      </template>
    </el-alert>

    <!-- 搜索栏 -->
    <div class="search-bar">
      <el-form :model="searchForm" inline @submit.prevent="getList">
        <el-form-item label="仪器类别">
          <el-select v-model="searchForm.category" placeholder="请选择仪器类别" clearable style="width: 150px;">
            <el-option label="定位设备" value="position" />
            <el-option label="测深设备" value="depth" />
            <el-option label="声速仪" value="sound" />
            <el-option label="全站仪" value="totalStation" />
            <el-option label="水准仪" value="level" />
          </el-select>
        </el-form-item>
        <el-form-item label="检定年份">
          <el-input v-model="searchForm.year" placeholder="请输入检定年份" clearable type="number" />
        </el-form-item>
        <el-form-item label="到期状态">
          <el-select v-model="searchForm.expireStatus" placeholder="全部状态" clearable style="width: 150px;">
            <el-option label="全部状态" value="" />
            <el-option label="已过期" value="expired" />
            <el-option label="即将到期" value="expiring" />
            <el-option label="正常" value="normal" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getList">查询</el-button>
          <el-button @click="resetSearchForm">重置</el-button>
        </el-form-item>
      </el-form>
      <el-button type="primary" @click="handleAddCertificate">新增证书</el-button>
    </div>

    <!-- 证书表格 -->
    <el-table
      :data="filteredCertificateList"
      border
      stripe
      style="width: 100%; margin-top: 16px"
      v-loading="loading"
    >
      <el-table-column prop="name" label="证书名称" min-width="180" />
      <el-table-column label="仪器类别" min-width="150">
        <template #default="scope">
          <span>
            {{ scope.row.category === 'position' ? '定位设备' :
               scope.row.category === 'depth' ? '测深设备' :
               scope.row.category === 'sound' ? '声速仪' :
               scope.row.category === 'totalStation' ? '全站仪' : '水准仪' }}
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="year" label="检定年份" min-width="100" />
      <el-table-column label="到期日期" min-width="140">
        <template #default="scope">
          <span :class="getExpireStatusClass(scope.row.expireDate)">
            {{ scope.row.expireDate }}
            <el-tag v-if="getExpireStatus(scope.row.expireDate) === 'expired'" type="danger" size="small">已过期</el-tag>
            <el-tag v-else-if="getExpireStatus(scope.row.expireDate) === 'expiring'" type="warning" size="small">即将到期</el-tag>
            <el-tag v-else type="success" size="small">正常</el-tag>
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="uploader" label="上传人" min-width="120" />
      <el-table-column prop="uploadTime" label="上传时间" min-width="180" />
      <el-table-column label="操作" min-width="260" fixed="right">
        <template #default="scope">
          <el-button type="link" @click="handleEditCertificate(scope.row)">编辑</el-button>
          <el-button type="link" @click="handleDownloadCertificate(scope.row)">下载</el-button>
          <el-button type="link" danger @click="handleDeleteCertificate(scope.row._id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <PagePagination
      :total="pagination.total"
      :page="pagination.page"
      :page-size="pagination.pageSize"
      @page-change="handlePageChange"
      style="margin-top: 16px; text-align: right"
    />

    <!-- 新增/编辑证书弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑证书' : '新增证书'"
      width="700px"
      @close="handleDialogClose"
    >
      <!-- 添加validate事件监听 -->
      <CertificateForm 
        :form-data="formData" 
        :is-edit="isEdit" 
        ref="certFormRef" 
        @validate="handleValidate"
      />
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitForm">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useRouter } from 'vue-router';
import CertificateForm from './components/CertificateForm.vue';
import PagePagination from '@/components/PagePagination.vue';
import {
  getCertificateList,
  createCertificate,
  updateCertificate,
  deleteCertificate,
  downloadCertificate
} from '@/api/certificateApi';
import { getToken } from '@/utils/auth';

const router = useRouter();
const loading = ref(false);
const certificateList = ref([]);
const dialogVisible = ref(false);
const isEdit = ref(false);
const formData = ref({});
const certFormRef = ref(null);

// 搜索表单
const searchForm = ref({
  category: '',
  year: '',
  expireStatus: '' // 新增：到期状态筛选
});

// 分页参数
const pagination = ref({
  total: 0,
  page: 1,
  pageSize: 10,
  totalPages: 0
});

// 计算属性：过滤后的证书列表
const filteredCertificateList = computed(() => {
  let list = certificateList.value;
  
  // 根据到期状态筛选
  if (searchForm.value.expireStatus) {
    list = list.filter(item => getExpireStatus(item.expireDate) === searchForm.value.expireStatus);
  }
  
  return list;
});

// 计算属性：即将到期的证书数量（30天内到期）
const expiringCertificatesCount = computed(() => {
  return certificateList.value.filter(item => {
    const status = getExpireStatus(item.expireDate);
    return status === 'expiring' || status === 'expired';
  }).length;
});

// 获取证书列表
const getList = async () => {
  loading.value = true;
  try {
    const params = {
      ...searchForm.value,
      page: pagination.value.page,
      pageSize: pagination.value.pageSize
    };
    const res = await getCertificateList(params);
    
    // 检查API响应格式并正确赋值
    console.log('获取证书列表的响应:', res);
    console.log('证书列表数据:', res.data.list); // 修正打印路径，对应实际响应
    
    // 核心修复：将 res.data.data 改为 res.data.list，同时做健壮性判断
    const responseData = res.data || {}; // 防止res.data不存在报错
    certificateList.value = Array.isArray(responseData.list) ? responseData.list : []; // 正确取值
    
    // 分页参数赋值（优化健壮性）
    pagination.value = responseData.pagination || {
      total: 0,
      page: 1,
      pageSize: 10,
      totalPages: 0
    };

    // 新增：打印列表长度，验证是否获取到数据
    console.log('成功获取证书数量：', certificateList.value.length);
  } catch (err) {
    console.error('获取证书列表失败：', err);
    certificateList.value = []; // 异常时确保为空数组
    ElMessage.error('获取证书列表失败，请稍后重试'); // 增加用户友好提示
  } finally {
    loading.value = false;
  }
};

// 重置搜索表单
const resetSearchForm = () => {
  searchForm.value = {
    category: '',
    year: '',
    expireStatus: ''
  };
  getList();
};

// 获取证书到期状态
const getExpireStatus = (expireDate) => {
  if (!expireDate) return 'normal';
  
  const today = new Date();
  const expire = new Date(expireDate);
  const diffDays = Math.ceil((expire - today) / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) {
    return 'expired'; // 已过期
  } else if (diffDays <= 30) {
    return 'expiring'; // 即将到期（30天内）
  } else {
    return 'normal'; // 正常
  }
};

// 获取到期状态对应的样式类
const getExpireStatusClass = (expireDate) => {
  const status = getExpireStatus(expireDate);
  switch (status) {
    case 'expired':
      return 'text-danger font-weight-bold';
    case 'expiring':
      return 'text-warning font-weight-bold';
    default:
      return 'text-success';
  }
};

// 显示即将到期的证书
const showExpiringCertificates = () => {
  searchForm.value.expireStatus = 'expiring';
  getList();
};

// 新增证书
const handleAddCertificate = () => {
  isEdit.value = false;
  formData.value = {
    name: '',
    category: '',
    year: null, // 改为null而不是空字符串
    expireDate: '',
    uploader: '',
    certFile: null // 证书文件
  };
  dialogVisible.value = true;
};

// 编辑证书
const handleEditCertificate = (row) => {
  isEdit.value = true;
  // 确保年份是数字类型
 const newFormData = { ...row };
if (newFormData.year) {
  newFormData.year = Number(newFormData.year);
}
formData.value = newFormData;
  dialogVisible.value = true;
};

// 处理子组件的validate事件，更新父组件的formData
const handleValidate = (isValid, formDataFromChild) => {
  if (isValid) {
    // 将子组件的表单数据更新到父组件的formData中
    Object.assign(formData.value, formDataFromChild);
  }
};

// 提交表单（新增/编辑证书）
const handleSubmitForm = async () => {
  // 调用子组件的validateForm方法进行验证
  const valid = await certFormRef.value.validateForm();
  if (!valid) return;

  try {
    console.log('提交的表单数据:', formData.value); // 检查表单数据
    
    if (isEdit.value) {
      // 编辑证书时的日期格式化
      const updateData = { ...formData.value };
      if (updateData.expireDate) {
        const date = new Date(updateData.expireDate);
        // 确保日期格式为YYYY-MM-DD
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;
        updateData.expireDate = formattedDate;
      }
      await updateCertificate(updateData._id, updateData);
      ElMessage.success('编辑证书成功');
    } else {
      // 新增证书（构造FormData）
      const formDataObj = new FormData();
      
      // 确保所有必需字段都添加到FormData中，并且类型正确
      formDataObj.append('name', formData.value.name);
      formDataObj.append('category', formData.value.category);
      
      // 年份必须是数字类型
      if (formData.value.year) {
        formDataObj.append('year', parseInt(formData.value.year, 10));
      }
      
      // 处理日期格式 - 转换为YYYY-MM-DD格式，与后端模型要求一致
      if (formData.value.expireDate) {
        const date = new Date(formData.value.expireDate);
        // 确保日期格式为YYYY-MM-DD
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;
        formDataObj.append('expireDate', formattedDate);
      }
      
      formDataObj.append('uploader', formData.value.uploader);
      
      // 特别注意文件字段必须存在且正确命名
      if (formData.value.certFile) {
        formDataObj.append('certFile', formData.value.certFile);
      }

      // 发送请求
      await createCertificate(formDataObj);
    }
    dialogVisible.value = false;
    getList(); // 重新获取列表
  } catch (err) {
    console.error('提交证书表单失败：', err);
    // 打印完整的错误信息，包括响应数据
    if (err.response) {
      console.error('响应状态:', err.response.status);
      console.error('响应数据:', err.response.data);
      console.error('响应头:', err.response.headers);
    }
    ElMessage.error('提交失败：' + (err.response?.data?.message || err.message));
  }
};

// 删除证书
const handleDeleteCertificate = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除该证书吗？（将同时删除服务器上的文件）', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    });
    await deleteCertificate(id);
    ElMessage.success('删除证书成功');
    getList(); // 重新获取列表
  } catch (err) {
    ElMessage.info('已取消删除');
    console.error('删除证书失败：', err);
  }
};

// 下载证书
const handleDownloadCertificate = async (row) => {
  try {
    // 发送GET请求下载证书文件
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
    if (contentDisposition) {
      // 改进的正则表达式，处理带引号和不带引号的文件名
      const fileNameMatch = contentDisposition.match(/filename=("?)([^";]+)\1/);
      if (fileNameMatch && fileNameMatch[2]) {
        const originalFileName = decodeURIComponent(fileNameMatch[2]);
        // 提取扩展名
        const extensionMatch = originalFileName.match(/\.(\w+)$/);
        if (extensionMatch && extensionMatch[1]) {
          fileExtension = `.${extensionMatch[1]}`;
        }
      }
    }
    
    // 使用表格中的证书名称作为文件名，加上正确的扩展名
    let fileName = `${row.name}${fileExtension}`;
    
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
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    ElMessage.success('证书下载成功');
  } catch (err) {
    console.error('下载证书失败：', err);
    ElMessage.error('下载证书失败，请稍后重试');
  }
};

// 分页切换
const handlePageChange = (pageInfo) => {
  pagination.value.page = pageInfo.page;
  getList();
};

// 关闭弹窗重置表单
const handleDialogClose = () => {
  certFormRef.value?.resetForm();
};

// 组件挂载时
onMounted(() => {
  getList();
});
</script>

<style scoped>
.certificate-list-container {
  padding: 16px;
}

.text-danger {
  color: #f56c6c;
}

.text-warning {
  color: #e6a23c;
}

.text-success {
  color: #67c23a;
}

.font-weight-bold {
  font-weight: bold;
}
</style>