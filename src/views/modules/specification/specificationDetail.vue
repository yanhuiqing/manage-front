<template>
  <div class="specification-detail-container">
    <h2>规范管理详情</h2>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

// 接收路由传参
const props = defineProps({
  id: {
    type: String,
    required: true
  }
});
</script>

<style scoped>
.specification-detail-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 120px);
}
</style>