<template>
  <div class="project-list-container">
    <!-- 查询表单 -->
    <div class="search-bar">
      <el-form :model="searchForm" label-width="80px" inline>
        <el-form-item label="项目名称">
          <el-input 
            v-model="searchForm.projectName" 
            placeholder="请输入项目名称" 
            clearable
            style="width: 200px"
          />
        </el-form-item>
        <el-form-item label="项目编号">
          <el-input 
            v-model="searchForm.projectNo" 
            placeholder="请输入项目编号" 
            clearable
            style="width: 200px"
          />
        </el-form-item>
        <el-form-item label="业主单位">
          <el-input 
            v-model="searchForm.clientUnit" 
            placeholder="请输入业主单位" 
            clearable
            style="width: 200px"
          />
        </el-form-item>
        <el-form-item label="项目状态">
          <el-select 
            v-model="searchForm.status" 
            placeholder="请选择项目状态" 
            clearable
            style="width: 150px"
          >
            <el-option label="策划" value="策划" />
            <el-option label="实施" value="实施" />
            <el-option label="完成" value="完成" />
            <el-option label="暂停" value="暂停" />
            <el-option label="其它" value="其它" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getList">查询</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    
    <!-- 新增按钮 -->
    <div class="header-bar" style="margin-bottom: 20px;">
      <el-button type="primary" @click="handleAddProject">新增项目</el-button>
    </div>

    <el-table
      :data="projectList"
      border
      stripe
      style="width: 100%; margin-bottom: 20px"
      v-loading="loading"
    >
      <!-- 项目基础信息 -->
      <el-table-column prop="projectNo" label="项目编号" min-width="120" />
      <el-table-column prop="projectName" label="项目名称" min-width="180" />
      <el-table-column prop="projectManager" label="项目经理" min-width="120" />
      <el-table-column prop="clientUnit" label="业主单位" min-width="150" />
      <el-table-column prop="qualifiedTotal" label="合格总价" min-width="120">
        <template #default="scope">
          ¥{{ scope.row.qualifiedTotal?.toFixed(2) || '0.00' }}
        </template>
      </el-table-column>
      <el-table-column prop="surveyContractTotal" label="勘察合同总价" min-width="150">
        <template #default="scope">
          ¥{{ scope.row.surveyContractTotal?.toFixed(2) || '0.00' }}
        </template>
      </el-table-column>
      <el-table-column prop="finalSettlement" label="最后结算总价" min-width="150">
        <template #default="scope">
          ¥{{ scope.row.finalSettlement?.toFixed(2) || '0.00' }}
        </template>
      </el-table-column>
      <el-table-column prop="surveyFinalSettlement" label="勘察最后结算总价" min-width="180">
        <template #default="scope">
          ¥{{ scope.row.surveyFinalSettlement?.toFixed(2) || '0.00' }}
        </template>
      </el-table-column>
      <el-table-column prop="contractSignDate" label="合同签订日期" min-width="150" />
      <el-table-column prop="contractNo" label="合同编号" min-width="120" />
      <el-table-column prop="contractFileName" label="合同名称" min-width="150" />
      
      <!-- 开票与收款统计 -->
      <el-table-column prop="invoiceCount" label="已开票次数" min-width="120" />
      <el-table-column prop="totalInvoiceAmount" label="已开票总价" min-width="150">
        <template #default="scope">
          ¥{{ scope.row.totalInvoiceAmount?.toFixed(2) || '0.00' }}
        </template>
      </el-table-column>
      <el-table-column prop="surveyTotalInvoiceAmount" label="勘察已开票总价" min-width="180">
        <template #default="scope">
          ¥{{ scope.row.surveyTotalInvoiceAmount?.toFixed(2) || '0.00' }}
        </template>
      </el-table-column>
      <el-table-column prop="receivedCount" label="已收款次数" min-width="120" />
      <el-table-column prop="totalReceivedAmount" label="已收款总价" min-width="150">
        <template #default="scope">
          ¥{{ scope.row.totalReceivedAmount?.toFixed(2) || '0.00' }}
        </template>
      </el-table-column>
      <el-table-column prop="surveyTotalReceivedAmount" label="勘察已收款总价" min-width="180">
        <template #default="scope">
          ¥{{ scope.row.surveyTotalReceivedAmount?.toFixed(2) || '0.00' }}
        </template>
      </el-table-column>
      <el-table-column prop="plannedReceiptCount" label="已计划收款次数" min-width="150" />
      <el-table-column prop="plannedReceiptTotal" label="已计划收款总价" min-width="180">
        <template #default="scope">
          ¥{{ scope.row.plannedReceiptTotal?.toFixed(2) || '0.00' }}
        </template>
      </el-table-column>
      <el-table-column prop="surveyPlannedReceiptTotal" label="勘察已计划收款总价" min-width="200">
        <template #default="scope">
          ¥{{ scope.row.surveyPlannedReceiptTotal?.toFixed(2) || '0.00' }}
        </template>
      </el-table-column>
      
      <!-- 项目类型和状态 -->
      <el-table-column prop="projectType" label="项目类型" min-width="120">
        <template #default="scope">
          <el-tag :type="getTypeTagType(scope.row.projectType)">
            {{ scope.row.projectType }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="startDate" label="项目开始时间" min-width="150" />
      <el-table-column prop="endDate" label="项目结束时间" min-width="150" />
      <el-table-column prop="status" label="项目状态" min-width="120">
        <template #default="scope">
          <el-tag :type="getStatusTagType(scope.row.status)">
            {{ scope.row.status }}
          </el-tag>
        </template>
      </el-table-column>
      
      <!-- 其他信息 -->
      <el-table-column prop="registrant" label="项目登记人" min-width="100" />
      <el-table-column prop="remark" label="项目备注" min-width="150" />
      
      <!-- 操作列 -->
      <el-table-column label="操作" min-width="250" fixed="right">
        <template #default="scope">
          <el-button type="link" @click="handleViewProject(scope.row)">查看</el-button>
          <el-button type="link" @click="handleEditProject(scope.row)">编辑</el-button>
          <el-button type="link" @click="handleDownloadContract(scope.row)">下载合同</el-button>
          <el-button type="danger" link @click="handleDeleteProject(scope.row._id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 分页 -->
    <div class="pagination-container">
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.pageSize"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="pagination.total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
    
    <!-- 新增/编辑项目弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑项目' : '新增项目'"
      width="800px"
    >
      <ProjectForm :form-data="formData" :is-edit="isEdit" ref="projectFormRef" />
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitForm">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox, ElNotification } from 'element-plus'
import { useRouter } from 'vue-router'
import ProjectForm from './components/ProjectForm.vue'
import { 
  getProjectList, 
  createProject, 
  deleteProject, 
  updateProject,
  downloadContract
} from '../../../api/projectApi'
import { formatDateTime } from '../../../utils/format'

const router = useRouter()
const loading = ref(false)
const projectList = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const formData = ref({})
const projectFormRef = ref(null)

// 分页数据
const pagination = ref({
  page: 1,
  pageSize: 10,
  total: 0
})

// 查询表单
const searchForm = ref({
  projectName: '',
  projectNo: '',
  clientUnit: '',
  status: ''
})

// 项目类型标签颜色
const typeTagMap = {
  '自营': 'primary',
  '合作': 'success',
  '其它': 'default'
}

// 项目状态标签颜色
const statusTagMap = {
  '策划': 'info',
  '实施': 'success',
  '完成': 'success',
  '暂停': 'warning',
  '其它': 'danger'
}

// 获取项目列表
const getList = async () => {
  loading.value = true
  try {
    // 构建查询参数
    const params = {
      ...searchForm.value,
      page: pagination.value.page,
      pageSize: pagination.value.pageSize
    }
    
    // 移除空值参数
    Object.keys(params).forEach(key => {
      if (!params[key]) {
        delete params[key]
      }
    })
    
    const res = await getProjectList(params)
    
    // 处理API响应数据
    let projects = []
    
    // 检查不同的数据结构
    if (Array.isArray(res)) {
      projects = res
      pagination.value.total = res.length
    } else if (Array.isArray(res.data)) {
      projects = res.data
      pagination.value.total = res.total || res.data.length
    } else if (Array.isArray(res.list)) {
      projects = res.list
      pagination.value.total = res.total || res.list.length
    }
    
    // 处理合同名称，去除扩展名并确保中文显示正确
    projects = projects.map(project => {
      // 处理合同名称
      if (project.contractFileName) {
        let fileName = project.contractFileName
        // 解码可能的URL编码字符
        try {
          fileName = decodeURIComponent(fileName)
        } catch (e) {
          console.error('解码合同名称失败:', e)
        }
        // 去除文件扩展名
        const lastDotIndex = fileName.lastIndexOf('.')
        if (lastDotIndex !== -1) {
          project.contractFileName = fileName.substring(0, lastDotIndex)
        }
      }
      return project
    })
    
    projectList.value = projects
  } catch (err) {
    console.error('获取项目列表失败：', err)
    projectList.value = []
    pagination.value.total = 0
  } finally {
    loading.value = false
  }
}

// 重置查询表单
const resetForm = () => {
  searchForm.value = {
    projectName: '',
    projectNo: '',
    clientUnit: '',
    status: ''
  }
  pagination.value.page = 1
  getList()
}

// 新增项目
const handleAddProject = () => {
  isEdit.value = false
  formData.value = {
    projectName: '',
    projectNo: '',
    clientUnit: '',
    projectManager: '',
    projectType: '其它',
    status: '策划',
    startDate: '',
    endDate: '',
    finalSettlement: 0,
    registrant: '',
    contractFile: null,
    remark: ''
  }
  dialogVisible.value = true
}

// 编辑项目
const handleEditProject = (row) => {
  formData.value = { ...row }
  isEdit.value = true
  dialogVisible.value = true
}

// 查看项目详情
const handleViewProject = (row) => {
  router.push({ name: 'ProjectDetail', params: { id: row._id } })
}

// 删除项目
const handleDeleteProject = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除该项目吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await deleteProject(id)
    ElMessage.success('删除项目成功')
    getList() // 重新获取列表
  } catch (err) {
    ElMessage.info('已取消删除')
    console.error('删除项目失败：', err)
  }
}

