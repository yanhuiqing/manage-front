<template>
  <div class="certificate-detail-container">
    <el-card shadow="hover" class="detail-card">
      <template #header>
        <div class="card-header">
          <span>证书详情</span>
          <!-- 第10行左右 -->
          <el-button type="link" @click="handleBack">返回列表</el-button>
        </div>
      </template>

      <div class="detail-content" v-loading="loading">
        <el-descriptions title="基本信息" :column="2" border>
          <el-descriptions-item label="证书名称">{{ certificateInfo.name }}</el-descriptions-item>
          <el-descriptions-item label="仪器类别">{{ getCategoryName(certificateInfo.category) }}</el-descriptions-item>
          <el-descriptions-item label="检定年份">{{ certificateInfo.year }}</el-descriptions-item>
          <el-descriptions-item label="到期日期">{{ certificateInfo.expireDate }}</el-descriptions-item>
          <el-descriptions-item label="证书状态">
            <el-tag :type="getStatusTagType(certificateInfo.status)">{{ getStatusText(certificateInfo.status) }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="上传人">{{ certificateInfo.uploader }}</el-descriptions-item>
          <el-descriptions-item label="上传时间">{{ certificateInfo.uploadTime }}</el-descriptions-item>
          <el-descriptions-item label="文件大小">{{ formatFileSize(certificateInfo.fileSize) }}</el-descriptions-item>
        </el-descriptions>

        <el-card shadow="hover" style="margin-top: 20px;">
          <template #header>
            <span>证书文件</span>
          </template>
          <div class="file-section">
            <el-button type="primary" @click="handleDownload">下载证书</el-button>
            <el-button type="warning" @click="handleRenew" v-if="certificateInfo.status !== 'normal'">续期</el-button>
          </div>
        </el-card>

        <el-card shadow="hover" style="margin-top: 20px;" v-if="certificateInfo.renewHistory && certificateInfo.renewHistory.length > 0">
          <template #header>
            <span>续期记录</span>
          </template>
          <el-table :data="certificateInfo.renewHistory" style="width: 100%;">
            <el-table-column prop="renewDate" label="续期日期" min-width="150" />
            <el-table-column prop="renewRemark" label="续期备注" min-width="300" />
            <el-table-column prop="renewer" label="续期人" min-width="120" />
          </el-table>
        </el-card>
      </div>
    </el-card>

    <!-- 续期弹窗 -->
    <el-dialog v-model="renewDialogVisible" title="证书续期" width="500px">
      <el-form :model="renewForm" :rules="renewRules" ref="renewFormRef" label-width="80px">
        <el-form-item label="续期备注" prop="renewRemark">
          <el-input
            v-model="renewForm.renewRemark"
            type="textarea"
            rows="4"
            placeholder="请输入续期备注（最多200字）"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="renewDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitRenew">确认续期</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { useRouter, useRoute } from 'vue-router';
import { formatFileSize } from '@/utils/format'; // 使用@别名
import { getCertificateDetail, renewCertificate } from '@/api/certificateApi'; // 使用@别名

const router = useRouter();
const route = useRoute();
const loading = ref(false);
const certificateInfo = ref({});
const renewDialogVisible = ref(false);
const renewFormRef = ref(null);
const renewForm = ref({ renewRemark: '' });

// 续期表单验证规则
const renewRules = {
  renewRemark: [
    { max: 200, message: '续期备注不能超过200个字符', trigger: 'blur' }
  ]
};

// 获取仪器类别名称
const getCategoryName = (category) => {
  const categoryMap = {
    'position': '定位设备',
    'depth': '测深设备',
    'sound': '声速仪',
    'totalStation': '全站仪',
    'level': '水准仪'
  };
  return categoryMap[category] || category;
};

// 获取状态标签类型
const getStatusTagType = (status) => {
  const statusMap = {
    'normal': 'success',
    'expiring': 'warning',
    'expired': 'danger'
  };
  return statusMap[status] || 'info';
};

// 获取状态文本
const getStatusText = (status) => {
  const statusMap = {
    'normal': '正常',
    'expiring': '即将到期',
    'expired': '已过期'
  };
  return statusMap[status] || status;
};

// 获取证书详情
const getDetail = async () => {
  const id = route.params.id;
  if (!id) return;

  loading.value = true;
  try {
    const res = await getCertificateDetail(id);
    certificateInfo.value = res.data;
  } catch (err) {
    ElMessage.error('获取证书详情失败');
    console.error('获取证书详情失败：', err);
  } finally {
    loading.value = false;
  }
};

// 返回列表
const handleBack = () => {
  router.push('/certificate/list');
};

// 下载证书
const handleDownload = () => {
  // 这里需要根据实际的文件下载接口实现
  ElMessage.info('下载功能待实现');
};

// 显示续期弹窗
const handleRenew = () => {
  renewDialogVisible.value = true;
};

// 提交续期申请
const handleSubmitRenew = async () => {
  if (!renewFormRef.value) return;

  try {
    await renewFormRef.value.validate();
    const id = route.params.id;
    await renewCertificate(id, renewForm.value);
    ElMessage.success('证书续期成功');
    renewDialogVisible.value = false;
    getDetail(); // 重新获取详情
  } catch (error) {
    if (error.name !== 'Error') {
      // 表单验证失败
      return;
    }
    ElMessage.error('证书续期失败');
    console.error('证书续期失败：', error);
  }
};

// 页面挂载时获取详情
onMounted(() => {
  getDetail();
});
</script>

<style scoped>
.certificate-detail-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 120px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.detail-content {
  padding: 20px 0;
}

.file-section {
  display: flex;
  gap: 10px;
}
</style>
<template>
  <div class="certificate-detail">
    <div class="detail-header">
      <el-button type="link" @click="handleBack">返回列表</el-button>
      <h2>证书详情</h2>
    </div>
    <!-- 其他内容保持不变 -->
  </div>
</template>