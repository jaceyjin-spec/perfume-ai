<template>
  <div class="profile">
    <div class="container">
      <h1 class="text-center mt-3">个人中心</h1>
      
      <!-- 未登录提示 -->
      <div v-if="!isLoggedIn" class="login-prompt mt-3">
        <p>请登录后查看个人信息</p>
        <button class="btn btn-primary w-full mt-2" @click="goToLogin">去登录</button>
      </div>
      
      <!-- 个人信息 -->
      <div v-else class="profile-info mt-3">
        <div class="user-info">
          <div class="avatar">
            <img src="https://via.placeholder.com/80" alt="用户头像" class="avatar-image" />
          </div>
          <div class="user-details">
            <h2>{{ user.username }}</h2>
            <p class="email">{{ user.email }}</p>
          </div>
        </div>
        
        <!-- 功能入口 -->
        <div class="menu mt-3">
          <div class="menu-item" @click="goToHistory">
            <span class="menu-icon">📜</span>
            <span class="menu-text">历史记录</span>
            <span class="menu-arrow">→</span>
          </div>
          <div class="menu-item" @click="goToFavorites">
            <span class="menu-icon">❤️</span>
            <span class="menu-text">我的收藏</span>
            <span class="menu-arrow">→</span>
          </div>
        </div>
        
        <!-- 退出登录按钮 -->
        <button class="btn btn-secondary w-full mt-5" @click="logout">
          退出登录
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 用户信息
const user = ref({
  username: '',
  email: ''
})

// 计算用户是否登录
const isLoggedIn = computed(() => {
  return !!localStorage.getItem('token')
})

// 跳转到登录页面
const goToLogin = () => {
  router.push('/login')
}

// 跳转到历史记录页面
const goToHistory = () => {
  router.push('/history')
}

// 跳转到收藏页面
const goToFavorites = () => {
  router.push('/favorites')
}

// 退出登录
const logout = () => {
  // 清除本地存储的 token 和用户信息
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  // 跳转到登录页面
  router.push('/login')
}

// 加载用户信息
const loadUserInfo = () => {
  if (isLoggedIn.value) {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      user.value = JSON.parse(storedUser)
    }
  }
}

// 组件挂载时加载用户信息
onMounted(() => {
  loadUserInfo()
})
</script>

<style scoped>
.profile {
  min-height: 100vh;
  padding: 20px 0;
  background-color: var(--light-gray);
}

.login-prompt {
  background-color: var(--white);
  border-radius: 8px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.login-prompt p {
  margin-bottom: 16px;
  color: var(--medium-gray);
}

.profile-info {
  background-color: var(--white);
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.user-info {
  display: flex;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid #e9ecef;
}

.avatar {
  margin-right: 16px;
}

.avatar-image {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
}

.user-details h2 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 4px;
}

.email {
  color: var(--medium-gray);
  font-size: 14px;
}

.menu {
  margin-top: 16px;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #f1f3f5;
  cursor: pointer;
  transition: all 0.3s ease;
}

.menu-item:hover {
  background-color: #f8f9fa;
  padding-left: 8px;
  border-radius: 4px;
}

.menu-icon {
  font-size: 20px;
  margin-right: 12px;
}

.menu-text {
  flex: 1;
  font-size: 16px;
}

.menu-arrow {
  font-size: 14px;
  color: var(--medium-gray);
}

.w-full {
  width: 100%;
}

.mt-2 {
  margin-top: 12px;
}

.mt-3 {
  margin-top: 16px;
}

.mt-5 {
  margin-top: 32px;
}
</style>