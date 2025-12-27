<template>
  <!-- 其他模板内容 -->
  <el-form-item label="检定年份" prop="year">
    <el-input
      v-model="form.year"
      type="number"
      min="1900"
      max="2100"
      step="1"
      @blur="handleYearBlur"
    />
  </el-form-item>
  <!-- 其他模板内容 -->
</template>

<script>
export default {
  // ... 其他代码 ...
  data() {
    return {
      form: {
        year: '', // 初始化为空字符串
        // ... 其他表单字段
      },
      rules: {
        year: [
          { required: true, message: '请输入检定年份', trigger: 'blur' },
          { validator: this.validateYear, trigger: 'blur' }
        ],
        // ... 其他验证规则
      }
    };
  },
  methods: {
    handleYearBlur() {
      const yearValue = this.form.year;
      if (yearValue !== '' && !isNaN(yearValue)) {
        this.form.year = parseInt(yearValue, 10);
      }
    },
    validateYear(rule, value, callback) {
      if (value === '') {
        callback(new Error('请输入检定年份'));
      } else if (!Number.isInteger(Number(value))) {
        callback(new Error('年份必须是数字类型'));
      } else if (Number(value) < 1900 || Number(value) > 2100) {
        callback(new Error('年份必须在1900到2100之间'));
      } else {
        callback();
      }
    },
    // ... 其他方法
  }
};
</script>