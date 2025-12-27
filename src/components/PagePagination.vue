<template>
  <div class="page-pagination">
    <el-pagination
      :total="total"
      :current-page="page"
      :page-size="pageSize"
      :page-sizes="[10, 20, 50, 100]"
      layout="total, sizes, prev, pager, next, jumper"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  total: {
    type: Number,
    default: 0
  },
  page: {
    type: Number,
    default: 1
  },
  pageSize: {
    type: Number,
    default: 10
  }
});

const emit = defineEmits(['page-change']);

const handleSizeChange = (val) => {
  emit('page-change', {
    page: props.page,
    pageSize: val
  });
};

const handleCurrentChange = (val) => {
  emit('page-change', {
    page: val,
    pageSize: props.pageSize
  });
};
</script>

<style scoped>
.page-pagination {
  text-align: right;
  margin-top: 20px;
}
</style>