// src/store/userStore.js
import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    token: sessionStorage.getItem('manage_admin_token') || '',
    userInfo: JSON.parse(sessionStorage.getItem('manage_admin_user_info')) || null
  }),
  actions: {
    // 保存用户信息
    setUserInfo(token, userInfo) {
      this.token = token;
      this.userInfo = userInfo;
      sessionStorage.setItem('manage_admin_token', token);
      sessionStorage.setItem('manage_admin_user_info', JSON.stringify(userInfo));
    },
    // 清除用户信息
    clearUserInfo() {
      this.token = '';
      this.userInfo = null;
      sessionStorage.removeItem('manage_admin_token');
      sessionStorage.removeItem('manage_admin_user_info');
    }
  }
});