// 下载合同
const handleDownloadContract = async (row) => {
  try {
    const response = await downloadContract(row._id);
    
    // 获取Content-Type
    const contentType = response.headers['content-type'] || 'application/octet-stream';
    
    // 从原始文件名获取扩展名
    let fileExtension = '.pdf'; // 默认扩展名
    
    // 优先从后端返回的originalName字段获取扩展名
    if (row.originalName) {
      const extMatch = row.originalName.match(/\.[^.]+$/);
      if (extMatch && extMatch[0]) {
        fileExtension = extMatch[0];
      }
    }
    
    // 使用列表中的合同名称作为文件名，加上正确的扩展名
    let fileName = `${row.contractFileName}${fileExtension}`;
    
    // 创建下载链接
    const blob = new Blob([response.data], { type: contentType });
    const url = URL.createObjectURL(blob);
    
    // 创建下载元素并触发下载
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    
    // 清理
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    ElMessage.success('合同文件下载成功');
  } catch (err) {
    console.error('下载合同失败：', err);
    ElMessage.error('下载合同失败：' + (err.response?.data?.message || err.message));
  }
};

// 提交表单（新增/编辑）
const handleSubmitForm = async () => {
  try {
    // 校验表单并获取表单数据
    const formData = await projectFormRef.value.validateForm();
    if (!formData) return;

    // 转换为FormData格式，支持文件上传
    const formDataToSubmit = new FormData();
    
    // 单独处理合同名称，确保编码正确
    if (formData.contractFileName) {
      formDataToSubmit.append('contractFileName', formData.contractFileName.trim());
    }
    
    // 添加其他表单字段
    Object.keys(formData).forEach(key => {
      if (key !== 'contractFile' && key !== 'contractFileName') {
        // 确保日期格式正确
        let value = formData[key];
        if (value instanceof Date) {
          const year = value.getFullYear();
          const month = String(value.getMonth() + 1).padStart(2, '0');
          const day = String(value.getDate()).padStart(2, '0');
          value = `${year}-${month}-${day}`;
        }
        formDataToSubmit.append(key, value);
      }
    });
    
    // 添加合同文件（如果有）
    if (formData.contractFile) {
      formDataToSubmit.append('contractFile', formData.contractFile);
    }

    if (isEdit.value) {
      // 编辑项目
      await updateProject(formData._id, formDataToSubmit);
      ElMessage.success('编辑项目成功');
    } else {
      // 新增项目
      await createProject(formDataToSubmit);
      ElMessage.success('新增项目成功');
    }
    
    dialogVisible.value = false;
    getList(); // 重新获取列表
  } catch (err) {
    console.error('提交项目失败：', err);
    ElMessage.error('提交项目失败：' + (err.response?.data?.message || err.message));
  }
};

// 分页大小改变
const handleSizeChange = (size) => {
  pagination.value.pageSize = size;
  pagination.value.page = 1; // 回到第一页
  getList();
};

// 页码改变
const handleCurrentChange = (page) => {
  pagination.value.page = page;
  getList();
};

// 获取项目类型标签类型
const getTypeTagType = (type) => {
  return typeTagMap[type] || 'default';
};

// 获取项目状态标签类型
const getStatusTagType = (status) => {
  return statusTagMap[status] || 'default';
};

// 页面加载时获取列表
onMounted(() => {
  getList();
});
</script>

<style scoped>
.project-list-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 120px);
}

.pagination-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>