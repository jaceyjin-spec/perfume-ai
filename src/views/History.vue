<template>
  <div class="history">
    <div class="container">
      <h1 class="text-center mt-3">历史记录</h1>
      
      <!-- 未登录提示 -->
      <div v-if="!isLoggedIn" class="login-prompt mt-3">
        <p>请登录后查看历史记录</p>
        <button class="btn btn-primary w-full mt-2" @click="goToLogin">去登录</button>
      </div>
      
      <!-- 历史记录列表 -->
      <div v-else class="history-list mt-3">
        <div v-if="isLoading" class="loading-container">
          <div class="loading"></div>
          <p>加载中...</p>
        </div>
        
        <div v-else-if="histories.length === 0" class="empty-state">
          <p>暂无历史记录</p>
        </div>
        
        <div v-else class="perfume-grid">
          <div
            v-for="perfume in histories"
            :key="perfume.id"
            class="perfume-card"
            @click="viewPerfume(perfume)"
          >
            <img :src="perfume.image" :alt="perfume.name" class="perfume-image" />
            <div class="perfume-info">
              <h3>{{ perfume.name }}</h3>
              <p class="perfume-description">{{ perfume.description.substring(0, 30) }}...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()

// 历史记录数据
const histories = ref([])
// 加载状态
const isLoading = ref(false)

// 计算用户是否登录
const isLoggedIn = computed(() => {
  return !!localStorage.getItem('token')
})

// 跳转到登录页面
const goToLogin = () => {
  router.push('/login')
}

// 查看香水详情
const viewPerfume = (perfume) => {
  // 保存香水信息到 sessionStorage
  sessionStorage.setItem('perfume', JSON.stringify(perfume))
  // 跳转到结果页
  router.push('/result')
}

// 加载历史记录
const loadHistories = async () => {
  if (!isLoggedIn.value) return
  
  isLoading.value = true
  
  try {
    const token = localStorage.getItem('token')
    const response = await axios.get('/api/user/history', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    
    histories.value = response.data.data
  } catch (err) {
    console.error('加载历史记录失败:', err)
  } finally {
    isLoading.value = false
  }
}

// 组件挂载时加载历史记录
onMounted(() => {
  loadHistories()
})
</script>

<style scoped>
.history {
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

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 0;
}

.loading-container p {
  margin-top: 12px;
  color: var(--medium-gray);
}

.empty-state {
  background-color: var(--white);
  border-radius: 8px;
  padding: 40px 0;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  color: var(--medium-gray);
}

.perfume-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.perfume-card {
  background-color: var(--white);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.perfume-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.perfume-image {
  width: 100%;
  height: 120px;
  object-fit: cover;
}

.perfume-info {
  padding: 12px;
}

.perfume-info h3 {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 8px;
}

.perfume-description {
  font-size: 14px;
  color: var(--medium-gray);
  line-height: 1.4;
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

/* 响应式设计 */
@media (max-width: 375px) {
  .perfume-grid {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 415px) {
  .perfume-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>